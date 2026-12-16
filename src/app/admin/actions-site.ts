"use server";

import { redirect } from "next/navigation";
import { asc, eq, inArray, sql } from "drizzle-orm";
import { db } from "../../lib/db";
import { admins, menuItems, settings, siteContent } from "../../lib/db/schema";
import { hashPassword, verifyPassword } from "../../lib/auth";
import { requireAdmin } from "../../lib/session";
import { triggerRebuild } from "../../lib/publish";
import { cleanHeadExtra, cleanInline, isSafeUrl } from "../../lib/sanitize";
import { translateText } from "../../lib/translate";
import { pages } from "../../generated/site-template";
import type { Slot } from "../../lib/site-types";

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");
const flash: (back: string, key: "ok" | "error", value: string) => never = (back, key, value) =>
  redirect(`${back}?${key}=${encodeURIComponent(value)}`);

/**
 * Terjemahan otomatis. Aturan:
 * - terkunci: tidak ada yang diubah otomatis;
 * - hanya satu bahasa berubah: bahasa lawan diterjemahkan;
 * - kedua bahasa berubah sekaligus: dianggap terjemahan manual, tidak ditimpa, dan isian dikunci (autoLock).
 */
async function autoFill(
  en: string | null,
  id: string | null,
  curEn: string | null,
  curId: string | null,
  locked: boolean,
): Promise<{ en: string | null; id: string | null; translated: boolean; skipped: boolean; autoLock: boolean }> {
  const none = { en, id, translated: false, skipped: false, autoLock: false };
  if (locked) return none;
  const enChanged = en !== curEn;
  const idChanged = id !== curId;
  if (enChanged && idChanged) return { ...none, autoLock: true };
  if (!enChanged && !idChanged) return none;

  const [from, to, src] = enChanged ? (["en", "id", en] as const) : (["id", "en", id] as const);
  if (src === null || src.trim() === "") return none;

  const t = await translateText(src, from, to);
  if (t === null) return { ...none, skipped: true };
  const checked = cleanInline(t);
  if (!checked.ok) return { ...none, skipped: true };
  return enChanged
    ? { ...none, id: checked.value, translated: true }
    : { ...none, en: checked.value, translated: true };
}

// ---------- teks & tautan halaman ----------

export async function saveSection(formData: FormData) {
  await requireAdmin();
  const pageId = str(formData.get("page"));
  const sectionId = str(formData.get("section"));
  const page = pages[pageId];
  if (!page) redirect("/admin/halaman");
  const back = `/admin/halaman/${pageId}/${sectionId}`;

  const slots = Object.entries(page.slots).filter(([, s]) => s.section === sectionId);
  let existing: Array<typeof siteContent.$inferSelect> = [];
  if (slots.length) {
    existing = await db.select().from(siteContent).where(inArray(siteContent.key, slots.map(([k]) => k)));
  }
  const byKey = new Map(existing.map((r) => [r.key, r] as const));

  const rows: Array<typeof siteContent.$inferInsert> = [];
  let problem: string | null = null;
  let translatedCount = 0;
  let skippedCount = 0;

  for (const [key, slot] of slots) {
    const cur = byKey.get(key);
    const curEn = cur ? cur.valueEn : slot.en;
    const curId = cur ? cur.valueId : slot.id;
    let en: string | null;
    let id: string | null;
    let lockNext = cur?.translationLocked ?? false;

    if (slot.kind === "t") {
      const pick = (raw: string, current: string | null): string | null => {
        const v = raw.replace(/\r\n/g, "\n");
        if (current === null && v.trim() === "") return null;
        if (current !== null && v.trim() === current.trim()) return current;
        const checked = cleanInline(v);
        if (!checked.ok) {
          problem = problem ?? checked.error;
          return current;
        }
        return checked.value;
      };
      en = pick(str(formData.get(`en__${key}`)), curEn);
      id = pick(str(formData.get(`id__${key}`)), curId);
      if (!problem) {
        const f = await autoFill(en, id, curEn, curId, lockNext);
        en = f.en;
        id = f.id;
        if (f.translated) translatedCount++;
        if (f.skipped) skippedCount++;
        if (f.autoLock) lockNext = true;
      }
    } else {
      const v = str(formData.get(`v__${key}`)).trim();
      if (!isSafeUrl(v)) {
        problem = problem ?? "Tautan tidak valid atau tidak aman.";
        en = curEn;
      } else {
        en = v;
      }
      id = null;
    }

    if (en === curEn && id === curId) continue;
    rows.push({ key, page: pageId, section: sectionId, kind: slot.kind, ord: slot.ord, valueEn: en, valueId: id, hint: slot.hint, translationLocked: lockNext });
  }

  if (problem) flash(back, "error", problem);

  if (rows.length) {
    let failed = false;
    try {
      await db
        .insert(siteContent)
        .values(rows)
        .onConflictDoUpdate({
          target: siteContent.key,
          set: {
            valueEn: sql`excluded.value_en`,
            valueId: sql`excluded.value_id`,
            translationLocked: sql`excluded.translation_locked`,
            updatedAt: sql`now()`,
          },
        });
    } catch {
      failed = true;
    }
    if (failed) flash(back, "error", "Gagal menyimpan ke database.");
    await triggerRebuild();
  }
  const extra =
    (translatedCount ? ` (${translatedCount} diterjemahkan otomatis)` : "") +
    (skippedCount ? ` (${skippedCount} gagal diterjemahkan, isi manual)` : "");
  flash(back, "ok", rows.length ? `${rows.length} perubahan disimpan${extra}` : "Tidak ada perubahan");
}

