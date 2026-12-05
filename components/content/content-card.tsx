import Link from "next/link";
import { contentPath, isClosed, sectionOf } from "@/lib/content-model";
import type { Work } from "@/lib/cms";
import { ContentImage } from "./content-image";
import { WarliTree } from "@/components/art/warli-motifs";
import { CareerCard } from "./career-card";

export function ContentCard({ item, compact = false }: { item: Work; compact?: boolean }) {
  const section = sectionOf(item.kind);
  if (section === "career") return <CareerCard item={item} />;
  return (
    <Link href={contentPath(item)} id={item.slug} className="group flex h-full min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
      {item.image_url
        ? <ContentImage src={item.image_url} alt={item.title} className="aspect-[4/3] w-full object-cover" />
        : <div className="flex aspect-[4/3] items-center justify-center bg-brand/[0.04] p-8"><WarliTree aria-hidden="true" className="h-full w-full text-brand/75" /></div>}
      <div className="flex flex-1 flex-col pt-6">
        <h3 className={`font-semibold leading-tight tracking-tight group-hover:underline ${compact ? "text-2xl" : "text-3xl"}`}>{item.title}</h3>
        <p className="mt-4 line-clamp-3 text-lg leading-relaxed text-neutral-600">{item.summary}</p>
        {section === "programme" && <p className="mt-4 text-base">{isClosed(item) ? "Closed" : item.status}{item.start_date ? ` · ${item.start_date}` : ""}</p>}
      </div>
    </Link>
  );
}
