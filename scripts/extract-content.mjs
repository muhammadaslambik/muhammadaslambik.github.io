// Mengubah halaman HTML lama menjadi template + daftar "slot" yang bisa diedit lewat CMS.
// Sumber (legacy/index.html dll.) TIDAK diubah. Hasil: src/generated/site-template.ts
import fs from "node:fs";
import path from "node:path";

const ROOT = process.env.EXTRACT_ROOT ? path.resolve(process.env.EXTRACT_ROOT) : process.cwd();
const abs = (p) => path.join(ROOT, p);

const PAGES = [
  { id: "index", label: "Beranda", file: "legacy/index.html", out: "index.html", main: true },
  { id: "demo", label: "Demo: Beranda", file: "public/demo/index.html", out: "demo/index.html" },
  {
    id: "demo-crm",
    label: "Demo: CRM Lead Qualification",
    file: "public/demo/ai-lead-qualification-crm-automation/index.html",
    out: "demo/ai-lead-qualification-crm-automation/index.html",
  },
];

const SECTION_LABELS = {
  main: "Isi halaman",
  header: "Header & Navigasi",
  home: "Hero (Beranda)",
  about: "Tentang",
  services: "Layanan",
  skill: "Skill",
  project: "Proyek",
  contact: "Kontak",
  footer: "Footer",
};

// ---------- utilitas pencocokan tag ----------

function spanEnd(html, from) {
  const re = /<span\b[^>]*>|<\/span\s*>/gi;
  re.lastIndex = from;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    if (m[0][1] === "/") {
      depth--;
      if (depth === 0) return { innerEnd: m.index, end: m.index + m[0].length };
    } else if (!m[0].endsWith("/>")) {
      depth++;
    }
  }
  return null;
}

function readSpanAt(html, idx) {
  const re = /<span data-i18n="(en|id)">/y;
  re.lastIndex = idx;
  const m = re.exec(html);
  if (!m) return null;
  const from = idx + m[0].length;
  const close = spanEnd(html, from);
  if (!close) return null;
  return { lang: m[1], inner: html.slice(from, close.innerEnd), end: close.end };
}

function readPairAt(html, idx) {
  const first = readSpanAt(html, idx);
  if (!first) return null;
  const pair = { en: null, id: null };
  pair[first.lang] = first.inner;
  let end = first.end;
  const ws = /\s*/y;
  ws.lastIndex = first.end;
  ws.exec(html);
  const second = readSpanAt(html, ws.lastIndex);
  if (second && second.lang !== first.lang) {
    pair[second.lang] = second.inner;
    end = second.end;
  }
  return { ...pair, end };
}

function computeMarkers(html) {
  const marks = [{ pos: 0, id: "main" }];
  const re = /<(header|footer)>|<section\b[^>]*?\bid="([^"]+)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) marks.push({ pos: m.index, id: m[1] ? m[1].toLowerCase() : m[2] });
  return marks;
}

function sectionAt(marks, pos) {
  let id = marks[0].id;
  for (const mk of marks) {
    if (mk.pos <= pos) id = mk.id;
    else break;
  }
  return id;
}

const stripTags = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// ---------- ekstraksi ----------

function extractText(html, pageId, slots, counters) {
  const marks = computeMarkers(html);
  const open = /<span data-i18n="(?:en|id)">/g;
  let out = "";
  let pos = 0;
  let m;
  while ((m = open.exec(html))) {
    if (m.index < pos) continue;
    const pair = readPairAt(html, m.index);
    if (!pair) continue;
    const sec = sectionAt(marks, m.index);
    const n = (counters[`${sec}:t`] = (counters[`${sec}:t`] ?? 0) + 1);
    const key = `${pageId}.${sec}.t${n}`;
    slots[key] = { section: sec, kind: "t", ord: 0, en: pair.en, id: pair.id, hint: "" };
    out += html.slice(pos, m.index) + `{{t:${key}}}`;
    pos = pair.end;
    open.lastIndex = pair.end;
  }
  return out + html.slice(pos);
}

