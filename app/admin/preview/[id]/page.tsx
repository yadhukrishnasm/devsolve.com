import { notFound } from "next/navigation";
import { getWork } from "@/lib/cms";
import { ContentDetail } from "@/components/content/content-detail";

export const metadata = { title: "Content preview", robots: { index: false, follow: false } };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const item = await getWork((await params).id);
  if (!item) notFound();
  return <ContentDetail item={item} preview />;
}
