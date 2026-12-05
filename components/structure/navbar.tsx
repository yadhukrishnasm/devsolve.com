"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DevSolveMark, MenuIcon } from "@/components/icons";
import { WarliContactIcon } from "@/components/icons/warli-contact";

const NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/works", label: "Our Work" },
  { href: "/programmes", label: "Programmes" },
  { href: "/resources", label: "Resources" },
  { href: "/careers", label: "Careers" },
];

export function Navbar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`) ||
    (href === "/about" && ["/what-we-do", "/what-we-offer", "/how-we-work"].includes(pathname));
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-rule">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <DevSolveMark className="h-9 w-9 text-brand md:h-10 md:w-10" />
          <span className="text-2xl font-bold tracking-tight text-brand md:text-3xl">
            DevSolve
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`border-b-2 py-2 text-base whitespace-nowrap transition-colors hover:text-brand ${isActive(link.href) ? "border-brand font-semibold text-brand" : "border-transparent font-medium text-ink-soft"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <details className="relative ml-auto lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-base font-medium text-brand [&::-webkit-details-marker]:hidden"><MenuIcon className="h-5 w-5" aria-hidden="true" />Menu</summary>
          <nav aria-label="Mobile navigation" className="absolute right-0 z-50 mt-4 w-64 border border-rule bg-surface p-4 shadow-sm">
            {NAV_LINKS.map((link) => <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`block border-b border-rule px-3 py-3 text-base ${isActive(link.href) ? "bg-brand font-semibold text-surface" : "font-medium text-ink-soft"}`}>{link.label}</Link>)}
            <Link href="/#contact" className="flex items-center gap-2 py-3 text-base font-medium text-brand"><WarliContactIcon aria-hidden="true" className="h-7 w-7 shrink-0" />Contact Us</Link>
          </nav>
        </details>
        <Link
          href="/#contact"
          className="hidden shrink-0 items-center gap-2 border border-brand px-5 py-2 text-base font-medium whitespace-nowrap text-brand transition-colors hover:bg-brand hover:text-surface sm:inline-flex"
        >
          <WarliContactIcon aria-hidden="true" className="h-7 w-7 shrink-0" />
          Contact Us
        </Link>
      </div>
    </header>
  );
}
