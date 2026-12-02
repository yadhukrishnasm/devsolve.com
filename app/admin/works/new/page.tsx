import { WorkForm } from "@/components/cms/work-form";
import { requireCmsAdmin, type ContentKind } from "@/lib/cms";

export default async function NewWorkPage({ searchParams }: { searchParams: Promise<{ error?: string; type?: string }> }) {
  await requireCmsAdmin();
  const { error, type } = await searchParams;
  const kind: ContentKind = type === "link" || type === "image" ? type : "work";
  return <WorkForm error={error} kind={kind} />;
}
