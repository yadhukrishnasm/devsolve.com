import Link from "next/link";
import { ArrowUpRightIcon, FileTextIcon, MicrophoneIcon, PlayIcon } from "@/components/icons";
import { contentPath, isClosed, sectionOf } from "@/lib/content-model";
import type { Work } from "@/lib/cms";
import { ContentImage } from "./content-image";

export function ContentCard({ item, compact = false }: { item: Work; compact?: boolean }) {
  const section = sectionOf(item.kind);
  const Icon = item.category === "Podcast" ? MicrophoneIcon : item.youtube_id ? PlayIcon : FileTextIcon;
  return (
    <Link href={contentPath(item)} id={item.slug} className={`group flex min-w-0 flex-col border border-dashed border-rule transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand ${compact ? "h-full overflow-hidden" : ""}`}>
      {item.image_url ? (
        <ContentImage src={item.image_url} alt={item.title} className={`${compact ? "h-28 shrink-0" : "aspect-[4/3]"} w-full border-b border-dashed border-rule object-cover`} />
      ) : <div className={compact ? "flex h-28 shrink-0 items-center justify-center border-b border-dashed border-rule bg-surface-warm" : "px-6 pt-6"}><Icon className="h-8 w-8 text-brand" aria-hidden="true" /></div>}
      <div className={`flex min-w-0 flex-1 flex-col ${compact ? "p-4" : "p-6"}`}>
        <p className="font-mono text-xs uppercase tracking-wide text-brand">{item.category}</p>
        <h3 className={`mt-3 font-semibold leading-snug text-ink ${compact ? "line-clamp-2 text-base" : "line-clamp-3 text-xl"}`}>{item.title}</h3>
        <p className={`mt-3 leading-relaxed text-ink-soft ${compact ? "line-clamp-2 text-sm" : "line-clamp-4 text-base"}`}>{item.summary}</p>
        {(section === "career" || section === "programme") && (
          <p className={`mt-4 text-ink-muted ${compact ? "line-clamp-2 text-xs" : "text-sm"}`}>{isClosed(item) ? "Closed" : item.status}{item.start_date ? ` · ${item.start_date}` : ""}{item.location ? ` · ${item.location}` : ""}</p>
        )}
        <span className={`inline-flex items-center gap-2 font-medium text-brand group-hover:underline ${compact ? "mt-auto pt-4 text-sm" : "mt-6 text-base"}`}>
          {section === "work" ? "View project" : section === "programme" ? "View programme" : section === "career" ? "View opportunity" : item.category === "Podcast" ? "Listen to episode" : item.youtube_id ? "Watch video" : "View resource"}
          <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
