import { renderApps } from "./apps-html";
import { buildSeo } from "./seo";
import type { MenuRow, PageTemplate, SiteData } from "./site-types";

export type RenderOptions = {
  // Mode editor: tambahkan penanda data-cms-* dan skrip penyunting langsung
  edit?: boolean;
  // <base href> untuk halaman yang memakai path relatif (pratinjau halaman demo)
  base?: string;
};

const TOKEN = /\{\{(t|a|menu|apps|seo)(?::([\w.-]+))?\}\}/g;
const TAG_RE = /<([a-zA-Z][\w:-]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>]+))?)*)\s*(\/?)>/g;

const escAttr = (s: string) => s.replace(/"/g, "&quot;");

function bilingual(en: string | null, id: string | null): string {
  return (
    (en !== null ? `<span data-i18n="en">${en}</span>` : "") +
    (id !== null ? `<span data-i18n="id">${id}</span>` : "")
  );
}

function bilingualEdit(key: string, en: string | null, id: string | null): string {
  return (
    (en !== null ? `<span data-i18n="en" data-cms-key="${key}" data-cms-lang="en">${en}</span>` : "") +
    (id !== null ? `<span data-i18n="id" data-cms-key="${key}" data-cms-lang="id">${id}</span>` : "")
  );
}

function renderMenu(items: MenuRow[], edit: boolean): string {
  return items
    .map(
      (m) =>
        `<a${m.attrs} href="${escAttr(m.href)}"${m.newTab ? ' target="_blank" rel="noopener noreferrer"' : ""}${edit ? ' data-cms-menu="header"' : ""}>${bilingual(m.labelEn, m.labelId)}</a>`,
    )
    .join("");
}

// Beri tahu penyunting elemen mana yang memuat slot tautan/gambar: data-cms-a="href=KEY|src=KEY"
function markAttrSlots(tpl: string): string {
  return tpl.replace(TAG_RE, (full: string, tag: string, attrs: string, slash: string) => {
    if (!attrs || !attrs.includes("{{a:")) return full;
    const pairs = [...attrs.matchAll(/\s([^\s"'<>\/=]+)\s*=\s*"\{\{a:([\w.-]+)\}\}"/g)].map((m) => `${m[1]}=${m[2]}`);
    if (!pairs.length) return full;
    return `<${tag}${attrs} data-cms-a="${pairs.join("|")}"${slash ? " /" : ""}>`;
  });
}

export function renderPage(page: PageTemplate, data: SiteData, opts: RenderOptions = {}): string {
  const edit = Boolean(opts.edit);

  const fill = (tpl: string): string =>
    tpl.replace(TOKEN, (_all: string, kind: string, key: string | undefined) => {
      switch (kind) {
        case "t": {
          const k = key ?? "";
          const v = data.content[k];
          const d = page.slots[k];
          const en = v ? v.valueEn : (d?.en ?? null);
          const id = v ? v.valueId : (d?.id ?? null);
          return edit ? bilingualEdit(k, en, id) : bilingual(en, id);
        }
        case "a": {
          const k = key ?? "";
          const v = data.content[k];
          const d = page.slots[k];
          return escAttr((v ? v.valueEn : d?.en) ?? "");
        }
        case "menu": {
          const k = key ?? "";
          return renderMenu(data.menus[k] ?? page.menus[k] ?? [], edit);
        }
        case "apps":
          return renderApps(data.projects, data.settings, edit);
        case "seo":
          return buildSeo(data.settings);
        default:
          return "";
      }
    });

  const bodyTpl = edit ? markAttrSlots(page.body) : page.body;
  const baseTag = opts.base ? `<base href="${escAttr(opts.base)}">\n` : "";
  const editScript = edit ? `<script src="/cms-edit.js"></script>\n` : "";

  let html =
    `<!DOCTYPE html>\n<html${page.htmlAttrs}>\n<head>${baseTag}${fill(page.head)}</head>\n` +
    `<body${page.bodyAttrs}>${fill(bodyTpl)}${editScript}</body>\n</html>\n`;

  if (page.rootAssets) {
    html = html
      .replace(/(\s(?:src|href))="(css|js|assets)\//g, '$1="/$2/')
      .replace(/(\ssrc)="(foto-[^"]*)"/g, '$1="/$2"');
  }
  return html;
}
