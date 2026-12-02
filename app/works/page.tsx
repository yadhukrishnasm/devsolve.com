import type { Metadata } from "next";
import { Navbar } from "@/components/structure/navbar";
import Footer from "@/components/sections/footer";
import { Container } from "@/components/ui/container";
import { getPublishedWorks } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore DevSolve projects, publications, programmes, and stories.",
};

export default async function WorksPage() {
  const works = await getPublishedWorks();
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-rule py-20 md:py-28">
          <Container>
            <p className="font-mono text-sm uppercase tracking-widest text-brand">Our work</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">Ideas put to work.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">Projects, publications, programmes, and stories from DevSolve.</p>
          </Container>
        </section>
        <Container className="py-16 md:py-24">
          {works.length ? (
            <div className="space-y-16">
              {works.map((work) => (
                <article id={work.slug} key={work.id} className="grid gap-8 border-b border-rule pb-16 md:grid-cols-2">
                  <div>
                    {work.image_url && (
                      // CMS image hosts are user-configurable, so a native image avoids a broad optimizer allow-list.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={work.image_url} alt={work.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    )}
                    {work.youtube_id && (
                      <div className="mt-4 aspect-video overflow-hidden bg-ink">
                        <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${work.youtube_id}`} title={`${work.title} video`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{work.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-ink-soft">{work.summary}</p>
                    <div className="mt-8 whitespace-pre-line leading-relaxed text-ink-soft">{work.content}</div>
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="text-lg text-ink-muted">Our first stories will appear here soon.</p>}
        </Container>
      </main>
      <Footer />
    </>
  );
}