const SKIP_TAGS = new Set(["link", "script", "meta", "base", "html", "head", "style", "title"]);
const TAG_RE = /<([a-zA-Z][\w:-]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>]+))?)*)\s*\/?>/g;
const ATTR_RE = /(\s+)([^\s"'<>\/=]+)(\s*=\s*)"([^"]*)"/g;

function wantAttr(tag, name, value) {
  if (value === "" || value.includes("{{")) return false;
  if (tag === "a" && name === "href") return true;
  if (name === "src" && ["img", "iframe", "source", "video", "audio"].includes(tag)) {
    return !value.startsWith("data:");
  }
  if (name.startsWith("data-") && /(url|href|src|link|video|embed|poster)/.test(name)) {
    return /^(https?:\/\/|\/)/.test(value);
  }
  return false;
}

function extractAttrs(html, pageId, slots, counters, ctxs) {
  const marks = computeMarkers(html);
  return html.replace(TAG_RE, (full, tagName, attrsStr, ...rest) => {
    const offset = rest[rest.length - 2];
    const tag = tagName.toLowerCase();
    if (SKIP_TAGS.has(tag) || !attrsStr) return full;
    const altM = /\balt="([^"]*)"/i.exec(attrsStr);
    const newAttrs = attrsStr.replace(ATTR_RE, (all, sp, name, eq, value) => {
      const lname = name.toLowerCase();
      if (!wantAttr(tag, lname, value)) return all;
      const sec = sectionAt(marks, offset);
      const n = (counters[`${sec}:a`] = (counters[`${sec}:a`] ?? 0) + 1);
      const key = `${pageId}.${sec}.a${n}`;
      slots[key] = { section: sec, kind: "a", ord: 0, en: value, id: null, hint: "" };
      ctxs[key] = { tag, name: lname, alt: altM ? altM[1] : "" };
      return `${sp}${name}${eq}"{{a:${key}}}"`;
    });
    return newAttrs === attrsStr ? full : full.replace(attrsStr, () => newAttrs);
  });
}

function cleanAttrs(rest) {
  let a = rest
    .replace(/\s*\btarget="[^"]*"/gi, "")
    .replace(/\s*\brel="[^"]*"/gi, "")
    .replace(/\s*\baria-current="[^"]*"/gi, "");
  a = a.replace(/\sclass="([^"]*)"/i, (all, cls) => {
    const kept = cls
      .split(/\s+/)
      .filter((c) => c && !/^(active|current|is-active|selected)$/i.test(c));
    return kept.length ? ` class="${kept.join(" ")}"` : "";
  });
  a = a.replace(/\s+/g, " ").trimEnd();
  return a === "" ? "" : a.startsWith(" ") ? a : ` ${a}`;
}

function labelOf(inner) {
  const idx = inner.search(/<span data-i18n="/);
  if (idx >= 0) {
    const pair = readPairAt(inner, idx);
    if (pair) {
      return { en: pair.en ?? pair.id ?? "", id: pair.id ?? pair.en ?? "" };
    }
  }
  const t = stripTags(inner);
  return { en: t, id: t };
}

function extractNavMenu(html) {
  const open = /<div class="navlinks">/.exec(html);
  if (!open) return null;
  const start = open.index + open[0].length;
  const re = /<div\b[^>]*>|<\/div\s*>/gi;
  re.lastIndex = start;
  let depth = 1;
  let m;
  let endInner = -1;
  while ((m = re.exec(html))) {
    if (m[0][1] === "/") {
      depth--;
      if (depth === 0) {
        endInner = m.index;
        break;
      }
    } else depth++;
  }
  if (endInner < 0) return null;
  const inner = html.slice(start, endInner);
  const items = [];
  const aRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let a;
  while ((a = aRe.exec(inner))) {
    const hrefM = /\bhref="([^"]*)"/.exec(a[1]);
    if (!hrefM) continue;
    const rest = a[1].replace(/\s*\bhref="[^"]*"/, "");
    const label = labelOf(a[2]);
    items.push({
      labelEn: label.en,
      labelId: label.id,
      href: hrefM[1],
      attrs: cleanAttrs(rest),
      newTab: /\btarget="_blank"/i.test(rest),
    });
  }
  if (!items.length) return null;
  return { html: html.slice(0, start) + "{{menu:header}}" + html.slice(endInner), items };
}

