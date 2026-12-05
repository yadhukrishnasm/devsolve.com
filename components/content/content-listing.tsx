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
  // Careers keeps its opportunity types visible; programme categories require published content.
  const selected = categories[section].includes(category ?? "") ? category : undefined;
  const available = categories[section].filter((value) => section === "career" || value === selected || items.some((item) => item.category === value));
  const visible = items.filter((item) => !selected || item.category === selected);
  const open = visible.filter((item) => !isArchived(item));
  const closed = visible.filter((item) => isArchived(item));
  const groups = section === "career" || section === "programme"
    ? [{ title: section === "career" ? "Open opportunities" : "Upcoming & current programmes", items: open }, { title: section === "career" ? "Past opportunities" : "Past programmes", items: closed }]
    : [{ title: config.label === "Works" ? "Our work" : "Explore resources", items: visible }];
  const sidebar = true;
  const filters = ["All", ...available].map((value) => {
    const active = value === "All" ? !selected : selected === value;
    return <Link key={value} href={value === "All" ? config.path : `${config.path}?category=${encodeURIComponent(value)}`}
      aria-current={active ? "page" : undefined}
      className={sidebar
        ? `block border-l-2 px-4 py-3 text-lg leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-brand ${active ? "border-brand bg-brand text-surface font-semibold" : "border-transparent text-ink-soft hover:border-brand hover:bg-brand/[0.04]"}`
        : `text-base font-medium underline-offset-4 ${active ? "text-brand underline" : "text-ink-soft hover:text-brand"}`}>{value}</Link>;
  });

  return <><Navbar /><main className="pb-24"><Container className="max-w-7xl px-6 md:px-10">
    <div className="pt-10 md:pt-14"><BackLink /></div>
    <h1 className="mt-8 max-w-2xl text-4xl font-bold tracking-tight text-ink md:text-5xl">{section === "work" ? "Our Work" : config.label}</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{config.description}</p>
    <div className={sidebar && available.length > 0 ? "mt-12 grid items-start gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12" : ""}>
    {available.length > 0 && (sidebar ? <aside className="min-w-0 lg:sticky lg:top-28">
      <details className="border border-brand/20 p-4 lg:hidden">
        <summary className="cursor-pointer text-lg font-semibold">Browse {config.label.toLowerCase()} · {selected ?? "All"}</summary>
        <nav aria-label="Categories" className="mt-4 space-y-1">{filters}</nav>
      </details>
      <nav aria-label={`Browse ${config.label.toLowerCase()}`} className="hidden space-y-1 lg:block">
        <h2 className="mb-5 text-xl font-semibold">Browse {config.label.toLowerCase()}</h2>
        {filters}
      </nav>
    </aside> : <nav aria-label={`Filter ${config.label.toLowerCase()}`} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-rule py-4">{filters}</nav>)}
    <div className="min-w-0">
    {groups.map((group) => group.items.length > 0 ? <section key={group.title} className={sidebar ? "mb-14" : "mt-14"}>
      <h2 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">{group.title}</h2>
      <div className={section === "career" ? "mt-6 space-y-5" : `mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 ${sidebar ? "" : "lg:grid-cols-3"}`}>{group.items.map((item) => <ContentCard key={item.id} item={item} />)}</div>
    </section> : (group === groups[0] && <p key={group.title} className="mt-10 max-w-2xl border border-dashed border-rule p-6 text-base leading-relaxed text-ink-muted">{section === "career" ? "There are no open opportunities at the moment. Please check back for jobs and internships, or contact us to express your interest." : section === "programme" ? "New training programmes, workshops, and courses will be announced here." : "New content will be shared here soon."}</p>))}
    <div className="mt-16"><CtaLink href="/#contact">{section === "career" ? "Express your interest" : "Work With Us"}</CtaLink></div>
    </div>
    </div>
  </Container></main><Footer /></>;
}
