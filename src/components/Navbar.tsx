"use client";

import Link from "next/link";
import { useState } from "react";
import { COMPANY_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Who We Serve", href: "/#who-we-serve" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-warm/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 font-serif text-xl font-bold tracking-tight text-ink sm:text-2xl"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint font-sans text-sm font-semibold text-ink ring-1 ring-ink/15"
          >
            A
          </span>
          <span>{COMPANY_CONFIG.shortName}</span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#quote"
            className="hidden min-h-[44px] items-center justify-center rounded-xl bg-leaf px-5 text-sm font-semibold text-ink transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-ink/20 px-3 text-sm font-medium text-ink md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-ink/10 bg-warm px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-ink hover:bg-mint"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#quote"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[48px] items-center justify-center rounded-xl bg-leaf px-5 text-base font-semibold text-ink"
            >
              Get a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
