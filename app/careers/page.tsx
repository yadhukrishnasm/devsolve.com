import { ContentListing } from "@/components/content/content-listing";
export const metadata = { title: "Careers", alternates: { canonical: "/careers" } };
export const revalidate = 60;
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return <ContentListing section="career" category={(await searchParams).category} />;
}
