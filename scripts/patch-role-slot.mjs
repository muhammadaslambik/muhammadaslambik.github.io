// Menambah baris jabatan di hero sebagai slot CMS bernama "role" (sekali pakai, idempoten).
// Tidak menggeser penomoran slot lain.
import fs from "node:fs";

const HTML = "legacy/index.html";
const EXT = "scripts/extract-content.mjs";
for (const f of [HTML, EXT]) {
  if (!fs.existsSync(f)) { console.error(`GAGAL: ${f} tidak ada. Jalankan dari root repo.`); process.exit(1); }
}

const ROLE = "Junior Full Stack Website/Software Developer &amp; AI Automation Engineer";
const count = (s, m) => s.split(m).length - 1;
const nlOf = (s) => (s.includes("\r\n") ? "\r\n" : "\n");

const html = fs.readFileSync(HTML, "utf8");
const ext = fs.readFileSync(EXT, "utf8");

const htmlMarker = '<p class="lede hero-description">';
const extMarker = String.raw`const totalSpans = (body.match(/<span\b[^>]*\bdata-i18n=/g) ?? []).length;`;

const htmlDone = html.includes("<!--slot:role|");
const extDone = ext.includes("<!--slot:");

if (!htmlDone && count(html, htmlMarker) !== 1) {
  console.error(`GAGAL: penanda hero di ${HTML} ditemukan ${count(html, htmlMarker)} kali (harus 1). Tidak ada yang diubah.`);
  process.exit(1);
}
if (!extDone && count(ext, extMarker) !== 1) {
  console.error(`GAGAL: penanda di ${EXT} ditemukan ${count(ext, extMarker)} kali (harus 1). Tidak ada yang diubah.`);
  process.exit(1);
}

if (!htmlDone) {
  const nl = nlOf(html);
  const line = `<p class="hero-role"><!--slot:role|${ROLE}|${ROLE}--></p>${nl}`;
  fs.writeFileSync(HTML, html.replace(htmlMarker, () => line + htmlMarker), "utf8");
  console.log("berhasil: baris jabatan ditambahkan di legacy/index.html");
} else console.log("legacy/index.html: sudah terpasang.");

if (!extDone) {
  const nl = nlOf(ext);
  const block = [
    "  // Slot bernama: <!--slot:nama|teks EN|teks ID--> menjadi {{t:<halaman>.<bagian>.nama}}",
    "  // tanpa menggeser penomoran slot lain.",
    "  body = body.replace(/<!--slot:([a-z][\\w-]*)\\|([\\s\\S]*?)\\|([\\s\\S]*?)-->/g, (all, name, en, id, offset) => {",
    "    const sec = sectionAt(computeMarkers(body), offset);",
    "    const key = `${def.id}.${sec}.${name}`;",
    '    slots[key] = { section: sec, kind: "t", ord: 0, en: en.trim(), id: id.trim(), hint: "" };',
    "    return `{{t:${key}}}`;",
    "  });",
    "",
    "  ",
  ].join(nl);
  fs.writeFileSync(EXT, ext.replace(extMarker, () => block + extMarker), "utf8");
  console.log("berhasil: scripts/extract-content.mjs mendukung slot bernama");
} else console.log("extract-content.mjs: sudah terpasang.");

console.log("Berikutnya: npm run extract, npm run db:seed-content, npm run build:static");
