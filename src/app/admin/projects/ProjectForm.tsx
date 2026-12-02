import Link from "next/link";
import { saveProject } from "@/app/admin/actions";
import type { projects } from "@/lib/db/schema";

type Project = typeof projects.$inferSelect;

const input =
  "w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2 text-neutral-100";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-neutral-300">{label}</span>
      {children}
      {hint && <span className="block text-xs text-neutral-500">{hint}</span>}
    </label>
  );
}

export default function ProjectForm({ project, error }: { project?: Project; error?: string }) {
  return (
    <form action={saveProject} className="space-y-5">
      {project && <input type="hidden" name="id" value={project.id} />}
      {error && (
        <p className="rounded-md border border-red-900 bg-red-950 p-3 text-sm text-red-300">{error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Judul">
          <input name="title" required defaultValue={project?.title} className={input} />
        </Field>
        <Field label="Slug" hint="Huruf kecil dan tanda hubung, contoh: mab-music">
          <input name="slug" required defaultValue={project?.slug} className={input} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tagline (English)">
          <input name="taglineEn" required defaultValue={project?.taglineEn} className={input} />
        </Field>
        <Field label="Tagline (Indonesia)">
          <input name="taglineId" required defaultValue={project?.taglineId} className={input} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Deskripsi (English)">
          <textarea name="descriptionEn" rows={4} defaultValue={project?.descriptionEn ?? ""} className={input} />
        </Field>
        <Field label="Deskripsi (Indonesia)">
          <textarea name="descriptionId" rows={4} defaultValue={project?.descriptionId ?? ""} className={input} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Dampak (English)" hint="Satu kalimat hasil terukur">
          <input name="impactEn" defaultValue={project?.impactEn ?? ""} className={input} />
        </Field>
        <Field label="Dampak (Indonesia)">
          <input name="impactId" defaultValue={project?.impactId ?? ""} className={input} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Kategori" hint="Contoh: Web App, Automation, Tool">
          <input name="category" defaultValue={project?.category ?? ""} className={input} />
        </Field>
        <Field label="Tag teknologi" hint="Pisahkan dengan koma">
          <input name="tags" defaultValue={(project?.tags ?? []).join(", ")} className={input} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="URL live">
          <input name="liveUrl" defaultValue={project?.liveUrl ?? ""} placeholder="https://" className={input} />
        </Field>
        <Field label="URL source code">
          <input name="repoUrl" defaultValue={project?.repoUrl ?? ""} placeholder="https://github.com/..." className={input} />
        </Field>
      </div>

      <Field label="URL thumbnail" hint="Alamat gambar, atau path seperti /images/proyek.png">
        <input name="thumbnailUrl" defaultValue={project?.thumbnailUrl ?? ""} className={input} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Status">
          <select name="status" defaultValue={project?.status ?? "live"} className={input}>
            <option value="live">Live</option>
            <option value="in-progress">Dalam pengembangan</option>
          </select>
        </Field>
        <Field label="Urutan" hint="Angka kecil tampil lebih dulu">
          <input name="sortOrder" type="number" defaultValue={project?.sortOrder ?? 0} className={input} />
        </Field>
      </div>

      <div className="flex gap-6 text-sm text-neutral-200">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="published" defaultChecked={project?.published ?? false} /> Terbitkan
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} /> Unggulan
        </label>
      </div>

      <div className="flex gap-3">
        <button className="rounded-md bg-teal-400 px-4 py-2 font-medium text-neutral-950">Simpan</button>
        <Link href="/admin" className="rounded-md border border-neutral-700 px-4 py-2 text-neutral-200">
          Batal
        </Link>
      </div>
    </form>
  );
}