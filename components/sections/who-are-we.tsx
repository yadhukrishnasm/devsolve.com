import { PookalamMotif } from "@/components/art/pookalam-motif";
import { ArtFrame } from "@/components/ui/art-frame";
import { CtaLink } from "@/components/ui/cta-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { SplitSection } from "@/components/ui/split-section";
import { PILLARS } from "@/lib/content/who-we-are";

export default function WhoAreWe() {
  return (
    <SplitSection
      id="who-are-we"
      className="bg-surface"
      visual={
        <div>
          <h3 className="text-2xl font-semibold text-brand">Our Approach</h3>
          <ul className="mt-6 space-y-7">
            {PILLARS.map((pillar) => (
              <li key={pillar.name}>
                <div>
                  <p className="text-xl font-semibold text-ink">{pillar.name}</p>
                  <p className="mt-2 text-lg leading-relaxed text-brand/80">{pillar.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <SectionHeading
        title="Advancing Leadership & Institutional Capacity"
        description="We bring research, learning, and technology together to build capable leaders and stronger institutions. Grounded in local realities. Connected to global knowledge."
      />
      <CtaLink href="/about" variant="underline" className="mt-6">
        About the Institute →
      </CtaLink>
      <ArtFrame
        className="mt-10 max-w-lg"
        aspect="aspect-[3/2]"
        art={<PookalamMotif className="h-full w-full" />}
        caption="Pookalam — a welcome laid in flowers"
      />
    </SplitSection>
  );
}
