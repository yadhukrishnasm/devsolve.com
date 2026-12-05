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
  return <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => <ContentCard item={item} compact key={item.id} />)}
  </div>;
}

function HomeSection({ id, title, description, href, action, children }: { id: string; title: string; description: string; href: string; action: string; children: ReactNode }) {
  return <section id={id} className="min-w-0 border-b border-rule pb-10 last:border-b-0">
    <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">{title}</h2>
    <p className="mt-3 text-base leading-relaxed text-ink-soft">{description}</p>
    {children}
    <CtaLink href={href} variant="underline" className="mt-6">{action} →</CtaLink>
  </section>;
}

function Notifications({ notices }: { notices: Work[] }) {
  return <aside id="notice-board" aria-label="Notice Board" tabIndex={0} className="order-1 min-w-0 self-start border border-dashed border-rule bg-surface focus-visible:outline-2 focus-visible:outline-brand xl:order-2 xl:sticky xl:top-28 xl:max-h-[calc(100dvh-8rem)] xl:overflow-y-auto">
    <header className="border-b border-dashed border-rule bg-brand-10 px-5 py-4">
      <p className="hidden font-mono text-xs uppercase tracking-wide text-brand xl:block">Stay up to date</p>
      <h2 className="text-xl font-bold tracking-tight text-ink xl:mt-2">Notice Board ({notices.length})</h2>
      <p className="mt-2 hidden text-sm leading-relaxed text-ink-soft xl:block">Announcements, deadlines, and what’s coming up.</p>
    </header>
    {notices.length > 0 ? <ul aria-label="Current notices" className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain p-4 xl:block xl:divide-y xl:divide-rule xl:overflow-visible xl:px-5 xl:py-0">
      {notices.map((item) => <li key={item.id} className="w-[min(86%,18rem)] shrink-0 snap-start border border-rule only:w-full xl:w-auto xl:border-0">
        <Link href={contentPath(item)} className="group block h-full p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand xl:px-0">
          <p className="font-mono text-xs uppercase tracking-wide text-brand">{item.category}</p>
          <h3 className="mt-2 line-clamp-3 text-base font-semibold leading-snug text-ink group-hover:text-brand">{item.title}</h3>
          {item.start_date && <p className="mt-2 text-xs text-ink-muted">Starts {item.start_date}</p>}
          {item.deadline && !isClosed(item) && <p className="mt-1 text-xs font-medium text-brand">Apply by {item.deadline}</p>}
          <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand">View details <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" /></span>
        </Link>
      </li>)}
    </ul> : <p className="px-5 py-6 text-sm leading-relaxed text-ink-muted">No current announcements. Check back for new programmes and opportunities.</p>}
    <div className="flex flex-wrap gap-x-4 gap-y-3 border-t border-dashed border-rule px-5 py-4">
      <CtaLink href="/resources?category=Announcement" variant="underline" className="text-sm">All announcements →</CtaLink>
      <CtaLink href="/programmes" variant="underline" className="text-sm">All programmes →</CtaLink>
    </div>
  </aside>;
}



export async function HomeContent() {
  const items = await getPublishedWorks();
  const { works, programmes, notices, podcasts, videos, resources } = getHomeContent(items);

  return <SectionShell id="explore-devsolve" className="py-14 md:py-20">
    <div className="mx-auto grid w-full max-w-7xl items-start gap-8 px-6 md:px-10 xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-10">
      <div className="order-2 min-w-0 space-y-12 xl:order-1">
        {works.length > 0 && <HomeSection id="featured-work" title="Featured Work" description="Ideas put into practice — projects, consultancy, and research from DevSolve." href="/works" action="Explore all work"><HomeCards items={works} /></HomeSection>}
        {programmes.length > 0 && <HomeSection id="upcoming-programmes" title="Training, Events & Programmes" description="Learn, meet, and participate in training, workshops, live sessions, and shows." href="/programmes" action="All programmes & events"><HomeCards items={programmes} /></HomeSection>}
        {(podcasts.length > 0 || videos.length > 0) && <section id="listen-watch" className="min-w-0 border-b border-rule pb-10">
          <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Listen & Watch</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">Conversations, perspectives, and stories from the field.</p>
          {podcasts.length > 0 && <div className="mt-6"><h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><MicrophoneIcon className="h-5 w-5 text-brand" aria-hidden="true" />Podcast episodes</h3><HomeCards items={podcasts.slice(0, 2)} /><CtaLink href="/resources?category=Podcast" variant="underline" className="mt-5">Browse all episodes →</CtaLink></div>}
          {videos.length > 0 && <div className="mt-8"><h3 className="flex items-center gap-2 text-lg font-semibold text-ink"><PlayIcon className="h-5 w-5 text-brand" aria-hidden="true" />Videos & field stories</h3><HomeCards items={videos.slice(0, 2)} /><CtaLink href="/resources?category=Video" variant="underline" className="mt-5">Browse all videos →</CtaLink></div>}
        </section>}
        {resources.length > 0 && <HomeSection id="knowledge-resources" title="Knowledge & Resources" description="Publications, reports, and references for better development practice." href="/resources" action="Explore all resources"><HomeCards items={resources} /></HomeSection>}
        {!works.length && !programmes.length && !podcasts.length && !videos.length && !resources.length && <section id="content-coming-soon" className="border border-dashed border-rule bg-box-2/30 p-6 md:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Explore Our Work</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">Our projects, programmes, and resources will be shared here as they are published. Discover our focus areas and ways to work with us.</p>
          <div className="mt-7 flex flex-col items-start gap-4">
            <CtaLink href="/#contact" variant="secondary">Work With Us</CtaLink>
            <CtaLink href="/what-we-do" variant="underline">Discover what we do →</CtaLink>
          </div>
        </section>}
      </div>
      <Notifications notices={notices} />
    </div>
  </SectionShell>;
}
