import Link from "next/link";
import Footer from "@/components/sections/footer";
import { Navbar } from "@/components/structure/navbar";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { contentSections, sectionOf, isClosed } from "@/lib/content-model";
import type { Work } from "@/lib/cms";
import { ContentImage } from "./content-image";

export function ContentDetail({ item, preview = false }: { item: Work; preview?: boolean }) {
  const section = sectionOf(item.kind);
  const config = contentSections.find((entry) => entry.kind === section)!;
  const closed = isClosed(item);
  const actionable = section === "career" || section === "programme";
  const facts = [["Client / partner", item.client], ["Location", item.location], ["Audience / eligibility", item.audience], ["Start date", item.start_date], ["End date", item.end_date], ["Application deadline", item.deadline], ["Status", actionable && closed ? "Closed" : item.status]].filter(([, value]) => value);
  return <><Navbar /><main className="pb-24"><Container>
    <div className="pt-10 md:pt-14"><Link href={preview ? `/admin/works/${item.id}` : config.path} className="font-sans text-xs normal-case tracking-normal text-brand underline underline-offset-4">← {preview ? "Return to editor" : `All ${config.label.toLowerCase()}`}</Link></div>
    {preview && <p role="status" className="mt-6 border border-dashed border-brand p-4 text-sm text-brand">Saved preview · {item.published ? "Published" : "Draft — visible to administrators only"}</p>}
    <p className="mt-8 font-sans text-xs normal-case tracking-normal text-brand">{item.category}</p>
    <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink md:text-5xl">{item.title}</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{item.summary}</p>
    {section === "career" && <p className="mt-5 text-lg font-medium text-neutral-600">Posted <time dateTime={item.created_at}>{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(item.created_at))}</time></p>}
    {section !== "career" && item.image_url && <div className="mt-8 max-w-3xl border border-dashed border-rule">
      <ContentImage src={item.image_url} alt={item.title} className="max-h-[32rem] min-h-40 w-full object-contain" />
    </div>}
    <dl className="mt-8 grid max-w-3xl gap-5 border-y border-rule py-6 sm:grid-cols-2">{facts.map(([label, value]) => <div key={label}><dt className="text-sm font-semibold text-brand">{label}</dt><dd className="mt-1 text-base text-ink-soft">{value}</dd></div>)}</dl>
    {item.content && <section className="mt-10 max-w-2xl"><h2 className="text-2xl font-bold tracking-tight md:text-3xl">{section === "work" ? "About the project" : "Details"}</h2><p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-ink-soft">{item.content}</p></section>}
    {item.outcomes && <section className="mt-10 max-w-2xl"><h2 className="text-2xl font-bold tracking-tight md:text-3xl">{section === "career" ? "Responsibilities & requirements" : "Contribution & outcomes"}</h2><p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-ink-soft">{item.outcomes}</p></section>}
    {item.youtube_id && <section className="mt-10 max-w-3xl"><h2 className="text-2xl font-bold tracking-tight md:text-3xl">Watch the video</h2><div className="mt-6 aspect-video border border-dashed border-rule"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${item.youtube_id}`} title={item.title} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen /></div><CtaLink href={`https://www.youtube.com/watch?v=${item.youtube_id}`} variant="underline" className="mt-4">Open on YouTube</CtaLink><p className="mt-2 text-sm text-ink-muted">If playback is unavailable here, try opening the video on YouTube.</p></section>}
    <div className="mt-10 flex flex-wrap gap-5">
      {item.external_url && !(actionable && closed) && <CtaLink href={item.external_url}>{section === "career" ? "Apply for this opportunity" : section === "programme" ? "Register / apply" : item.category === "Podcast" ? "Listen to this episode" : "Open related resource"}</CtaLink>}
      {item.document_url && <CtaLink href={item.document_url} variant="secondary">View supporting document</CtaLink>}
      {actionable && closed && <p className="text-base text-ink-muted">{item.status === "Cancelled" ? "This programme has been cancelled." : "Applications are closed. This entry is available for reference."}</p>}
      {!item.external_url && actionable && !closed && <CtaLink href="/#contact" variant="secondary">Contact us for details</CtaLink>}
    </div>
  </Container></main><Footer /></>;
}
