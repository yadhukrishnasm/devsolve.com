import { WarliDancers } from "@/components/art/warli-motifs";
import { CtaLink } from "@/components/ui/cta-link";
import { SplitSection } from "@/components/ui/split-section";

export default function WorkTogether() {
  return (
    <SplitSection id="work-together" className="bg-brand text-surface" reverse
      visual={<figure>
        <WarliDancers aria-hidden="true" className="mx-auto w-full max-w-xl text-surface/70" />
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-surface/80">Hands joined in one rhythm — the strength of working together.</figcaption>
      </figure>}>
      <h2 className="text-4xl font-semibold leading-[1.12] tracking-tight md:text-5xl">Partnerships & Collaboration</h2>
      <p className="mt-6 max-w-xl text-xl leading-relaxed text-surface/85">We work with governments, institutions, communities, and people who want to make development work.</p>
      <CtaLink href="/how-we-work#work-together" variant="dark" className="mt-8">Partner with us →</CtaLink>
    </SplitSection>
  );
}
