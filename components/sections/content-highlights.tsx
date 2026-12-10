import type { ReactNode } from "react";
import { getPublishedWorks, type Work } from "@/lib/cms";
import { getHomeContent } from "@/lib/home-content";
import { contentPath } from "@/lib/content-model";
import { MicrophoneIcon, PlayIcon } from "@/components/icons";
import { NoticeMarquee } from "./notice-marquee";
import { ContentCard } from "@/components/content/content-card";
import { SectionShell } from "@/components/ui/section-shell";
import { CtaLink } from "@/components/ui/cta-link";


function HomeCards({ items }: { items: Work[] }) {
  return <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => <ContentCard item={item} compact key={item.id} />)}
  </div>;
}

function HomeSection({ id, title, description, href, action, children }: { id: string; title: string; description: string; href: string; action: string; children: ReactNode }) {
  return <section id={id} className="min-w-0 pb-8">
    <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">{title}</h2>
    <p className="mt-5 max-w-2xl text-xl leading-relaxed text-brand/80">{description}</p>
    {children}
    <CtaLink href={href} variant="underline" className="mt-6">{action} →</CtaLink>
  </section>;
}


export async function PriorityNotices() {
  const items = await getPublishedWorks();
  const { notices } = getHomeContent(items);
  const announcements = notices.filter((item) => item.category === "Announcement");
  if (announcements.length === 0) return null;
  return <NoticeMarquee notices={announcements.map((item) => ({ id: item.id, title: item.title, href: contentPath(item) }))} />;
}


export async function HomeContent() {
  const items = await getPublishedWorks();
  const { works, programmes, podcasts, videos, resources } = getHomeContent(items);

  return <SectionShell id="explore-devsolve" className="bg-surface py-14 md:py-20">
    <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
      <div className="min-w-0 space-y-20 md:space-y-28">
        {works.length > 0 && <HomeSection id="featured-work" title="Featured Projects" description="Selected projects, advisory assignments, and research initiatives." href="/works" action="View all projects"><HomeCards items={works} /></HomeSection>}
        {programmes.length > 0 && <HomeSection id="upcoming-programmes" title="Programmes & Events" description="Current and forthcoming training programmes, courses, and institutional events." href="/programmes" action="View all programmes"><HomeCards items={programmes} /></HomeSection>}
        {(podcasts.length > 0 || videos.length > 0) && <section id="listen-watch" className="min-w-0 pb-10">
          <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">Media & Perspectives</h2>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-neutral-600">Expert discussions and insights on governance, leadership, and development.</p>
          {podcasts.length > 0 && <div className="mt-6"><h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><MicrophoneIcon className="h-5 w-5 text-brand" aria-hidden="true" />Podcast episodes</h3><HomeCards items={podcasts.slice(0, 2)} /><CtaLink href="/resources?category=Podcast" variant="underline" className="mt-5">Browse all episodes →</CtaLink></div>}
          {videos.length > 0 && <div className="mt-8"><h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><PlayIcon className="h-5 w-5 text-brand" aria-hidden="true" />Videos & field stories</h3><HomeCards items={videos.slice(0, 2)} /><CtaLink href="/resources?category=Video" variant="underline" className="mt-5">Browse all videos →</CtaLink></div>}
        </section>}
        {resources.length > 0 && <HomeSection id="knowledge-resources" title="Knowledge & Resources" description="Publications, reports, and references for better development practice." href="/resources" action="Explore all resources"><HomeCards items={resources} /></HomeSection>}
        {!works.length && !programmes.length && !podcasts.length && !videos.length && !resources.length && <section id="content-coming-soon" className="border border-dashed border-rule bg-surface p-6 md:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Explore Our Work</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">Our projects, programmes, and resources will be shared here as they are published. Discover our focus areas and ways to work with us.</p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <CtaLink href="/#contact" variant="secondary">Work With Us</CtaLink>
            <CtaLink href="/what-we-do" variant="underline">Discover what we do →</CtaLink>
          </div>
        </section>}
      </div>
    </div>
  </SectionShell>;
}