// ---------- menu navigasi ----------

export async function saveMenu(formData: FormData) {
  await requireAdmin();
  const menu = str(formData.get("menu")) || "header";
  const back = "/admin/menu";
  const n = Math.min(Number(formData.get("n")) || 0, 60);

  const current = await db.select().from(menuItems).where(eq(menuItems.menu, menu));
  const attrsDefault = current[0]?.attrs ?? "";

  let problem: string | null = null;
  const ops: Array<() => Promise<unknown>> = [];

  for (let i = 0; i < n; i++) {
    const id = Number(formData.get(`m${i}_id`)) || 0;
    const del = formData.get(`m${i}_del`) === "on";
    const labelEn = str(formData.get(`m${i}_labelEn`)).trim();
    const labelId = str(formData.get(`m${i}_labelId`)).trim() || labelEn;
    const href = str(formData.get(`m${i}_href`)).trim();
    const newTab = formData.get(`m${i}_newTab`) === "on";
    const visible = formData.get(`m${i}_visible`) === "on";
    const sortOrder = Number(formData.get(`m${i}_order`));
    const order = Number.isFinite(sortOrder) ? Math.trunc(sortOrder) : i;

    if (id && del) {
      ops.push(() => db.delete(menuItems).where(eq(menuItems.id, id)));
      continue;
    }
    if (!id && !labelEn && !href) continue;
    if (!labelEn || !href) {
      problem = problem ?? `Baris ${i + 1}: label dan tautan wajib diisi.`;
      continue;
    }
    if (!isSafeUrl(href)) {
      problem = problem ?? `Baris ${i + 1}: tautan tidak valid.`;
      continue;
    }
    if (id) {
      ops.push(() =>
        db.update(menuItems).set({ labelEn, labelId, href, newTab, visible, sortOrder: order }).where(eq(menuItems.id, id)),
      );
    } else {
      ops.push(() =>
        db.insert(menuItems).values({ menu, labelEn, labelId, href, attrs: attrsDefault, newTab, visible, sortOrder: order }),
      );
    }
  }

  if (problem) flash(back, "error", problem);
  let failed = false;
  try {
    for (const op of ops) await op();
  } catch {
    failed = true;
  }
  if (failed) flash(back, "error", "Gagal menyimpan menu.");
  await triggerRebuild();
  flash(back, "ok", "Menu disimpan");
}

// ---------- pengaturan situs ----------

const SINGLE_KEYS = ["seo.title", "seo.description", "seo.siteName", "seo.jobTitle", "seo.url", "seo.image", "seo.altNames", "seo.sameAs"];
const PAIR_KEYS = ["apps.title", "apps.visit", "apps.source"];

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const back = "/admin/pengaturan";
  const rows: Array<{ key: string; valueEn: string | null; valueId: string | null }> = [];

  for (const key of SINGLE_KEYS) {
    const v = str(formData.get(key)).replace(/\r\n/g, "\n").trim();
    if ((key === "seo.url" || key === "seo.image") && v && !/^https?:\/\//i.test(v)) {
      flash(back, "error", `${key}: harus diawali http:// atau https://`);
    }
    if (key === "seo.sameAs") {
      const bad = v.split("\n").map((l) => l.trim()).filter(Boolean).find((l) => !/^https?:\/\//i.test(l));
      if (bad) flash(back, "error", "Setiap tautan profil harus diawali http:// atau https://");
    }
    rows.push({ key, valueEn: v, valueId: null });
  }

  const extra = cleanHeadExtra(str(formData.get("head.extra")));
  if (!extra.ok) flash(back, "error", extra.error);
  else rows.push({ key: "head.extra", valueEn: extra.value, valueId: null });

  for (const key of PAIR_KEYS) {
    rows.push({ key, valueEn: str(formData.get(`${key}__en`)).trim(), valueId: str(formData.get(`${key}__id`)).trim() });
  }

  let failed = false;
  try {
    await db
      .insert(settings)
      .values(rows)
      .onConflictDoUpdate({
        target: settings.key,
        set: { valueEn: sql`excluded.value_en`, valueId: sql`excluded.value_id` },
      });
  } catch {
    failed = true;
  }
  if (failed) flash(back, "error", "Gagal menyimpan pengaturan.");
  await triggerRebuild();
  flash(back, "ok", "Pengaturan disimpan");
}

