import { notFound } from "next/navigation";
import { WorkForm } from "@/components/cms/work-form";
import { getWork } from "@/lib/cms";

export default async function EditWorkPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const [{ id }, { error }] = await Promise.all([params, searchParams]);
  const work = await getWork(id);
  if (!work) notFound();
  return <WorkForm work={work} error={error} />;
}