function splitDocument(src) {
  const htmlOpen = /<html\b([^>]*)>/i.exec(src);
  const headM = /<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(src);
  const bodyOpen = /<body\b([^>]*)>/i.exec(src);
  const bodyEnd = src.lastIndexOf("</body>");
  if (!bodyOpen || bodyEnd < 0) throw new Error("Tag <body> tidak ditemukan");
  return {
    htmlAttrs: htmlOpen ? htmlOpen[1] : "",
    head: headM ? headM[1] : "",
    bodyAttrs: bodyOpen[1],
    body: src.slice(bodyOpen.index + bodyOpen[0].length, bodyEnd),
  };
}

function stripSeoFromHead(head) {
  return head
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]*|twitter:[^"]*)"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="(?:canonical|icon|shortcut icon)"[^>]*>\s*/gi, "")
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "")
    .trimEnd();
}

// ---------- proses satu halaman ----------

function processPage(def) {
  const file = abs(def.file);
  if (!fs.existsSync(file)) return { skipped: `file tidak ada: ${def.file}` };
  const src = fs.readFileSync(file, "utf8");
  if (src.includes("{{")) throw new Error(`${def.file} memuat "{{" yang bentrok dengan token template`);

  const doc = splitDocument(src);
  const slots = {};
  const counters = {};
  const ctxs = {};
  const menus = {};
  let body = doc.body;

  if (def.main) {
    const nav = extractNavMenu(body);
    if (nav) {
      body = nav.html;
      menus.header = nav.items;
    }
    const contactAt = body.search(/<section\b[^>]*\bid="contact"/);
    if (contactAt >= 0 && !body.includes("<!--no-apps-->")) body = body.slice(0, contactAt) + "{{apps}}\n" + body.slice(contactAt);
  }

    // Slot bernama: <!--slot:nama|teks EN|teks ID--> menjadi {{t:<halaman>.<bagian>.nama}}
  // tanpa menggeser penomoran slot lain.
  body = body.replace(/<!--slot:([a-z][\w-]*)\|([\s\S]*?)\|([\s\S]*?)-->/g, (all, name, en, id, offset) => {
    const sec = sectionAt(computeMarkers(body), offset);
    const key = `${def.id}.${sec}.${name}`;
    slots[key] = { section: sec, kind: "t", ord: 0, en: en.trim(), id: id.trim(), hint: "" };
    return `{{t:${key}}}`;
  });

  const totalSpans = (body.match(/<span\b[^>]*\bdata-i18n=/g) ?? []).length;
  body = extractText(body, def.id, slots, counters);
  body = extractAttrs(body, def.id, slots, counters, ctxs);

  // urutan tampil = urutan di dokumen; petunjuk tautan dari teks terdekat
  const order = [...body.matchAll(/\{\{([ta]):([\w.-]+)\}\}/g)];
  order.forEach((m, i) => {
    slots[m[2]].ord = i;
  });
  for (const m of order) {
    const key = m[2];
    const slot = slots[key];
    if (slot.kind !== "a") continue;
    const ctx = ctxs[key];
    if (ctx.tag === "img") {
      slot.hint = `Gambar${ctx.alt ? ` — ${ctx.alt}` : ""}`;
    } else if (ctx.tag === "a") {
      const after = body.slice(m.index, m.index + 500);
      const near = /\{\{t:([\w.-]+)\}\}/.exec(after);
      const text = near && slots[near[1]] ? stripTags(slots[near[1]].en ?? slots[near[1]].id ?? "") : "";
      slot.hint = `Tautan${text ? ` — ${text.slice(0, 60)}` : ""}`;
    } else {
      slot.hint = `${ctx.tag} ${ctx.name}`;
    }
  }

  let head = doc.head;
  if (def.main) head = `${stripSeoFromHead(head)}\n{{seo}}\n`;

  const sectionIds = [...new Set(Object.values(slots).map((s) => s.section))];
  const markerOrder = computeMarkers(doc.body).map((m) => m.id);
  sectionIds.sort((a, b) => {
    const ia = markerOrder.indexOf(a);
    const ib = markerOrder.indexOf(b);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
  });
  const sections = sectionIds.map((id) => ({ id, label: SECTION_LABELS[id] ?? id }));

  const page = {
    id: def.id,
    label: def.label,
    out: def.out,
    htmlAttrs: doc.htmlAttrs,
    bodyAttrs: doc.bodyAttrs,
    head,
    body,
    rootAssets: Boolean(def.main),
    sections,
    slots,
    menus,
  };

  const stats = {
    texts: Object.values(slots).filter((s) => s.kind === "t").length,
    lone: Object.values(slots).filter((s) => s.kind === "t" && (s.en === null || s.id === null)).length,
    links: Object.values(slots).filter((s) => s.kind === "a").length,
    menuItems: (menus.header ?? []).length,
    skippedSpans: totalSpans - Object.values(slots).filter((s) => s.kind === "t").reduce((n, s) => n + (s.en !== null) + (s.id !== null), 0),
    svgLabels: (doc.body.match(/data-lang-en=/g) ?? []).length,
    perSection: Object.fromEntries(sections.map((s) => [s.id, Object.values(slots).filter((x) => x.section === s.id).length])),
    footerPreview: def.main ? (/<footer>[\s\S]*?<\/footer>/.exec(doc.body)?.[0] ?? "").slice(0, 900) : "",
  };
  return { page, stats };
}

