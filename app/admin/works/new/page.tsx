import { WorkForm } from "@/components/cms/work-form";
import { requireCmsAdmin, type ContentKind } from "@/lib/cms";
import { sectionOf } from "@/lib/content-model";

export default async function NewWorkPage({ searchParams }: { searchParams: Promise<{ error?: string; type?: string }> }) {
  await requireCmsAdmin();
  const { error, type } = await searchParams;
  const kind: ContentKind = sectionOf(type ?? "work");
  return <WorkForm error={error} kind={kind} />;
}
