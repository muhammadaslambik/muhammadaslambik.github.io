import { loadSiteData } from "../../../lib/content";
import { renderPage } from "../../../lib/render-page";
import { pages } from "../../../generated/site-template";

export const dynamic = "force-dynamic";

// Pratinjau halaman beranda dengan data terbaru dari database (dilindungi middleware /admin).
export async function GET() {
  const page = pages.index;
  if (!page) return new Response("Template belum dibuat. Jalankan: npm run extract", { status: 500 });
  const html = renderPage(page, await loadSiteData());
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, nofollow",
      "cache-control": "no-store",
    },
  });
}
