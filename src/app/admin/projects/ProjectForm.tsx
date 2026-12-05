import Link from "next/link";
import { saveProject } from "../actions";
import type { ProjectRow } from "../../../lib/site-types";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="adm-field">
      <span>{label}</span>
      {children}
      {hint ? <span className="adm-hint">{hint}</span> : null}
    </label>
  );
}

export default function ProjectForm({ project, error }: { project?: ProjectRow; error?: string }) {
  const locked = (project as unknown as { translationLocked?: boolean } | undefined)?.translationLocked ?? false;

  return (
    <form action={saveProject} className="adm-form adm-card">
      {project ? <input type="hidden" name="id" value={project.id} /> : null}
      {error ? <p className="adm-flash adm-flash-bad" role="alert">{error}</p> : null}

      <div className="adm-fields-2">
        <Field label="Judul">
          <input className="adm-input" name="title" required defaultValue={project?.title} />
        </Field>
        <Field label="Slug" hint="Huruf kecil dan tanda hubung, contoh: mab-music">
          <input className="adm-input" name="slug" required defaultValue={project?.slug} />
        </Field>
      </div>

      <p className="adm-hint">
        Isi satu bahasa saja, bahasa lainnya diterjemahkan otomatis saat disimpan. Kosongkan satu kolom untuk menerjemahkan ulang.
        Centang &quot;Kunci terjemahan&quot; di bawah bila Anda ingin menjaga terjemahan manual.
      </p>

      <div className="adm-fields-2">
        <Field label="Tagline (English)">
          <input className="adm-input" name="taglineEn" defaultValue={project?.taglineEn} />
        </Field>
        <Field label="Tagline (Indonesia)">
          <input className="adm-input" name="taglineId" defaultValue={project?.taglineId} />
        </Field>
      </div>

      <div className="adm-fields-2">
        <Field label="Deskripsi (English)">
          <textarea className="adm-textarea" name="descriptionEn" rows={4} defaultValue={project?.descriptionEn ?? ""} />
        </Field>
        <Field label="Deskripsi (Indonesia)">
          <textarea className="adm-textarea" name="descriptionId" rows={4} defaultValue={project?.descriptionId ?? ""} />
        </Field>
      </div>

      <div className="adm-fields-2">
        <Field label="Dampak (English)" hint="Satu kalimat hasil terukur">
          <input className="adm-input" name="impactEn" defaultValue={project?.impactEn ?? ""} />
        </Field>
        <Field label="Dampak (Indonesia)">
          <input className="adm-input" name="impactId" defaultValue={project?.impactId ?? ""} />
        </Field>
      </div>

      <div className="adm-fields-2">
        <Field label="Kategori" hint="Contoh: Web App, Automation, Tool">
          <input className="adm-input" name="category" defaultValue={project?.category ?? ""} />
        </Field>
        <Field label="Tag teknologi" hint="Pisahkan dengan koma. Maksimal 4 tag pertama tampil di kartu.">
          <input className="adm-input" name="tags" defaultValue={(project?.tags ?? []).join(", ")} />
        </Field>
      </div>

      <div className="adm-fields-2">
        <Field label="URL live">
          <input className="adm-input" name="liveUrl" defaultValue={project?.liveUrl ?? ""} placeholder="https://" />
        </Field>
        <Field label="URL source code">
          <input className="adm-input" name="repoUrl" defaultValue={project?.repoUrl ?? ""} placeholder="https://github.com/..." />
        </Field>
      </div>

      <Field label="URL thumbnail" hint="Alamat gambar, atau path seperti /images/proyek.png (file ditaruh di public/images)">
        <input className="adm-input" name="thumbnailUrl" defaultValue={project?.thumbnailUrl ?? ""} />
      </Field>

      <div className="adm-fields-2">
        <Field label="Status">
          <select className="adm-select" name="status" defaultValue={project?.status ?? "live"}>
            <option value="live">Live</option>
            <option value="in-progress">Dalam pengembangan</option>
          </select>
        </Field>
        <Field label="Urutan" hint="Angka kecil tampil lebih dulu (proyek Unggulan selalu paling atas)">
          <input className="adm-input" name="sortOrder" type="number" defaultValue={project?.sortOrder ?? 0} />
        </Field>
      </div>

      <div className="adm-checks">
        <input type="hidden" name="lockPresent" value="1" />
        <label className="adm-check">
          <input type="checkbox" name="published" defaultChecked={project?.published ?? false} /> Tayangkan di situs
        </label>
        <label className="adm-check">
          <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} /> Unggulan
        </label>
        <label className="adm-check">
          <input type="checkbox" name="translationLocked" defaultChecked={locked} /> Kunci terjemahan
        </label>
      </div>

      <div className="adm-actions">
        <button className="adm-btn adm-btn-gold" type="submit">Simpan</button>
        <Link href="/admin/projects" className="adm-btn adm-btn-ghost">Batal</Link>
      </div>
    </form>
  );
}
