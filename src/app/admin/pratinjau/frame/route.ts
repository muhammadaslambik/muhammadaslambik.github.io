import { loadSiteData } from "../../../../lib/content";
import { renderPage } from "../../../../lib/render-page";
import { pages } from "../../../../generated/site-template";

export const dynamic = "force-dynamic";

// Isi iframe editor: halaman dirender dengan data terbaru + penanda penyunting.
// Dilindungi middleware (/admin/*).
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("page") ?? "index";
  const page = pages[id];
  if (!page) return new Response("Halaman tidak ditemukan. Jalankan: npm run extract", { status: 404 });

  const dir = page.out.includes("/") ? `/${page.out.split("/").slice(0, -1).join("/")}/` : undefined;
  const html = renderPage(page, await loadSiteData(), {
    edit: true,
    base: page.rootAssets ? undefined : dir,
  });
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, nofollow",
      "cache-control": "no-store",
    },
  });
}
