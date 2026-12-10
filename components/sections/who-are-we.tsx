import { PookalamMotif } from "@/components/art/pookalam-motif";
import { ArtFrame } from "@/components/ui/art-frame";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { SplitSection } from "@/components/ui/split-section";

export default function WhoAreWe() {
  return (
    <SplitSection
      id="who-are-we"
      className="bg-surface"
      visual={
        <ArtFrame
          className="max-w-lg"
          aspect="aspect-[3/2]"
          art={<PookalamMotif aria-hidden="true" className="h-full w-full" />}
          caption="Pookalam — a welcome laid in flowers"
        />
      }
    >
      <SectionHeading
        title="Who We Are"
        description="DevSolve is the Institute for Development and Leadership. We bring people and institutions together to strengthen leadership, improve governance and support sustainable development. Our work connects local experience with global knowledge."
      />
      <CtaLink href="/about" variant="underline" className="mt-6">
        About the Institute →
      </CtaLink>
    </SplitSection>
  );
}
