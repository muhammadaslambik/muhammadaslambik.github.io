import Link from "next/link";
import { notFound } from "next/navigation";
import { inArray } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { siteContent } from "../../../../../lib/db/schema";
import { pages } from "../../../../../generated/site-template";
import { saveSection } from "../../../actions-site";
import { Flash, PageHead } from "../../../../../components/admin/ui";

export const dynamic = "force-dynamic";

function rowsFor(value: string | null) {
  const len = (value ?? "").length;
  return Math.min(6, Math.max(2, Math.ceil(len / 70)));
}

export default async function SectionEditor({
  params,
  searchParams,
}: {
  params: Promise<{ page: string; section: string }>;
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { page: pageId, section: sectionId } = await params;
  const { ok, error } = await searchParams;
  const page = pages[pageId];
  const section = page?.sections.find((s) => s.id === sectionId);
  if (!page || !section) notFound();

  const slots = Object.entries(page.slots)
    .filter(([, s]) => s.section === sectionId)
    .sort((a, b) => a[1].ord - b[1].ord);
  let rows: Array<typeof siteContent.$inferSelect> = [];
  if (slots.length) {
    rows = await db.select().from(siteContent).where(inArray(siteContent.key, slots.map(([k]) => k)));
  }
  const byKey = new Map(rows.map((r) => [r.key, r] as const));

  return (
    <>
      <PageHead
        title={section.label}
        sub={`${page.label} · ${slots.length} isian`}
        action={
          <>
            <Link className="adm-btn adm-btn-ghost" href="/admin/halaman">← Semua bagian</Link>
            <a className="adm-btn adm-btn-ghost" href="/admin/pratinjau" target="_blank" rel="noopener noreferrer">Pratinjau</a>
          </>
        }
      />
      <Flash ok={ok} error={error} />
      {sectionId === "header" ? (
        <p className="adm-flash adm-flash-ok" style={{ background: "transparent", color: "var(--adm-muted)" }}>
          Item menu (Home, Services, dst.) diatur di <Link href="/admin/menu" style={{ color: "var(--adm-gold)" }}>Menu & Navigasi</Link>.
        </p>
      ) : null}

      <form action={saveSection} className="adm-form">
        <input type="hidden" name="page" value={pageId} />
        <input type="hidden" name="section" value={sectionId} />

        <section className="adm-card">
          {slots.map(([key, slot]) => {
            const cur = byKey.get(key);
            const en = cur ? cur.valueEn : slot.en;
            const id = cur ? cur.valueId : slot.id;
            if (slot.kind === "a") {
              return (
                <div key={key} className="adm-slot">
                  <div className="adm-slot-label">
                    {slot.hint || "Tautan"} <code>{key}</code>
                  </div>
                  <input className="adm-input" name={`v__${key}`} defaultValue={en ?? ""} />
                </div>
              );
            }
            return (
              <div key={key} className="adm-slot">
                <div className="adm-slot-label">
                  Teks <code>{key}</code>
                </div>
                <div className="adm-fields-2">
                  <label className="adm-field">
                    <span className="adm-lang">ENGLISH</span>
                    <textarea className="adm-textarea" name={`en__${key}`} rows={rowsFor(en)} defaultValue={en ?? ""} />
                  </label>
                  <label className="adm-field">
                    <span className="adm-lang">INDONESIA</span>
                    <textarea className="adm-textarea" name={`id__${key}`} rows={rowsFor(id)} defaultValue={id ?? ""} />
                  </label>
                </div>
              </div>
            );
          })}
          {slots.length === 0 ? <p className="adm-empty">Bagian ini tidak punya isian.</p> : null}
        </section>

        <div className="adm-savebar">
          <button className="adm-btn adm-btn-gold" type="submit">Simpan perubahan</button>
          <span className="adm-hint">Boleh memakai HTML sederhana seperti &lt;br&gt; dan &lt;b&gt;. Tag &lt;script&gt; ditolak.</span>
        </div>
      </form>
    </>
  );
}
