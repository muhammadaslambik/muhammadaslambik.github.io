import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { deleteProject } from "@/app/admin/actions";
import ProjectForm from "../ProjectForm";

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
    <main className="mx-auto max-w-3xl p-6 text-neutral-100">
      <h1 className="mb-6 text-2xl font-semibold">Edit: {project.title}</h1>
      <ProjectForm project={project} error={error} />

      <form action={deleteProject} className="mt-10 border-t border-neutral-800 pt-6">
        <input type="hidden" name="id" value={project.id} />
        <label className="mb-3 flex items-center gap-2 text-sm text-neutral-300">
          <input type="checkbox" required /> Saya yakin ingin menghapus proyek ini
        </label>
        <button className="rounded-md border border-red-900 px-4 py-2 text-red-400">Hapus proyek</button>
      </form>
    </main>
  );
}