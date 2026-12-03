import Link from "next/link";
import { pages } from "../../../generated/site-template";
import { PageHead } from "../../../components/admin/ui";

export default function HalamanIndex() {
  const list = Object.values(pages);
  return (
    <>
      <PageHead
        title="Halaman & Teks"
        sub="Edit semua teks dan tautan di halaman publik, per bagian. Menu navigasi diatur di Menu & Navigasi."
        action={
          <>
            <Link className="adm-btn adm-btn-ghost" href="/admin/menu">Menu & Navigasi</Link>
            <a className="adm-btn adm-btn-ghost" href="/admin/pratinjau" target="_blank" rel="noopener noreferrer">Pratinjau</a>
          </>
        }
      />
      {list.length === 0 ? (
        <p className="adm-card adm-empty">Belum ada template. Jalankan <span className="adm-code">npm run extract</span> lalu <span className="adm-code">npm run db:seed-content</span>.</p>
      ) : null}
      <div className="adm-grid">
        {list.map((page) => (
          <section key={page.id} className="adm-card">
            <h2>{page.label}</h2>
            <div className="adm-grid adm-grid-cards">
              {page.sections.map((s) => {
                const slots = Object.values(page.slots).filter((x) => x.section === s.id);
                const texts = slots.filter((x) => x.kind === "t").length;
                const links = slots.length - texts;
                return (
                  <Link key={s.id} href={`/admin/halaman/${page.id}/${s.id}`} className="adm-stat">
                    <strong style={{ fontSize: 20 }}>{s.label}</strong>
                    <small>
                      {texts} teks · {links} tautan/gambar
                    </small>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
