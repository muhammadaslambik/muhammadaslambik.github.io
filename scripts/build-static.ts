import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { asc, desc, eq } from "drizzle-orm";
import { renderApps } from "../src/lib/apps-html";

config({ path: ".env.local" });

const abs = (p: string) => path.join(process.cwd(), p);

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur");
  const { db } = await import("../src/lib/db");
  const { projects } = await import("../src/lib/db/schema");

  const items = await db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(desc(projects.featured), asc(projects.sortOrder));

  const src = fs.readFileSync(abs("legacy/index.html"), "utf8");
  const at = src.indexOf('<section id="contact"');
  if (at === -1) throw new Error('<section id="contact"> tidak ditemukan di legacy/index.html');
  const html = src.slice(0, at) + renderApps(items) + src.slice(at);

  fs.rmSync(abs("dist"), { recursive: true, force: true });
  fs.mkdirSync(abs("dist"), { recursive: true });
  fs.writeFileSync(abs("dist/index.html"), html, "utf8");
  for (const dir of ["css", "js", "assets"]) {
    fs.cpSync(abs(`legacy/${dir}`), abs(`dist/${dir}`), { recursive: true });
  }
  fs.copyFileSync(abs("legacy/foto-profil-transparan-tajam.png"), abs("dist/foto-profil-transparan-tajam.png"));
  fs.cpSync(abs("public/demo"), abs("dist/demo"), { recursive: true });
  if (fs.existsSync(abs("public/images"))) {
    fs.cpSync(abs("public/images"), abs("dist/images"), { recursive: true });
  }
  fs.writeFileSync(abs("dist/.nojekyll"), "");

  console.log(`Selesai: ${items.length} proyek terbit -> dist/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});