import { WorkForm } from "@/components/cms/work-form";
import { requireCmsAdmin } from "@/lib/cms";

export default async function NewWorkPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireCmsAdmin();
  const { error } = await searchParams;
  return <WorkForm error={error} />;
}
