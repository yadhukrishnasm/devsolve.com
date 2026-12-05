import styles from "@/components/art/hero-artwork.module.css";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container className="relative my-auto max-w-5xl px-5 pt-16 pb-10 text-center sm:pt-20 sm:pb-12">
        <p className={styles.institute}>
          The Institute for Development and Leadership
        </p>
        <h1 id="hero-title" className="mt-4 text-[clamp(3.2rem,8vw,6.5rem)] leading-none font-bold tracking-[-0.055em] text-brand">
          DevSolve
        </h1>
        <p className="mx-auto mt-5 max-w-[53ch] text-[clamp(1rem,1.55vw,1.28rem)] leading-relaxed text-balance text-ink-soft">
          A global institute in evolution, dedicated to providing
          development solutions through knowledge, skills, and advanced
          technologies.
        </p>
        <div className="mx-auto mt-8 grid max-w-64 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center">
          <CtaLink href="/works" variant="primary" className="justify-center rounded-sm font-semibold">
            Explore Our Work
          </CtaLink>
          <CtaLink href="/programmes" variant="secondary" className="justify-center rounded-sm border-brand/55 text-brand hover:bg-brand-10">
            Programmes & Events
          </CtaLink>
        </div>
      </Container>
    </section>
  );
}
