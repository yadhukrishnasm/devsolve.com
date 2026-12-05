import { ContentListing } from "@/components/content/content-listing";
export const metadata = { title: "Resources", alternates: { canonical: "/resources" } };
export const revalidate = 60;
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return <ContentListing section="resource" category={(await searchParams).category} />;
}
