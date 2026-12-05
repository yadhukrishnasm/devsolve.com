import Link from "next/link";
import { Container } from "@/components/ui/container";
import { WarliGathering } from "@/components/art/warli-gathering";
import { WarliTree, WarliVillage } from "@/components/art/warli-motifs";

export default function Hero() {
  return (
    <section className="bg-brand text-surface pb-8 pt-14 md:pb-12 md:pt-24" aria-labelledby="hero-title">
      <Container className="max-w-7xl px-6 md:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <h1 id="hero-title" className="max-w-3xl text-[clamp(2.6rem,5.2vw,4.5rem)] font-semibold leading-[1.08] tracking-tight text-surface">
            Stronger leaders.<br />
            Stronger communities.
          </h1>
          <div className="max-w-lg">
            <p className="text-xl leading-relaxed text-surface/85">
              We are DevSolve, the Institute for Development and Leadership.
              We turn knowledge, skills, and technology into solutions that
              help people and institutions thrive.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              <Link href="#areas-of-work" className="inline-flex min-h-11 items-center text-lg font-medium text-surface underline decoration-surface/50 underline-offset-4 hover:decoration-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface">
                Discover our work →
              </Link>
              <Link href="#contact" className="inline-flex min-h-11 items-center text-lg font-medium text-surface underline decoration-surface/50 underline-offset-4 hover:decoration-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface">
                Contact us →
              </Link>
            </div>
          </div>
        </div>
        <figure className="mt-10 md:mt-14">
          <div className="flex h-64 items-end justify-center gap-6 overflow-hidden bg-surface/[0.04] px-5 pb-6 pt-5 sm:h-80 md:h-96 md:gap-12 md:px-12 md:pb-10">
            <WarliVillage aria-hidden="true" className="hidden h-full min-w-0 flex-1 text-surface/65 sm:block" />
            <WarliGathering aria-hidden="true" className="h-full w-full max-w-sm flex-[1.2] text-surface/85" />
            <WarliTree aria-hidden="true" className="hidden h-full min-w-0 flex-1 text-surface/65 sm:block" />
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed text-surface/80">
            <span className="hidden sm:inline">A village, a gathering, and a growing tree — connected communities, shared knowledge, and care for the future.</span>
            <span className="sm:hidden">People gathering beneath one tree — shared knowledge and community.</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
