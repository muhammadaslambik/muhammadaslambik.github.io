import type { ProjectRow, SettingsMap } from "./site-types";

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const e = (s: string | null | undefined) => (s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
const bi = (en: string, id: string) =>
  `<span data-i18n="en">${e(en)}</span><span data-i18n="id">${e(id)}</span>`;
const web = (u: string | null) => (u && /^https?:\/\//i.test(u) ? u : null);

export const APPS_DEFAULTS = {
  "apps.title": { en: "Apps & Websites", id: "Aplikasi & Situs Web" },
  "apps.visit": { en: "Visit live site", id: "Buka situs" },
  "apps.source": { en: "View source code", id: "Lihat source code" },
} as const;

type AppsKey = keyof typeof APPS_DEFAULTS;

function label(settings: SettingsMap | undefined, key: AppsKey) {
  const def = APPS_DEFAULTS[key];
  const row = settings?.[key];
  return {
    en: row?.en ? row.en : def.en,
    id: row?.id ? row.id : def.id,
  };
}

function button(href: string, text: { en: string; id: string }) {
  return `<a class="project-open" style="text-decoration:none" href="${e(href)}" target="_blank" rel="noopener noreferrer"><span>${bi(text.en, text.id)}</span><span class="arrow">→</span></a>`;
}

function card(p: ProjectRow, visit: { en: string; id: string }, source: { en: string; id: string }, edit: boolean) {
  const live = web(p.liveUrl);
  const repo = web(p.repoUrl);
  const tags = [...(p.status === "in-progress" ? ["In progress"] : []), ...p.tags.slice(0, 4)];
  const impact = p.impactEn || p.impactId;
  return (
    `<article class="featured-card"${edit ? ` data-cms-project="${p.id}"` : ""}>` +
    (p.thumbnailUrl
      ? `<div class="featured-visual"><img src="${e(p.thumbnailUrl)}" alt="${e(p.title)}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>`
      : "") +
    `<div class="featured-tags">${tags.map((t) => `<span class="tag">${e(t)}</span>`).join("")}</div>` +
    `<h3>${e(p.title)}</h3>` +
    `<p>${bi(p.taglineEn, p.taglineId)}</p>` +
    (impact ? `<p>${bi(p.impactEn ?? p.impactId ?? "", p.impactId ?? p.impactEn ?? "")}</p>` : "") +
    (live ? button(live, visit) : "") +
    (repo ? button(repo, source) : "") +
    `</article>`
  );
}

export function renderApps(items: ProjectRow[], settings?: SettingsMap, edit = false) {
  if (items.length === 0) return "";
  const title = label(settings, "apps.title");
  const visit = label(settings, "apps.visit");
  const source = label(settings, "apps.source");
  return (
    `<section id="apps"><div class="wrap"><div class="featured-projects">` +
    `<h2 class="featured-projects-title">${bi(title.en, title.id)}</h2>` +
    `<div class="featured-grid">${items.map((p) => card(p, visit, source, edit)).join("")}</div>` +
    `</div></div></section>`
  );
}
