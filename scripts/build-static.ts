import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";

config({ path: ".env.local" });

const abs = (p: string) => path.join(process.cwd(), p);

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur");
  const { loadSiteData } = await import("../src/lib/content");
  const { renderPage } = await import("../src/lib/render-page");
  const { pages } = await import("../src/generated/site-template");
  const { setting } = await import("../src/lib/seo");

  const data = await loadSiteData();

  fs.rmSync(abs("dist"), { recursive: true, force: true });
  fs.mkdirSync(abs("dist"), { recursive: true });

  for (const dir of ["css", "js", "assets"]) {
    fs.cpSync(abs(`legacy/${dir}`), abs(`dist/${dir}`), { recursive: true });
  }
  fs.copyFileSync(abs("legacy/foto-profil-transparan-tajam.png"), abs("dist/foto-profil-transparan-tajam.png"));
  fs.cpSync(abs("public/demo"), abs("dist/demo"), { recursive: true });
  if (fs.existsSync(abs("public/images"))) {
    fs.cpSync(abs("public/images"), abs("dist/images"), { recursive: true });
  }

  // Render semua halaman dari template + database (menimpa salinan statis demo)
  let written = 0;
  for (const page of Object.values(pages)) {
    const html = renderPage(page, data);
    const target = abs(`dist/${page.out}`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html, "utf8");
    written++;
  }
  if (!pages.index) throw new Error("Template 'index' tidak ada. Jalankan: npm run extract");

  let site = setting(data.settings, "seo.url").trim();
  if (site && !site.endsWith("/")) site += "/";
  fs.writeFileSync(abs("dist/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`, "utf8");
  fs.writeFileSync(
    abs("dist/sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}</loc></url>\n</urlset>\n`,
    "utf8",
  );
  fs.writeFileSync(abs("dist/.nojekyll"), "");

  console.log(`Selesai: ${written} halaman, ${data.projects.length} proyek terbit -> dist/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
