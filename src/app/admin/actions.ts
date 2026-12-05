"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../../lib/db";
import { projects } from "../../lib/db/schema";
import { requireAdmin } from "../../lib/session";
import { triggerRebuild } from "../../lib/publish";
import { translateText, type Lang } from "../../lib/translate";

const text = z.string().trim().transform((v) => v || null);
const webUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^https?:\/\//i.test(v), "harus diawali http:// atau https://")
  .transform((v) => v || null);
const imageUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^(https?:\/\/|\/)/i.test(v), "harus diawali http://, https://, atau /")
  .transform((v) => v || null);

const projectSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "hanya huruf kecil, angka, dan tanda hubung"),
    title: z.string().trim().min(1, "wajib diisi"),
    // Salah satu bahasa boleh kosong: akan diterjemahkan otomatis.
    taglineEn: z.string().trim(),
    taglineId: z.string().trim(),
    descriptionEn: text,
    descriptionId: text,
    impactEn: text,
    impactId: text,
    category: text,
    tags: z.string().transform((v) => v.split(",").map((t) => t.trim()).filter(Boolean)),
    thumbnailUrl: imageUrl,
    liveUrl: webUrl,
    repoUrl: webUrl,
    status: z.enum(["live", "in-progress"]),
    sortOrder: z.coerce.number().int(),
  })
  .refine((d) => d.taglineEn || d.taglineId, { message: "isi minimal satu bahasa", path: ["taglineEn"] });

type Pair = { en: string | null; id: string | null };

// Isi bahasa yang kosong, atau terjemahkan sisi yang baru berubah. Terkunci: tidak diubah.
async function fillPair(next: Pair, cur: Pair, locked: boolean): Promise<{ pair: Pair; failed: boolean }> {
  if (locked) return { pair: next, failed: false };
  const hasEn = !!next.en;
  const hasId = !!next.id;
  let from: Lang | null = null;
  if (hasEn && !hasId) from = "en";
  else if (!hasEn && hasId) from = "id";
  else if (hasEn && hasId) {
    const ec = next.en !== cur.en;
    const ic = next.id !== cur.id;
    if (ec && !ic) from = "en";
    else if (ic && !ec) from = "id";
  }
  if (!from) return { pair: next, failed: false };
  const to: Lang = from === "en" ? "id" : "en";
  const t = await translateText((from === "en" ? next.en : next.id) as string, from, to);
  if (t === null || !t.trim()) return { pair: next, failed: true };
  return { pair: from === "en" ? { en: next.en, id: t } : { en: t, id: next.id }, failed: false };
}

export async function saveProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const back = id ? `/admin/projects/${id}` : "/admin/projects/new";

  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const msg = `${issue.path.join(".") || "form"}: ${issue.message}`;
    redirect(`${back}?error=${encodeURIComponent(msg)}`);
  }

  const cur = id ? (await db.select().from(projects).where(eq(projects.id, id)).limit(1))[0] : undefined;
  // Kunci hanya diubah bila formulir mengirim kotak centangnya (penanda lockPresent).
  const locked = formData.has("lockPresent") ? formData.get("translationLocked") === "on" : (cur?.translationLocked ?? false);

  const d = parsed.data;
  const tagline = await fillPair(
    { en: d.taglineEn || null, id: d.taglineId || null },
    { en: cur?.taglineEn ?? null, id: cur?.taglineId ?? null },
    locked,
  );
  const desc = await fillPair(
    { en: d.descriptionEn, id: d.descriptionId },
    { en: cur?.descriptionEn ?? null, id: cur?.descriptionId ?? null },
    locked,
  );
  const impact = await fillPair(
    { en: d.impactEn, id: d.impactId },
    { en: cur?.impactEn ?? null, id: cur?.impactId ?? null },
    locked,
  );

  if (!tagline.pair.en || !tagline.pair.id) {
    redirect(`${back}?error=${encodeURIComponent("Terjemahan otomatis gagal. Isi tagline di kedua bahasa.")}`);
  }

  const values = {
    ...d,
    taglineEn: tagline.pair.en as string,
    taglineId: tagline.pair.id as string,
    descriptionEn: desc.pair.en,
    descriptionId: desc.pair.id,
    impactEn: impact.pair.en,
    impactId: impact.pair.id,
    translationLocked: locked,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };

  let failed = false;
  try {
    if (id) await db.update(projects).set(values).where(eq(projects.id, id));
    else await db.insert(projects).values(values);
  } catch {
    failed = true;
  }
  if (failed) {
    redirect(`${back}?error=${encodeURIComponent("Gagal menyimpan. Slug mungkin sudah dipakai.")}`);
  }

  await triggerRebuild();
  redirect("/admin/projects?ok=1");
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (Number.isInteger(id) && id > 0) {
    await db.delete(projects).where(eq(projects.id, id));
  }
  await triggerRebuild();
  redirect("/admin/projects?ok=1");
}
