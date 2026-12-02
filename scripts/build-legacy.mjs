import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const abs = (p) => path.join(root, p);
const read = (p) => fs.readFileSync(abs(p), "utf8");
const write = (p, s) => {
  fs.mkdirSync(path.dirname(abs(p)), { recursive: true });
  fs.writeFileSync(abs(p), s, "utf8");
};

const src = read("legacy/index.html");
const bodyOpen = src.match(/<body([^>]*)>/i);
if (!bodyOpen) throw new Error("Tag <body> tidak ditemukan");
const head = src.slice(0, bodyOpen.index);
const bodyEnd = src.lastIndexOf("</body>");
let body = src.slice(bodyOpen.index + bodyOpen[0].length, bodyEnd);

// Skrip dimuat terpisah lewat /legacy.js; path gambar dibuat absolut
body = body.replace(/<script\s+src="js\/script-\d+\.js"><\/script>\s*/g, "");
body = body.replace(/(src|href)="(assets\/|foto-)/g, '$1="/$2');

const idx = body.indexOf('<section id="contact"');
if (idx === -1) throw new Error('<section id="contact"> tidak ditemukan');

const title = (head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "Muhammad Aslambik").replace(/&amp;/g, "&").trim();
const description = head.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? "";
const bodyClass = bodyOpen[1].match(/class="([^"]*)"/i)?.[1] ?? "";

const ts = (name, value) =>
  `// Dibuat otomatis oleh scripts/build-legacy.mjs. Jangan diedit manual.\nexport const ${name}: string = ${JSON.stringify(value)};\n`;
write("src/legacy/before.ts", ts("before", body.slice(0, idx)));
write("src/legacy/after.ts", ts("after", body.slice(idx)));
write("src/legacy/meta.ts", `export const meta = ${JSON.stringify({ title, description, bodyClass }, null, 2)};\n`);

// Gabungkan skrip lama; bungkus agar event DOMContentLoaded/load tetap jalan
const shim =
  '(function(){var d=document,w=window,da=d.addEventListener.bind(d),wa=w.addEventListener.bind(w);' +
  'd.addEventListener=function(t,f,o){if(t==="DOMContentLoaded"&&d.readyState!=="loading"){setTimeout(f,0);return}da(t,f,o)};' +
  'w.addEventListener=function(t,f,o){if(t==="load"&&d.readyState==="complete"){setTimeout(f,0);return}wa(t,f,o)}})();\n';
const files = fs
  .readdirSync(abs("legacy/js"))
  .filter((f) => /^script-\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));
write("public/legacy.js", shim + files.map((f) => read(`legacy/js/${f}`)).join("\n;\n"));

// Salin aset statis ke public/
fs.cpSync(abs("legacy/css"), abs("public/css"), { recursive: true });
fs.cpSync(abs("legacy/assets"), abs("public/assets"), { recursive: true });
fs.copyFileSync(abs("legacy/foto-profil-transparan-tajam.png"), abs("public/foto-profil-transparan-tajam.png"));

console.log("Judul:", title);
console.log("Class body:", bodyClass || "(kosong)");
console.log("Skrip inline tersisa di body:", (body.match(/<script\b/gi) || []).length);
console.log("Skrip digabung:", files.join(", "));
console.log("Tag head:");
for (const m of head.match(/<(meta|link)\b[^>]*>/gi) ?? []) console.log("  " + m.slice(0, 140));