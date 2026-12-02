import Script from "next/script";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { before } from "@/legacy/before";
import { after } from "@/legacy/after";
import { renderApps } from "@/lib/apps-html";

// Diperbarui otomatis tiap jam, dan langsung saat Anda menyimpan di admin
export const revalidate = 3600;

export default async function Home() {
  const items = await db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(desc(projects.featured), asc(projects.sortOrder));

  const html = before + renderApps(items) + after;

  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/legacy.js" strategy="afterInteractive" />
    </>
  );
}