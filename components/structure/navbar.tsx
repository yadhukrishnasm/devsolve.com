import Link from "next/link";
import { DevSolveMark, MenuIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/works", label: "Our Work" },
  { href: "/programmes", label: "Programmes" },
  { href: "/resources", label: "Resources" },
  { href: "/careers", label: "Careers" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-rule">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <DevSolveMark className="h-6 w-6 text-brand" />
          <span className="text-lg font-bold tracking-tight text-brand">
            DevSolve
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium whitespace-nowrap text-ink-soft transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <details className="relative ml-auto lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-base font-medium text-brand [&::-webkit-details-marker]:hidden"><MenuIcon className="h-5 w-5" aria-hidden="true" />Menu</summary>
          <nav aria-label="Mobile navigation" className="absolute right-0 z-50 mt-4 w-64 border border-rule bg-surface p-4 shadow-sm">
            {NAV_LINKS.map((link) => <Link key={link.href} href={link.href} className="block border-b border-rule py-3 text-base font-medium text-ink-soft">{link.label}</Link>)}
            <Link href="/#contact" className="block py-3 text-base font-medium text-brand">Contact Us</Link>
          </nav>
        </details>
        <Link
          href="/#contact"
          className="hidden shrink-0 border border-brand px-5 py-2 text-base font-medium whitespace-nowrap text-brand transition-colors hover:bg-brand hover:text-surface sm:inline-flex"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
