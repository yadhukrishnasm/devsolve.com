import { ContentListing } from "@/components/content/content-listing";
export const metadata = { title: "Programmes", alternates: { canonical: "/programmes" } };
export const revalidate = 60;
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return <ContentListing section="programme" category={(await searchParams).category} />;
}
