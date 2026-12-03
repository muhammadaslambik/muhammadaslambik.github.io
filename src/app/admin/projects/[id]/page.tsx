import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { projects } from "../../../../lib/db/schema";
import { deleteProject } from "../../actions";
import ProjectForm from "../ProjectForm";
import { PageHead } from "../../../../components/admin/ui";

export const dynamic = "force-dynamic";

export default async function EditProject({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const n = Number(id);
  if (!Number.isInteger(n)) notFound();

  const [project] = await db.select().from(projects).where(eq(projects.id, n)).limit(1);
  if (!project) notFound();

  return (
    <>
      <PageHead title={project.title} sub={`Slug: ${project.slug}`} />
      <ProjectForm project={project} error={error} />

      <form action={deleteProject} className="adm-card adm-form" style={{ marginTop: 20 }}>
        <input type="hidden" name="id" value={project.id} />
        <h2>Hapus proyek</h2>
        <label className="adm-check">
          <input type="checkbox" required /> Saya yakin ingin menghapus proyek ini
        </label>
        <div>
          <button className="adm-btn adm-btn-danger" type="submit">Hapus proyek</button>
        </div>
      </form>
    </>
  );
}
