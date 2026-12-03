import { db } from "../../../lib/db";
import { settings } from "../../../lib/db/schema";
import { saveSettings } from "../actions-site";
import { SEO_DEFAULTS, setting } from "../../../lib/seo";
import { APPS_DEFAULTS } from "../../../lib/apps-html";
import { Flash, PageHead } from "../../../components/admin/ui";
import type { SettingsMap } from "../../../lib/site-types";

export const dynamic = "force-dynamic";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="adm-field">
      <span>{label}</span>
      {children}
      {hint ? <span className="adm-hint">{hint}</span> : null}
    </label>
  );
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { ok, error } = await searchParams;
  const rows = await db.select().from(settings);
  const map: SettingsMap = {};
  for (const r of rows) map[r.key] = { en: r.valueEn, id: r.valueId };
  const s = (k: string) => setting(map, k);
  const pair = (k: keyof typeof APPS_DEFAULTS) => ({
    en: map[k]?.en || APPS_DEFAULTS[k].en,
    id: map[k]?.id || APPS_DEFAULTS[k].id,
  });
  const title = pair("apps.title");
  const visit = pair("apps.visit");
  const source = pair("apps.source");

  return (
    <>
      <PageHead title="Pengaturan Situs" sub="Identitas, SEO, dan label bagian Aplikasi & Situs Web." />
      <Flash ok={ok} error={error} />
      <form action={saveSettings} className="adm-form">
        <section className="adm-card adm-form">
          <h2>Identitas & SEO</h2>
          <div className="adm-fields-2">
            <Field label="Judul situs (tab browser & hasil pencarian)">
              <input className="adm-input" name="seo.title" defaultValue={s("seo.title")} />
            </Field>
            <Field label="Nama situs">
              <input className="adm-input" name="seo.siteName" defaultValue={s("seo.siteName")} />
            </Field>
          </div>
          <Field label="Deskripsi" hint="Ringkasan di hasil pencarian dan saat tautan dibagikan. Sekitar 150 karakter.">
            <textarea className="adm-textarea" name="seo.description" rows={3} defaultValue={s("seo.description")} />
          </Field>
          <div className="adm-fields-2">
            <Field label="Jabatan (data terstruktur)">
              <input className="adm-input" name="seo.jobTitle" defaultValue={s("seo.jobTitle")} />
            </Field>
            <Field label="Alamat situs" hint="Harus sama dengan domain yang tayang, contoh https://muhammadaslambik.github.io/">
              <input className="adm-input" name="seo.url" defaultValue={s("seo.url")} />
            </Field>
          </div>
          <Field label="Gambar pratinjau (opsional)" hint="URL gambar 1200×630 untuk WhatsApp/LinkedIn. Taruh file di public/images lalu isi alamat lengkapnya.">
            <input className="adm-input" name="seo.image" defaultValue={s("seo.image")} placeholder={SEO_DEFAULTS["seo.image"] || "https://…"} />
          </Field>
          <div className="adm-fields-2">
            <Field label="Nama alternatif" hint="Satu per baris">
              <textarea className="adm-textarea" name="seo.altNames" rows={3} defaultValue={s("seo.altNames")} />
            </Field>
            <Field label="Profil sosial" hint="Satu tautan per baris (GitHub, LinkedIn, dst.)">
              <textarea className="adm-textarea" name="seo.sameAs" rows={3} defaultValue={s("seo.sameAs")} />
            </Field>
          </div>
          <Field label="Tag tambahan di <head>" hint='Hanya <meta> dan <link>. Contoh: <meta name="google-site-verification" content="…"> untuk verifikasi Search Console.'>
            <textarea className="adm-textarea" name="head.extra" rows={3} defaultValue={s("head.extra")} />
          </Field>
        </section>

        <section className="adm-card adm-form">
          <h2>Bagian “Aplikasi & Situs Web”</h2>
          <div className="adm-fields-2">
            <Field label="Judul bagian (EN)">
              <input className="adm-input" name="apps.title__en" defaultValue={title.en} />
            </Field>
            <Field label="Judul bagian (ID)">
              <input className="adm-input" name="apps.title__id" defaultValue={title.id} />
            </Field>
            <Field label="Tombol situs (EN)">
              <input className="adm-input" name="apps.visit__en" defaultValue={visit.en} />
            </Field>
            <Field label="Tombol situs (ID)">
              <input className="adm-input" name="apps.visit__id" defaultValue={visit.id} />
            </Field>
            <Field label="Tombol source code (EN)">
              <input className="adm-input" name="apps.source__en" defaultValue={source.en} />
            </Field>
            <Field label="Tombol source code (ID)">
              <input className="adm-input" name="apps.source__id" defaultValue={source.id} />
            </Field>
          </div>
        </section>

        <div className="adm-savebar">
          <button className="adm-btn adm-btn-gold" type="submit">Simpan pengaturan</button>
        </div>
      </form>
    </>
  );
}
