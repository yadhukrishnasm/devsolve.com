import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import { HomeContent } from "@/components/sections/content-highlights";
import WhoAreWe from "@/components/sections/who-are-we";
import WorkTogether from "@/components/sections/work-together";
import { Navbar } from "@/components/structure/navbar";
import { StructuredData } from "@/components/structured-data";
import { siteUrl, siteName, siteDescription } from "@/lib/site";

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: siteDescription,
};

export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <StructuredData data={WEBSITE_JSON_LD} />
      <Navbar />
      <main>
        <Hero />
        <WhoAreWe />
        <HomeContent />
        <WorkTogether />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
