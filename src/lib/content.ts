import { asc, desc, eq } from "drizzle-orm";
import { db } from "./db";
import { siteContent, menuItems, settings, projects } from "./db/schema";
import type { SiteData, MenuRow, SettingsMap, ContentValue } from "./site-types";

// Satu kali ambil semua data yang dibutuhkan untuk merender situs publik.
export async function loadSiteData(): Promise<SiteData> {
  const [c, m, s, p] = await Promise.all([
    db.select().from(siteContent),
    db.select().from(menuItems).orderBy(asc(menuItems.sortOrder), asc(menuItems.id)),
    db.select().from(settings),
    db
      .select()
      .from(projects)
      .where(eq(projects.published, true))
      .orderBy(desc(projects.featured), asc(projects.sortOrder), asc(projects.id)),
  ]);

  const content: Record<string, ContentValue> = {};
  for (const r of c) content[r.key] = { valueEn: r.valueEn, valueId: r.valueId };

  // Nama menu hanya dicatat bila ada barisnya (walau semua disembunyikan),
  // supaya menu kosong yang disengaja tidak digantikan nilai bawaan.
  const menus: Record<string, MenuRow[]> = {};
  const hiddenIds = new Set(m.filter((r) => !r.visible).map((r) => r.id));
  for (const r of m) {
    const list = (menus[r.menu] ??= []);
    if (r.visible && !(r.parentId != null && hiddenIds.has(r.parentId))) {
      list.push({ id: r.id, parentId: r.parentId, variant: r.variant, labelEn: r.labelEn, labelId: r.labelId, href: r.href, attrs: r.attrs, newTab: r.newTab });
    }
  }

  const map: SettingsMap = {};
  for (const r of s) map[r.key] = { en: r.valueEn, id: r.valueId };

  return { content, menus, settings: map, projects: p };
}
