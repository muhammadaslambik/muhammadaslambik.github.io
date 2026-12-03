import { config } from "dotenv";
import { eq } from "drizzle-orm";

config({ path: ".env.local" });

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur");
  const { db } = await import("../src/lib/db");
  const { siteContent, menuItems } = await import("../src/lib/db/schema");
  const { pages } = await import("../src/generated/site-template");

  const rows = Object.entries(pages).flatMap(([pageId, page]) =>
    Object.entries(page.slots).map(([key, s]) => ({
      key,
      page: pageId,
      section: s.section,
      kind: s.kind,
      ord: s.ord,
      valueEn: s.en,
      valueId: s.id,
      hint: s.hint,
    })),
  );

  // onConflictDoNothing: menjalankan ulang tidak menimpa hasil edit di admin
  let inserted = 0;
  for (let i = 0; i < rows.length; i += 100) {
    const chunk = rows.slice(i, i + 100);
    const res = await db
      .insert(siteContent)
      .values(chunk)
      .onConflictDoNothing({ target: siteContent.key })
      .returning({ key: siteContent.key });
    inserted += res.length;
  }
  console.log(`Teks/tautan: ${rows.length} slot, ${inserted} baru ditambahkan.`);

  for (const page of Object.values(pages)) {
    for (const [menu, items] of Object.entries(page.menus)) {
      const existing = await db.select({ id: menuItems.id }).from(menuItems).where(eq(menuItems.menu, menu));
      if (existing.length > 0) {
        console.log(`Menu "${menu}": sudah ada ${existing.length} item, dilewati.`);
        continue;
      }
      if (items.length === 0) continue;
      await db.insert(menuItems).values(
        items.map((m, i) => ({
          menu,
          labelEn: m.labelEn,
          labelId: m.labelId,
          href: m.href,
          attrs: m.attrs,
          newTab: m.newTab,
          visible: true,
          sortOrder: i,
        })),
      );
      console.log(`Menu "${menu}": ${items.length} item ditambahkan.`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