// ---------- penerbitan & akun ----------

export async function publishNow() {
  await requireAdmin();
  const status = await triggerRebuild();
  redirect(`/admin/penerbitan?r=${status ?? "none"}`);
}

export async function changePassword(formData: FormData) {
  const session = await requireAdmin();
  const back = "/admin/akun";
  const current = str(formData.get("current"));
  const next = str(formData.get("next"));
  const again = str(formData.get("again"));

  if (next.length < 12) flash(back, "error", "Password baru minimal 12 karakter.");
  if (next !== again) flash(back, "error", "Konfirmasi password tidak cocok.");

  const adminId = Number(session.sub);
  const [admin] = await db.select().from(admins).where(eq(admins.id, adminId)).limit(1);
  if (!admin || !(await verifyPassword(current, admin.passwordHash))) {
    flash(back, "error", "Password saat ini salah.");
  }
  const hash = await hashPassword(next);
  await db.update(admins).set({ passwordHash: hash }).where(eq(admins.id, adminId));
  flash(back, "ok", "Password diperbarui");
}

// ---------- simpan dari editor langsung (pratinjau) ----------

export type InlineChange = { key: string; field: "en" | "id" | "v"; value: string };

export async function saveInline(changes: InlineChange[]): Promise<{ ok: boolean; message: string }> {
  await requireAdmin();
  if (!Array.isArray(changes) || changes.length === 0) return { ok: false, message: "Tidak ada perubahan." };
  if (changes.length > 400) return { ok: false, message: "Terlalu banyak perubahan sekaligus." };

  const index = new Map<string, { pageId: string; slot: Slot }>();
  for (const [pageId, page] of Object.entries(pages)) {
    for (const [key, slot] of Object.entries(page.slots)) index.set(key, { pageId, slot });
  }

  const keys = [...new Set(changes.map((c) => String(c.key)))];
  for (const k of keys) {
    if (!index.has(k)) return { ok: false, message: `Isian tidak dikenal: ${k}` };
  }

  const existing: Array<typeof siteContent.$inferSelect> = await db
    .select()
    .from(siteContent)
    .where(inArray(siteContent.key, keys));
  const byKey = new Map(existing.map((r) => [r.key, r] as const));

  const rows: Array<typeof siteContent.$inferInsert> = [];
  let translatedCount = 0;
  let skippedCount = 0;

  for (const key of keys) {
    const entry = index.get(key);
    if (!entry) continue;
    const { pageId, slot } = entry;
    const cur = byKey.get(key);
    const curEn = cur ? cur.valueEn : slot.en;
    const curId = cur ? cur.valueId : slot.id;
    let en: string | null = curEn;
    let id: string | null = curId;
    let lockNext = cur?.translationLocked ?? false;

    for (const c of changes) {
      if (c.key !== key || typeof c.value !== "string") continue;
      if (slot.kind === "t" && (c.field === "en" || c.field === "id")) {
        const checked = cleanInline(c.value);
        if (!checked.ok) return { ok: false, message: `${key}: ${checked.error}` };
        const prev = c.field === "en" ? en : id;
        const next = checked.value === "" && prev === null ? null : checked.value;
        if (c.field === "en") en = next;
        else id = next;
      } else if (slot.kind === "a" && c.field === "v") {
        if (!isSafeUrl(c.value)) return { ok: false, message: `${key}: tautan tidak valid atau tidak aman.` };
        en = c.value.trim();
        id = null;
      }
    }

    if (slot.kind === "t") {
      const f = await autoFill(en, id, curEn, curId, lockNext);
      en = f.en;
      id = f.id;
      if (f.translated) translatedCount++;
      if (f.skipped) skippedCount++;
      if (f.autoLock) lockNext = true;
    }

    if (en === curEn && id === curId) continue;
    rows.push({ key, page: pageId, section: slot.section, kind: slot.kind, ord: slot.ord, valueEn: en, valueId: id, hint: slot.hint, translationLocked: lockNext });
  }

  if (rows.length === 0) return { ok: true, message: "Tidak ada perubahan yang perlu disimpan." };

  try {
    await db
      .insert(siteContent)
      .values(rows)
      .onConflictDoUpdate({
        target: siteContent.key,
        set: {
            valueEn: sql`excluded.value_en`,
            valueId: sql`excluded.value_id`,
            translationLocked: sql`excluded.translation_locked`,
            updatedAt: sql`now()`,
          },
      });
  } catch {
    return { ok: false, message: "Gagal menyimpan ke database." };
  }
  await triggerRebuild();
  const note =
    (translatedCount ? ` ${translatedCount} diterjemahkan otomatis.` : "") +
    (skippedCount ? ` ${skippedCount} gagal diterjemahkan, isi manual.` : "");
  return { ok: true, message: `${rows.length} isian disimpan.${note} Situs publik diperbarui dalam 1-3 menit.` };
}

