import { asc, eq } from "drizzle-orm";
import { db } from "../../../lib/db";
import { menuItems } from "../../../lib/db/schema";
import { saveMenu } from "../actions-site";
import { Flash, PageHead } from "../../../components/admin/ui";

export const dynamic = "force-dynamic";

const BLANK_ROWS = 3;

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { ok, error } = await searchParams;
  const rows = await db
    .select()
    .from(menuItems)
    .where(eq(menuItems.menu, "header"))
    .orderBy(asc(menuItems.sortOrder), asc(menuItems.id));
  const total = rows.length + BLANK_ROWS;
  const nextOrder = rows.reduce((m, r) => Math.max(m, r.sortOrder), -1) + 1;

  return (
    <>
      <PageHead
        title="Menu & Navigasi"
        sub="Tautan di header situs. Tambah, ubah, sembunyikan, atau hapus. Urutan mengikuti angka (kecil lebih dulu)."
      />
      <Flash ok={ok} error={error} />
      <form action={saveMenu} className="adm-card adm-form">
        <input type="hidden" name="menu" value="header" />
        <input type="hidden" name="n" value={total} />

        <div className="adm-menu-head">
          <span>Urutan</span>
          <span>Label (EN)</span>
          <span>Label (ID)</span>
          <span>Tautan</span>
          <span>Opsi</span>
        </div>

        <div>
          {rows.map((r, i) => (
            <div key={r.id} className="adm-menu-row">
              <input type="hidden" name={`m${i}_id`} value={r.id} />
              <input className="adm-input" type="number" name={`m${i}_order`} defaultValue={r.sortOrder} aria-label="Urutan" />
              <input className="adm-input" name={`m${i}_labelEn`} defaultValue={r.labelEn} aria-label="Label English" />
              <input className="adm-input" name={`m${i}_labelId`} defaultValue={r.labelId} aria-label="Label Indonesia" />
              <input className="adm-input" name={`m${i}_href`} defaultValue={r.href} aria-label="Tautan" />
              <div className="adm-menu-flags">
                <label className="adm-check"><input type="checkbox" name={`m${i}_visible`} defaultChecked={r.visible} /> Tampil</label>
                <label className="adm-check"><input type="checkbox" name={`m${i}_newTab`} defaultChecked={r.newTab} /> Tab baru</label>
                <label className="adm-check"><input type="checkbox" name={`m${i}_del`} /> Hapus</label>
              </div>
            </div>
          ))}
          {Array.from({ length: BLANK_ROWS }).map((_, j) => {
            const i = rows.length + j;
            return (
              <div key={`new${j}`} className="adm-menu-row">
                <input className="adm-input" type="number" name={`m${i}_order`} defaultValue={nextOrder + j} aria-label="Urutan" />
                <input className="adm-input" name={`m${i}_labelEn`} placeholder="Item baru (EN)" aria-label="Label English" />
                <input className="adm-input" name={`m${i}_labelId`} placeholder="Item baru (ID)" aria-label="Label Indonesia" />
                <input className="adm-input" name={`m${i}_href`} placeholder="#contact atau https://…" aria-label="Tautan" />
                <div className="adm-menu-flags">
                  <label className="adm-check"><input type="checkbox" name={`m${i}_visible`} defaultChecked /> Tampil</label>
                  <label className="adm-check"><input type="checkbox" name={`m${i}_newTab`} /> Tab baru</label>
                </div>
              </div>
            );
          })}
        </div>

        {rows.length === 0 ? (
          <p className="adm-hint">Belum ada item. Jalankan <span className="adm-code">npm run db:seed-content</span> untuk mengisi menu awal, atau tambah manual di baris kosong.</p>
        ) : null}

        <div className="adm-savebar">
          <button className="adm-btn adm-btn-gold" type="submit">Simpan menu</button>
          <span className="adm-hint">Tautan ke bagian halaman diawali #, contoh #project. Baris kosong diabaikan.</span>
        </div>
      </form>
    </>
  );
}
