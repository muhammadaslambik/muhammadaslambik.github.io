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

const VARIANT_ATTRS: Record<string, string> = {
  button: ' class="btn"',
  ghost: ' class="btn btn-ghost"',
};

const MENU_CSS = `<style id="cms-menu-css">
.navdrop{position:relative;display:inline-flex;align-items:center}
.navdrop>a[data-navdrop]::after{content:"";display:inline-block;margin-left:6px;width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg) translateY(-2px);opacity:.7}
.navdrop-menu{display:none;position:absolute;top:100%;left:0;min-width:190px;padding:8px;flex-direction:column;gap:2px;background:rgba(12,16,20,.97);border:1px solid rgba(255,255,255,.12);border-radius:12px;box-shadow:0 14px 40px rgba(0,0,0,.45);z-index:80}
.navdrop:hover>.navdrop-menu,.navdrop:focus-within>.navdrop-menu{display:flex}
.navdrop-menu a{display:block;padding:8px 12px;border-radius:8px;white-space:nowrap}
.navdrop-menu a:hover{background:rgba(255,255,255,.07)}
.navlinks-mobile .navdrop,.mobile-menu .navdrop{display:block}
.navlinks-mobile .navdrop-menu,.mobile-menu .navdrop-menu{display:flex;position:static;min-width:0;padding:0 0 0 14px;background:none;border:0;box-shadow:none}
.footer-menu{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:12px;font-family:var(--mono,monospace);font-size:12px}
.footer-menu a{color:var(--muted,#9aa3ad);text-decoration:none}
.footer-menu a:hover{color:inherit}
</style>`;

function menuLink(m: MenuRow, edit: boolean, menuName: string, drop = false): string {
  const attrs = (m.variant ? VARIANT_ATTRS[m.variant] : undefined) ?? m.attrs;
  return `<a${attrs}${drop ? " data-navdrop" : ""} href="${escAttr(m.href)}"${m.newTab ? ' target="_blank" rel="noopener noreferrer"' : ""}${edit ? ` data-cms-menu="${menuName}"` : ""}>${bilingual(m.labelEn, m.labelId)}</a>`;
}

function renderMenu(items: MenuRow[], edit: boolean): string {
  const ids = new Set(items.map((m) => m.id).filter((v): v is number => typeof v === "number"));
  const kids = new Map<number, MenuRow[]>();
  const tops: MenuRow[] = [];
  for (const m of items) {
    if (m.parentId != null && ids.has(m.parentId)) {
      const list = kids.get(m.parentId) ?? [];
      list.push(m);
      kids.set(m.parentId, list);
    } else {
      tops.push(m);
    }
  }
  return tops
    .map((m) => {
      const sub = m.id != null ? kids.get(m.id) : undefined;
      if (!sub || sub.length === 0) return menuLink(m, edit, "header");
      return `<div class="navdrop">${menuLink(m, edit, "header", true)}<div class="navdrop-menu">${sub.map((c) => menuLink(c, edit, "header")).join("")}</div></div>`;
    })
    .join("");
}

function renderFooterMenu(items: MenuRow[], edit: boolean): string {
  if (items.length === 0) return "";
  return `<nav class="footer-menu" aria-label="Footer">${items
    .map((m) => menuLink({ ...m, attrs: "", variant: undefined }, edit, "footer"))
    .join("")}</nav>`;
}

function injectFooterMenu(html: string, nav: string): string {
  if (!nav) return html;
  const re = /<\/div>(\s*)<\/footer>/i;
  if (re.test(html)) return html.replace(re, (_m: string, ws: string) => `${nav}</div>${ws}</footer>`);
  return html.replace(/<\/footer>/i, () => `${nav}</footer>`);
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
    `<!DOCTYPE html>\n<html${page.htmlAttrs}>\n<head>${baseTag}${fill(page.head)}${MENU_CSS}</head>\n` +
    `<body${page.bodyAttrs}>${fill(bodyTpl)}${editScript}</body>\n</html>\n`;

  if (page.id === "index") html = injectFooterMenu(html, renderFooterMenu(data.menus["footer"] ?? [], edit));

  if (page.rootAssets) {
    html = html
      .replace(/(\s(?:src|href))="(css|js|assets)\//g, '$1="/$2/')
      .replace(/(\ssrc)="(foto-[^"]*)"/g, '$1="/$2"');
  }
  return html;
}
