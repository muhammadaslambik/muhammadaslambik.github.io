import ProjectForm from "../ProjectForm";
import { PageHead } from "../../../../components/admin/ui";

export default async function NewProject({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <>
      <PageHead title="Proyek baru" />
      <ProjectForm error={error} />
    </>
  );
}