// ---------- jalankan ----------

const pages = {};
console.log("== Ekstraksi konten ==");
for (const def of PAGES) {
  const res = processPage(def);
  if (res.skipped) {
    console.log(`- ${def.id}: dilewati (${res.skipped})`);
    continue;
  }
  const { page, stats } = res;
  if (stats.texts + stats.links + stats.menuItems === 0) {
    console.log(`- ${def.id}: tidak ada teks dwibahasa yang dikenali, dilewati`);
    continue;
  }
  pages[def.id] = page;
  console.log(`- ${def.id}: ${stats.texts} teks (${stats.lone} satu bahasa), ${stats.links} tautan/gambar, ${stats.menuItems} item menu`);
  console.log(`    per bagian: ${JSON.stringify(stats.perSection)}`);
  if (stats.skippedSpans > 0) console.log(`    ${stats.skippedSpans} span data-i18n tidak standar (dibiarkan statis)`);
  if (stats.svgLabels > 0) console.log(`    ${stats.svgLabels} label di dalam ilustrasi SVG (tidak bisa diedit)`);
  if (stats.footerPreview) console.log(`    cuplikan footer:\n${stats.footerPreview}\n`);
}

const outDir = abs("src/generated");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "site-template.ts"),
  `// Dibuat otomatis oleh scripts/extract-content.mjs. Jangan diedit manual.\n` +
    `import type { PageTemplate } from "../lib/site-types";\n\n` +
    `export const pages: Record<string, PageTemplate> = ${JSON.stringify(pages, null, 1)};\n`,
  "utf8",
);

// Salin aset statis ke public/ agar pratinjau di Worker memuat CSS/JS/gambar yang sama
const copies = [
  ["legacy/css", "public/css"],
  ["legacy/js", "public/js"],
  ["legacy/assets", "public/assets"],
];
for (const [from, to] of copies) {
  if (fs.existsSync(abs(from))) fs.cpSync(abs(from), abs(to), { recursive: true });
}
if (fs.existsSync(abs("legacy/foto-profil-transparan-tajam.png"))) {
  fs.copyFileSync(abs("legacy/foto-profil-transparan-tajam.png"), abs("public/foto-profil-transparan-tajam.png"));
}
console.log(`Selesai: ${Object.keys(pages).length} halaman -> src/generated/site-template.ts`);
