import Image from "next/image";
import Link from "next/link";
import { DevSolveMark, OralMessageIcon, VillageHutIcon } from "@/components/icons";
import {
  contactEmail,
  contactEmailHref,
  registeredOfficeAddress,
} from "@/lib/contact";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { href: "/works", label: "Our Work" },
      { href: "/programmes", label: "Programmes" },
      { href: "/resources", label: "Resources" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Who We Are" },
      { href: "/what-we-do", label: "What We Do" },
      { href: "/what-we-offer", label: "What We Offer" },
      { href: "/how-we-work", label: "How We Work" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/how-we-work#work-together", label: "Work Together" },
      { href: "/#contact", label: "Contact Us" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand pt-12 text-surface md:pt-16">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 border-b border-surface/30 pb-12 md:grid-cols-[1.35fr_2fr] lg:gap-20">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <DevSolveMark className="h-7 w-7 text-surface" />
              <span className="text-2xl font-bold tracking-tight text-surface">
                DevSolve
              </span>
            </div>
            <p className="mt-5 text-base leading-relaxed text-surface/80">
              A global institute for leadership excellence, institutional
              capacity building, and development solutions through knowledge,
              skills, and technology.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-surface/60 uppercase">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-surface/80 transition-colors hover:text-surface">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm text-surface/70 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-2 max-w-md">
            <VillageHutIcon aria-hidden="true" className="h-auto w-8 shrink-0 text-surface" />
            <span>{registeredOfficeAddress}</span>
          </div>
          <a
            href={contactEmailHref}
            className="flex items-center gap-2 transition-colors hover:text-surface"
          >
            <OralMessageIcon aria-hidden="true" className="h-auto w-8 shrink-0 text-surface" />
            {contactEmail}
          </a>
        </div>

        <p className="mt-6 text-xs text-surface/80">
          © {new Date().getFullYear()} DevSolve. All rights reserved.
        </p>
      </div>
      <picture className="mt-8 block">
        <source media="(max-width: 40rem)" srcSet="/art/footer-village-mobile.svg" width={1774} height={832} />
        <Image src="/art/footer-village.svg" alt="" width={1774} height={615} unoptimized className="block h-auto w-full" />
      </picture>
    </footer>
  );
}
