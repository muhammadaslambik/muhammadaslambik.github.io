import Link from "next/link";
import { asc, ilike } from "drizzle-orm";
import { db } from "../../../lib/db";
import { projects } from "../../../lib/db/schema";
import { Flash, PageHead, Pill } from "../../../components/admin/ui";
import Icon from "../../../components/admin/Icon";

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; ok?: string; error?: string }>;
}) {
  const { q, ok, error } = await searchParams;
  const term = (q ?? "").trim();
  const rows = await db
    .select()
    .from(projects)
    .where(term ? ilike(projects.title, `%${term}%`) : undefined)
    .orderBy(asc(projects.sortOrder), asc(projects.id));

  return (
    <>
      <PageHead
        title="Proyek"
        sub="Kartu di bagian Aplikasi & Situs Web. Hanya proyek berstatus Tayang yang muncul di situs."
        action={
          <Link className="adm-btn adm-btn-gold" href="/admin/projects/new">
            <Icon name="plus" size={16} /> Proyek Baru
          </Link>
        }
      />
      <Flash ok={ok} error={error} />
      {term ? <p className="adm-sub" style={{ marginBottom: 14 }}>Hasil pencarian: “{term}” ({rows.length})</p> : null}
      <section className="adm-card">
        {rows.length === 0 ? (
          <p className="adm-empty">Tidak ada proyek.</p>
        ) : (
          <ul className="adm-list">
            {rows.map((p) => (
              <li key={p.id}>
                <Link className="adm-row" href={`/admin/projects/${p.id}`}>
                  <span>
                    <span className="adm-row-title">{p.title}</span>
                    <br />
                    <span className="adm-row-sub">
                      {p.slug}
                      {p.category ? ` · ${p.category}` : ""}
                    </span>
                  </span>
                  <span className="adm-row-meta">
                    {p.featured ? <Pill tone="wait">Unggulan</Pill> : null}
                    {p.status === "in-progress" ? <Pill tone="muted">Dalam pengembangan</Pill> : null}
                    <Pill tone={p.published ? "ok" : "muted"}>{p.published ? "Tayang" : "Draf"}</Pill>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
