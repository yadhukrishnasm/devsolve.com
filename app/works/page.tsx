import { ContentListing } from "@/components/content/content-listing";
export const metadata = { title: "Our Work", alternates: { canonical: "/works" } };
export const revalidate = 60;
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return <ContentListing section="work" category={(await searchParams).category} />;
}
