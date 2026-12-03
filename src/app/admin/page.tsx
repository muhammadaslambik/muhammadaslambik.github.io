import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { db } from "../../lib/db";
import { menuItems, projects, siteContent } from "../../lib/db/schema";
import { latestPagesRuns, runLabel, eventLabel } from "../../lib/github";
import { Pill } from "../../components/admin/ui";
import Icon from "../../components/admin/Icon";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [all, live, slots, menu, recent, runs] = await Promise.all([
    db.select({ n: count() }).from(projects),
    db.select({ n: count() }).from(projects).where(eq(projects.published, true)),
    db.select({ n: count() }).from(siteContent),
    db.select({ n: count() }).from(menuItems),
    db.select().from(projects).orderBy(desc(projects.id)).limit(5),
    latestPagesRuns(1),
  ]);

  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
  const last = runs?.[0];
  const lastLabel = last ? runLabel(last) : null;

  return (
    <>
      <div className="adm-pagehead">
        <div>
          <h1>Selamat datang, Admin</h1>
          <p className="adm-sub">{today}</p>
        </div>
        <div className="adm-pagehead-action">
          <Link className="adm-btn adm-btn-gold" href="/admin/projects/new">
            <Icon name="plus" size={16} /> Proyek Baru
          </Link>
        </div>
      </div>

      <div className="adm-grid adm-grid-stats">
        <div className="adm-stat">
          <span className="adm-stat-icon"><Icon name="briefcase" /></span>
          <strong>{all[0]?.n ?? 0}</strong>
          <span>Proyek</span>
          <small>{live[0]?.n ?? 0} tayang di situs</small>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-icon"><Icon name="type" /></span>
          <strong>{slots[0]?.n ?? 0}</strong>
          <span>Teks &amp; tautan</span>
          <small>bisa diedit di Halaman</small>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-icon"><Icon name="menu" /></span>
          <strong>{menu[0]?.n ?? 0}</strong>
          <span>Item menu</span>
          <small>navigasi header</small>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-icon"><Icon name="upload" /></span>
          <strong style={{ fontSize: 22 }}>{lastLabel ? lastLabel.text : "—"}</strong>
          <span>Penerbitan terakhir</span>
          <small>{last ? eventLabel(last.event) : "Status belum tersedia"}</small>
        </div>
      </div>

      <div className="adm-grid adm-grid-2">
        <section className="adm-card">
          <div className="adm-card-head">
            <h2>Proyek terbaru</h2>
            <Link href="/admin/projects">Lihat semua →</Link>
          </div>
          {recent.length === 0 ? (
            <p className="adm-empty">Belum ada proyek.</p>
          ) : (
            <ul className="adm-list">
              {recent.map((p) => (
                <li key={p.id}>
                  <Link className="adm-row" href={`/admin/projects/${p.id}`}>
                    <span>
                      <span className="adm-row-title">{p.title}</span>
                      <br />
                      <span className="adm-row-sub">{p.slug}</span>
                    </span>
                    <Pill tone={p.published ? "ok" : "muted"}>{p.published ? "Tayang" : "Draf"}</Pill>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="adm-card">
          <h2>Aksi cepat</h2>
          <div className="adm-quick">
            <Link href="/admin/projects/new"><Icon name="plus" /> Tambah proyek</Link>
            <Link href="/admin/halaman"><Icon name="pages" /> Edit teks halaman</Link>
            <Link href="/admin/menu"><Icon name="menu" /> Atur menu navigasi</Link>
            <Link href="/admin/penerbitan"><Icon name="upload" /> Terbitkan ulang situs</Link>
          </div>
        </section>
      </div>
    </>
  );
}
