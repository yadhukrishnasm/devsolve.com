import type { Metadata } from "next";
import Footer from "@/components/sections/footer";
import { Navbar } from "@/components/structure/navbar";
import { ArrowUpRightIcon, FileTextIcon, ImageIcon } from "@/components/icons";
import { BackLink } from "@/components/ui/back-link";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { IndexList } from "@/components/ui/index-list";
import { IndexRow } from "@/components/ui/index-row";
import { getPublishedWorks } from "@/lib/cms";
import { siteUrl } from "@/lib/site";

const TITLE = "Work & Resources";
const DESCRIPTION =
  "Explore DevSolve projects, publications, useful links, videos, and images.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/works` },
  openGraph: {
    title: `${TITLE} | DevSolve`,
    description: DESCRIPTION,
    url: `${siteUrl}/works`,
    type: "website",
  },
};

export default async function WorksPage() {
  const items = await getPublishedWorks();
  const works = items.filter((item) => item.kind === "work");
  const links = items.filter((item) => item.kind === "link");
  const images = items.filter((item) => item.kind === "image");

  return (
    <>
      <Navbar />
      <main className="pb-24">
        <Container>
          <div className="pt-10 md:pt-14">
            <BackLink />
          </div>

          <h1 className="mt-8 max-w-2xl text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Work & Resources
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Explore DevSolve&apos;s projects, publications, useful links,
            videos, and visual stories in one place.
          </p>

          <IndexList className="mt-10 max-w-3xl">
            <IndexRow
              number="01"
              icon={FileTextIcon}
              title="Our Work"
              description={`${works.length} published ${works.length === 1 ? "project, programme, or story" : "projects, programmes, and stories"}.`}
              href="#works"
            />
            <IndexRow
              number="02"
              icon={ArrowUpRightIcon}
              title="Links & Resources"
              description={`${links.length} useful ${links.length === 1 ? "link" : "links"}, reports, and external resources.`}
              href="#links"
            />
            <IndexRow
              number="03"
              icon={ImageIcon}
              title="Image Gallery"
              description={`${images.length} published ${images.length === 1 ? "image" : "images"} from our work and events.`}
              href="#images"
            />
          </IndexList>

          <section id="works" className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Our Work
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Projects, programmes, publications, and stories shaped by
              research, practice, and partnership.
            </p>

            {works.length ? (
              <div className="mt-6 divide-y divide-rule border-t border-rule">
                {works.map((work, index) => (
                  <article
                    id={work.slug}
                    key={work.id}
                    className="grid gap-6 py-8 md:grid-cols-[1fr_17rem]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="w-8 shrink-0 pt-0.5 text-lg font-bold text-brand">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <FileTextIcon className="mt-1 h-6 w-6 shrink-0 text-brand" />
                      <div className="min-w-0">
                        <h3 className="text-xl leading-snug font-semibold text-ink">
                          {work.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-ink-soft">
                          {work.summary}
                        </p>
                        {work.content && (
                          <div className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-soft">
                            {work.content}
                          </div>
                        )}
                        {work.external_url && (
                          <CtaLink
                            href={work.external_url}
                            variant="underline"
                            className="mt-5"
                            icon={<ArrowUpRightIcon className="h-4 w-4" />}
                          >
                            Visit project
                          </CtaLink>
                        )}
                      </div>
                    </div>

                    {(work.image_url || work.youtube_id) && (
                      <div className="space-y-3">
                        {work.image_url && (
                          <div className="overflow-hidden border border-dashed border-rule bg-box-2">
                            {/* CMS image hosts are user-configurable, so a native image avoids a broad optimizer allow-list. */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={work.image_url}
                              alt={work.title}
                              className="aspect-[4/3] w-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        )}
                        {work.youtube_id && (
                          <div className="aspect-video overflow-hidden border border-dashed border-rule bg-ink">
                            <iframe
                              className="h-full w-full"
                              src={`https://www.youtube-nocookie.com/embed/${work.youtube_id}`}
                              title={`${work.title} video`}
                              loading="lazy"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-4 border border-dashed border-rule p-6">
                <FileTextIcon className="h-7 w-7 shrink-0 text-brand" />
                <p className="text-base text-ink-muted">
                  Our first published work will appear here soon.
                </p>
              </div>
            )}
          </section>

          <section id="links" className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Links & Resources
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Selected reports, downloads, websites, and references connected
              to our areas of work.
            </p>

            {links.length ? (
              <IndexList className="mt-6">
                {links.map((link, index) => (
                  <IndexRow
                    key={link.id}
                    number={String(index + 1).padStart(2, "0")}
                    icon={ArrowUpRightIcon}
                    title={link.title}
                    description={link.summary}
                    meta={link.content || undefined}
                    href={link.external_url ?? undefined}
                  />
                ))}
              </IndexList>
            ) : (
              <div className="mt-6 flex items-center gap-4 border border-dashed border-rule p-6">
                <ArrowUpRightIcon className="h-7 w-7 shrink-0 text-brand" />
                <p className="text-base text-ink-muted">
                  Selected links and resources will appear here soon.
                </p>
              </div>
            )}
          </section>

          <section id="images" className="mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Image Gallery
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Photographs and visual stories from DevSolve&apos;s programmes,
              partnerships, and field work.
            </p>

            {images.length ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {images.map((image, index) => (
                  <figure
                    key={image.id}
                    id={image.slug}
                    className="border border-dashed border-rule"
                  >
                    {image.image_url && (
                      // CMS image hosts are user-configurable, so a native image avoids a broad optimizer allow-list.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image.image_url}
                        alt={image.title}
                        className="aspect-[4/3] w-full object-cover"
                        loading="lazy"
                      />
                    )}
                    <figcaption className="border-t border-dashed border-rule p-5">
                      <div className="flex items-start gap-3">
                        <span className="shrink-0 font-bold text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-ink">
                            {image.title}
                          </h3>
                          <p className="mt-1.5 text-base leading-relaxed text-ink-soft">
                            {image.summary}
                          </p>
                          {image.external_url && (
                            <CtaLink
                              href={image.external_url}
                              variant="underline"
                              className="mt-4"
                              icon={<ArrowUpRightIcon className="h-4 w-4" />}
                            >
                              Open related link
                            </CtaLink>
                          )}
                        </div>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-4 border border-dashed border-rule p-6">
                <ImageIcon className="h-7 w-7 shrink-0 text-brand" />
                <p className="text-base text-ink-muted">
                  Images from our work will appear here soon.
                </p>
              </div>
            )}
          </section>

          <div className="mt-16">
            <CtaLink href="/#contact" variant="primary">
              Work With Us
            </CtaLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
