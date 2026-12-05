import Link from "next/link";
import { contentPath, sectionOf } from "@/lib/content-model";
import { MAIN_AREAS } from "@/lib/content/main-areas";
import { getPublishedWorks } from "@/lib/cms";
import { SectionShell } from "@/components/ui/section-shell";
import { WarliVillage, WarliDancers, WarliTree, WarliSun } from "@/components/art/warli-motifs";

const illustrations = [WarliVillage, WarliDancers, WarliTree, WarliSun];
const meanings = [
  "A village — people and institutions growing stronger together.",
  "Joined hands — learning and moving forward together.",
  "A growing tree — ideas nurtured into lasting change.",
  "The rising sun — renewal, resilience, and a shared future.",
];

export async function MainAreas() {
  const items = await getPublishedWorks();
  const works = items.filter((item) => sectionOf(item.kind) === "work")
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.sort_order - b.sort_order);

  return (
    <SectionShell id="areas-of-work" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-6xl">Our areas of work</h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-brand/80">Better governance. Capable people. Technology with purpose. Resilient communities.</p>
        <div className="mt-14 grid gap-x-16 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {MAIN_AREAS.map((area, index) => {
            const Illustration = illustrations[index];
            const related = works.filter((item) => item.focus_area === area.id).slice(0, 2);
            return (
              <article id={area.id} key={area.id} className="min-w-0">
                <figure>
                <div className="flex aspect-[16/9] items-center justify-center overflow-hidden bg-brand/[0.04] p-6">
                  <Illustration aria-hidden="true" className="h-full w-full text-brand/75" />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-brand/75">{meanings[index]}</figcaption>
                </figure>
                <h3 className="mt-7 max-w-lg text-3xl font-semibold leading-tight tracking-tight">{area.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-brand/80">{area.description}</p>
                {related.length > 0 && <ul className="mt-5 space-y-3">
                  {related.map((item) => <li key={item.id}>
                    <Link href={contentPath(item)} className="inline-block py-2 text-lg font-medium underline underline-offset-4 hover:no-underline">{item.title} →</Link>
                  </li>)}
                </ul>}
              </article>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
