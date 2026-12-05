import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ContentDetail } from "@/components/content/content-detail";
import { getPublishedWorks } from "@/lib/cms";
import { contentPath, contentSections, sectionOf } from "@/lib/content-model";

export const revalidate = 60;
type Props = { params: Promise<{ section: string; slug: string }> };

async function findEntry(params: Props["params"]) {
  const { section, slug } = await params;
  const config = contentSections.find((entry) => entry.path === `/${section}`);
  if (!config) notFound();
  const item = (await getPublishedWorks()).find((entry) => entry.slug === slug && sectionOf(entry.kind) === config.kind);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await findEntry(params);
  return { title: item.title, description: item.summary, alternates: { canonical: contentPath(item) } };
}

export default async function Page({ params }: Props) {
  return <ContentDetail item={await findEntry(params)} />;
}