// ---------- kunci terjemahan per isian ----------

export async function setTranslationLock(key: string, locked: boolean): Promise<{ ok: boolean; locked: boolean }> {
  await requireAdmin();
  let found: { pageId: string; slot: Slot } | null = null;
  for (const [pageId, page] of Object.entries(pages)) {
    const slot = page.slots[key];
    if (slot) {
      found = { pageId, slot };
      break;
    }
  }
  if (!found || found.slot.kind !== "t") return { ok: false, locked: !locked };
  const { pageId, slot } = found;
  try {
    const [cur] = await db.select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
    await db
      .insert(siteContent)
      .values({
        key,
        page: pageId,
        section: slot.section,
        kind: slot.kind,
        ord: slot.ord,
        valueEn: cur ? cur.valueEn : slot.en,
        valueId: cur ? cur.valueId : slot.id,
        hint: slot.hint,
        translationLocked: !!locked,
      })
      .onConflictDoUpdate({ target: siteContent.key, set: { translationLocked: !!locked } });
  } catch {
    return { ok: false, locked: !locked };
  }
  return { ok: true, locked: !!locked };
}

export async function getTranslationLock(key: string): Promise<boolean> {
  await requireAdmin();
  const [row] = await db.select().from(siteContent).where(eq(siteContent.key, String(key))).limit(1);
  return !!row?.translationLocked;
}

// ---------- edit menu dari panel pratinjau ----------

export type MenuEdit = {
  id: number; // > 0: item yang sudah ada; <= 0: item baru
  labelEn: string;
  labelId: string;
  href: string;
  visible: boolean;
  newTab: boolean;
  variant: string; // link | button | ghost
  parentId: number | null; // submenu dari item lain (satu tingkat)
  del?: boolean;
};

const VARIANTS = new Set(["link", "button", "ghost"]);

export async function listMenuItems(menu: string = "header"): Promise<MenuEdit[]> {
  await requireAdmin();
  const rows = await db.select().from(menuItems).where(eq(menuItems.menu, menu)).orderBy(asc(menuItems.sortOrder), asc(menuItems.id));
  return rows.map((r) => ({
    id: r.id,
    labelEn: r.labelEn,
    labelId: r.labelId,
    href: r.href,
    visible: r.visible,
    newTab: r.newTab,
    variant: r.variant,
    parentId: r.parentId,
  }));
}

