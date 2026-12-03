import type { SettingsMap } from "./site-types";

export const SEO_DEFAULTS: Record<string, string> = {
  "seo.title": "Muhammad Aslambik",
  "seo.description":
    "AI Automation Engineer and full-stack developer building n8n workflows, AI-powered automation, and web applications. Open to remote opportunities.",
  "seo.siteName": "Muhammad Aslambik",
  "seo.jobTitle": "AI Automation Engineer",
  "seo.url": "https://muhammadaslambik.github.io/",
  "seo.image": "",
  "seo.altNames": "muhammadaslambik\nMuhammad Aslambik Portfolio",
  "seo.sameAs":
    "https://github.com/muhammadaslambik\nhttps://www.linkedin.com/in/muhammadaslambik/\nhttps://www.instagram.com/muhammad_aslambik",
  "head.extra": "",
};

export function setting(settings: SettingsMap, key: string): string {
  const v = settings[key]?.en;
  if (v !== undefined && v !== null) return v;
  return SEO_DEFAULTS[key] ?? "";
}

export function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function lines(s: string): string[] {
  return s
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

const FAVICON =
  "data:image/svg+xml," +
  "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E" +
  "%3Crect width='64' height='64' rx='16' fill='%235EEAD4'/%3E" +
  "%3Ctext x='32' y='43' font-size='28' font-weight='700' text-anchor='middle' fill='%230b0f12' font-family='Arial,sans-serif'%3EMA%3C/text%3E" +
  "%3C/svg%3E";

export function buildSeo(settings: SettingsMap): string {
  const s = (k: string) => setting(settings, k);
  const title = escHtml(s("seo.title"));
  const description = escHtml(s("seo.description"));
  const siteName = escHtml(s("seo.siteName"));
  let url = s("seo.url").trim();
  if (url && !url.endsWith("/")) url += "/";
  const image = s("seo.image").trim();

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: s("seo.siteName"),
        alternateName: lines(s("seo.altNames")),
      },
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name: s("seo.siteName"),
        url,
        jobTitle: s("seo.jobTitle"),
        sameAs: lines(s("seo.sameAs")),
      },
    ],
  };
  const ldJson = JSON.stringify(ld).replace(/</g, "\\u003c");

  const out = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${escHtml(url)}">`,
    `<link rel="icon" href="${FAVICON}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${siteName}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${escHtml(url)}">`,
  ];
  if (image) {
    out.push(`<meta property="og:image" content="${escHtml(image)}">`);
    out.push(`<meta name="twitter:card" content="summary_large_image">`);
    out.push(`<meta name="twitter:image" content="${escHtml(image)}">`);
  } else {
    out.push(`<meta name="twitter:card" content="summary">`);
  }
  out.push(`<script type="application/ld+json">`, ldJson, `</script>`);
  const extra = s("head.extra").trim();
  if (extra) out.push(extra);
  return out.join("\n");
}
