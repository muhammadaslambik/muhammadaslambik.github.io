import type { projects } from "@/lib/db/schema";

type Project = typeof projects.$inferSelect;

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const e = (s: string | null | undefined) => (s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
const bi = (en: string, id: string) =>
  `<span data-i18n="en">${e(en)}</span><span data-i18n="id">${e(id)}</span>`;
const web = (u: string | null) => (u && /^https?:\/\//i.test(u) ? u : null);

function button(href: string, en: string, id: string) {
  return `<a class="project-open" style="text-decoration:none" href="${e(href)}" target="_blank" rel="noopener noreferrer"><span>${bi(en, id)}</span><span class="arrow">→</span></a>`;
}

function card(p: Project) {
  const live = web(p.liveUrl);
  const repo = web(p.repoUrl);
  const tags = [...(p.status === "in-progress" ? ["In progress"] : []), ...p.tags.slice(0, 4)];
  const impact = p.impactEn || p.impactId;
  return (
    `<article class="featured-card">` +
    (p.thumbnailUrl
      ? `<div class="featured-visual"><img src="${e(p.thumbnailUrl)}" alt="${e(p.title)}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>`
      : "") +
    `<div class="featured-tags">${tags.map((t) => `<span class="tag">${e(t)}</span>`).join("")}</div>` +
    `<h3>${e(p.title)}</h3>` +
    `<p>${bi(p.taglineEn, p.taglineId)}</p>` +
    (impact ? `<p>${bi(p.impactEn ?? p.impactId ?? "", p.impactId ?? p.impactEn ?? "")}</p>` : "") +
    (live ? button(live, "Visit live site", "Buka situs") : "") +
    (repo ? button(repo, "View source code", "Lihat source code") : "") +
    `</article>`
  );
}

export function renderApps(items: Project[]) {
  if (items.length === 0) return "";
  return (
    `<section id="apps"><div class="wrap"><div class="featured-projects">` +
    `<h2 class="featured-projects-title">${bi("Apps & Websites", "Aplikasi & Situs Web")}</h2>` +
    `<div class="featured-grid">${items.map(card).join("")}</div>` +
    `</div></div></section>`
  );
}