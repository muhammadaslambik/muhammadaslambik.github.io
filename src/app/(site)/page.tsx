import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// Situs publik sekarang dilayani GitHub Pages. Salinan Worker ini hanya mengalihkan.
export default function Home() {
  redirect("https://muhammadaslambik.github.io");
}
