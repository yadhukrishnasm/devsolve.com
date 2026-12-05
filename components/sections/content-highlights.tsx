import Link from "next/link";
import type { ReactNode } from "react";
import { getPublishedWorks, type Work } from "@/lib/cms";
import { getHomeContent } from "@/lib/home-content";
import { contentPath, isClosed } from "@/lib/content-model";
import { ArrowUpRightIcon, MicrophoneIcon, PlayIcon } from "@/components/icons";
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

function Notifications({ notices }: { notices: Work[] }) {
  return <aside id="notice-board" aria-label="Important updates" tabIndex={0} className="border-y-2 border-brand bg-surface focus-visible:outline-2 focus-visible:outline-brand">
    <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 py-6 md:px-10 lg:grid-cols-[15rem_1fr] lg:gap-8 lg:py-8">
    <header>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">Current updates</h2>
    </header>
    <div className="min-w-0">
    <ul aria-label="Current notices" className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {notices.map((item) => <li key={item.id} className="min-w-0 border border-brand bg-surface">
        <Link href={contentPath(item)} className="group block h-full p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand">
          <h3 className="line-clamp-3 text-xl font-semibold leading-snug text-ink group-hover:underline">{item.title}</h3>
          {item.start_date && <p className="mt-2 text-xs text-ink-muted">Starts {item.start_date}</p>}
          {item.deadline && !isClosed(item) && <p className="mt-1 text-xs font-medium text-brand">Apply by {item.deadline}</p>}
          <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand">View details <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" /></span>
        </Link>
      </li>)}
    </ul>
    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-3">
      <CtaLink href="/resources?category=Announcement" variant="underline" className="text-sm">All announcements →</CtaLink>
      <CtaLink href="/programmes" variant="underline" className="text-sm">All programmes →</CtaLink>
    </div>
    </div>
    </div>
  </aside>;
}

export async function PriorityNotices() {
  const items = await getPublishedWorks();
  const { notices } = getHomeContent(items);
  const announcements = notices.filter((item) => item.category === "Announcement");
  if (announcements.length === 0) return null;
  return <Notifications notices={announcements} />;
}


export async function HomeContent() {
  const items = await getPublishedWorks();
  const { works, programmes, podcasts, videos, resources } = getHomeContent(items);

  return <SectionShell id="explore-devsolve" className="bg-surface py-14 md:py-20">
    <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
      <div className="min-w-0 space-y-20 md:space-y-28">
        {works.length > 0 && <HomeSection id="featured-work" title="Featured Work" description="Ideas put into practice — projects, consultancy, and research from DevSolve." href="/works" action="Explore all work"><HomeCards items={works} /></HomeSection>}
        {programmes.length > 0 && <HomeSection id="upcoming-programmes" title="Currently Active" description="Upcoming training, workshops, events, courses, and other ways to participate now." href="/programmes" action="All programmes & events"><HomeCards items={programmes} /></HomeSection>}
        {(podcasts.length > 0 || videos.length > 0) && <section id="listen-watch" className="min-w-0 border-b border-rule pb-10">
          <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Listen & Watch</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">Conversations, perspectives, and stories from the field.</p>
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
