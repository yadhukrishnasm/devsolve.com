import Link from "next/link";
import Footer from "@/components/sections/footer";
import { Navbar } from "@/components/structure/navbar";
import { BackLink } from "@/components/ui/back-link";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { ContentCard } from "./content-card";
import { getPublishedWorks } from "@/lib/cms";
import { categories, contentSections, sectionOf, isArchived, type ContentSection } from "@/lib/content-model";

export async function ContentListing({ section, category }: { section: ContentSection; category?: string }) {
  const config = contentSections.find((item) => item.kind === section)!;
  const items = (await getPublishedWorks()).filter((item) => sectionOf(item.kind) === section);
  // Only offer categories that have published content; future courses stay out of navigation.
  const selected = categories[section].includes(category ?? "") ? category : undefined;
  const available = categories[section].filter((value) => value === selected || items.some((item) => item.category === value));
  const visible = items.filter((item) => !selected || item.category === selected);
  const open = visible.filter((item) => !isArchived(item));
  const closed = visible.filter((item) => isArchived(item));
  const groups = section === "career" || section === "programme"
    ? [{ title: section === "career" ? "Open opportunities" : "Upcoming & current programmes", items: open }, { title: section === "career" ? "Past opportunities" : "Past programmes", items: closed }]
    : [{ title: config.label === "Works" ? "Our work" : "Explore resources", items: visible }];

  return <><Navbar /><main className="pb-24"><Container>
    <div className="pt-10 md:pt-14"><BackLink /></div>
    <h1 className="mt-8 max-w-2xl text-4xl font-bold tracking-tight text-ink md:text-5xl">{section === "work" ? "Our Work" : config.label}</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{config.description}</p>
    {available.length > 0 && <nav aria-label={`Filter ${config.label.toLowerCase()}`} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-rule py-4">
      {["All", ...available].map((value) => <Link key={value} href={value === "All" ? config.path : `${config.path}?category=${encodeURIComponent(value)}`} aria-current={(value === "All" ? !selected : selected === value) ? "page" : undefined} className={`text-base font-medium underline-offset-4 ${(value === "All" ? !selected : selected === value) ? "text-brand underline" : "text-ink-soft hover:text-brand"}`}>{value}</Link>)}
    </nav>}
    {groups.map((group) => group.items.length > 0 ? <section key={group.title} className="mt-14">
      <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">{group.title}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{group.items.map((item) => <ContentCard key={item.id} item={item} />)}</div>
    </section> : (group === groups[0] && <p key={group.title} className="mt-10 max-w-2xl border border-dashed border-rule p-6 text-base leading-relaxed text-ink-muted">{section === "career" ? "There are no open opportunities at the moment. Please check back for jobs and internships, or contact us to express your interest." : section === "programme" ? "New training programmes, workshops, and courses will be announced here." : "New content will be shared here soon."}</p>))}
    <div className="mt-16"><CtaLink href="/#contact">{section === "career" ? "Express your interest" : "Work With Us"}</CtaLink></div>
  </Container></main><Footer /></>;
}