// Urutan item = urutan di dalam array. Item dengan id <= 0 dibuat baru; item `del` dihapus.
export async function saveMenuEdits(items: MenuEdit[], menu: string = "header"): Promise<{ ok: boolean; message: string }> {
  await requireAdmin();
  const invalid = { ok: false, message: "Data menu tidak valid." };
  if (!Array.isArray(items) || items.length > 60) return invalid;
  if (menu !== "header" && menu !== "footer") return invalid;

  const rowsNow = await db.select().from(menuItems).where(eq(menuItems.menu, menu));
  const byId = new Map(rowsNow.map((r) => [r.id, r] as const));
  const attrsDefault = menu === "header" ? (rowsNow[0]?.attrs ?? "") : "";

  const alive = new Map<number, MenuEdit>();
  for (const it of items) {
    const id = Number(it.id);
    if (Number.isInteger(id) && id > 0 && !it.del) alive.set(id, it);
  }

  const deletes: number[] = [];
  const updates: Array<{
    id: number;
    set: { labelEn: string; labelId: string; href: string; visible: boolean; newTab: boolean; variant: string; parentId: number | null; sortOrder: number };
  }> = [];
  const inserts: Array<typeof menuItems.$inferInsert> = [];
  let translated = 0;
  let order = 0;

  for (const [n, it] of items.entries()) {
    const id = Number(it.id);
    if (!Number.isInteger(id)) return invalid;
    const cur = id > 0 ? byId.get(id) : undefined;
    if (id > 0 && !cur) return { ok: false, message: `Baris ${n + 1}: item menu tidak ditemukan.` };

    if (it.del) {
      if (cur) deletes.push(cur.id);
      continue;
    }

    const labelEn = String(it.labelEn ?? "").trim();
    let labelId = String(it.labelId ?? "").trim();
    const href = String(it.href ?? "").trim();
    if (!labelEn || !href) return { ok: false, message: `Baris ${n + 1}: label dan tautan wajib diisi.` };
    if (/[<>]/.test(labelEn) || /[<>]/.test(labelId)) return { ok: false, message: `Baris ${n + 1}: label tidak boleh berisi tanda < atau >.` };
    if (!isSafeUrl(href)) return { ok: false, message: `Baris ${n + 1}: tautan tidak valid atau tidak aman.` };

    const variant = VARIANTS.has(String(it.variant)) ? String(it.variant) : "link";

    // Submenu: hanya di menu header, satu tingkat. Induk yang dihapus -> item naik ke tingkat atas.
    let parentId: number | null = it.parentId == null ? null : Number(it.parentId);
    if (menu !== "header") parentId = null;
    if (parentId !== null) {
      if (!Number.isInteger(parentId) || parentId <= 0 || !alive.has(parentId)) parentId = null;
      else if (parentId === id) return { ok: false, message: `Baris ${n + 1}: item tidak bisa menjadi submenu dirinya sendiri.` };
      else if (alive.get(parentId)?.parentId != null) return { ok: false, message: `Baris ${n + 1}: submenu hanya satu tingkat.` };
      else if (id > 0 && [...alive.values()].some((o) => o.parentId === id)) {
        return { ok: false, message: `Baris ${n + 1}: item yang punya submenu tidak bisa menjadi submenu.` };
      }
    }

    // Label EN baru/berubah dan ID tidak diubah (atau kosong): terjemahkan otomatis.
    const enChanged = !cur || labelEn !== cur.labelEn;
    const idUntouched = cur ? labelId === cur.labelId : labelId === "";
    if (enChanged && (idUntouched || labelId === "")) {
      const t = await translateText(labelEn, "en", "id");
      if (t && t.trim() && !/[<>]/.test(t)) {
        labelId = t.trim();
        translated++;
      } else if (labelId === "") {
        labelId = labelEn;
      }
    } else if (labelId === "") {
      labelId = labelEn;
    }

    const visible = !!it.visible;
    const newTab = !!it.newTab;
    const sortOrder = order++;

    if (cur) {
      const same =
        labelEn === cur.labelEn && labelId === cur.labelId && href === cur.href && visible === cur.visible &&
        newTab === cur.newTab && variant === cur.variant && parentId === cur.parentId && sortOrder === cur.sortOrder;
      if (same) continue;
      updates.push({ id: cur.id, set: { labelEn, labelId, href, visible, newTab, variant, parentId, sortOrder } });
    } else {
      inserts.push({ menu, labelEn, labelId, href, attrs: attrsDefault, newTab, visible, variant, parentId, sortOrder });
    }
  }

  if (!deletes.length && !updates.length && !inserts.length) return { ok: true, message: "Tidak ada perubahan menu." };

  try {
    if (deletes.length) await db.delete(menuItems).where(inArray(menuItems.id, deletes));
    for (const u of updates) await db.update(menuItems).set(u.set).where(eq(menuItems.id, u.id));
    if (inserts.length) await db.insert(menuItems).values(inserts);
  } catch {
    return { ok: false, message: "Gagal menyimpan menu." };
  }
  await triggerRebuild();
  const parts = [
    updates.length ? `${updates.length} diubah` : "",
    inserts.length ? `${inserts.length} baru` : "",
    deletes.length ? `${deletes.length} dihapus` : "",
    translated ? `${translated} diterjemahkan otomatis` : "",
  ].filter(Boolean);
  return { ok: true, message: `Menu disimpan (${parts.join(", ")}). Situs publik diperbarui dalam 1-3 menit.` };
}
