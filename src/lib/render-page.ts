import { renderApps } from "./apps-html";
import { buildSeo } from "./seo";
import type { MenuRow, PageTemplate, SiteData } from "./site-types";

const TOKEN = /\{\{(t|a|menu|apps|seo)(?::([\w.-]+))?\}\}/g;

const escAttr = (s: string) => s.replace(/"/g, "&quot;");

function bilingual(en: string | null, id: string | null): string {
  return (
    (en !== null ? `<span data-i18n="en">${en}</span>` : "") +
    (id !== null ? `<span data-i18n="id">${id}</span>` : "")
  );
}

function renderMenu(items: MenuRow[]): string {
  return items
    .map(
      (m) =>
        `<a${m.attrs} href="${escAttr(m.href)}"${m.newTab ? ' target="_blank" rel="noopener noreferrer"' : ""}>${bilingual(m.labelEn, m.labelId)}</a>`,
    )
    .join("");
}

export function renderPage(page: PageTemplate, data: SiteData): string {
  const fill = (tpl: string): string =>
    tpl.replace(TOKEN, (_all, kind: string, key: string | undefined) => {
      switch (kind) {
        case "t": {
          const k = key ?? "";
          const v = data.content[k];
          const d = page.slots[k];
          return bilingual(v ? v.valueEn : (d?.en ?? null), v ? v.valueId : (d?.id ?? null));
        }
        case "a": {
          const k = key ?? "";
          const v = data.content[k];
          const d = page.slots[k];
          return escAttr((v ? v.valueEn : d?.en) ?? "");
        }
        case "menu": {
          const k = key ?? "";
          return renderMenu(data.menus[k] ?? page.menus[k] ?? []);
        }
        case "apps":
          return renderApps(data.projects, data.settings);
        case "seo":
          return buildSeo(data.settings);
        default:
          return "";
      }
    });

  let html =
    `<!DOCTYPE html>\n<html${page.htmlAttrs}>\n<head>${fill(page.head)}</head>\n` +
    `<body${page.bodyAttrs}>${fill(page.body)}</body>\n</html>\n`;

  if (page.rootAssets) {
    html = html
      .replace(/(\s(?:src|href))="(css|js|assets)\//g, '$1="/$2/')
      .replace(/(\ssrc)="(foto-[^"]*)"/g, '$1="/$2"');
  }
  return html;
}
