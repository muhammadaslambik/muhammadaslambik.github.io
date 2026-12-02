import ProjectForm from "../ProjectForm";

export default async function NewProject({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto max-w-3xl p-6 text-neutral-100">
      <h1 className="mb-6 text-2xl font-semibold">Proyek baru</h1>
      <ProjectForm error={error} />
    </main>
  );
}