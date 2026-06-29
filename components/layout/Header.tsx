"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Sparkles } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { BUSINESS_SHORT_NAME } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const pathname = usePathname();
  const isTransparentHero = pathname === "/";
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isTransparentHero) return;
    const onScroll = () => setScrolledPastHero(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isTransparentHero]);

  const scrolled = !isTransparentHero || scrolledPastHero;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-card backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container flex h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-xl font-bold"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                scrolled ? "bg-navy" : "bg-white"
              }`}
            >
              <Sparkles
                className={`h-5 w-5 ${scrolled ? "text-gold" : "text-navy"}`}
              />
            </span>
            <span className={scrolled ? "text-navy" : "text-white"}>
              {BUSINESS_SHORT_NAME}
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  scrolled ? "text-navy" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-navy shadow-card transition-transform hover:scale-105"
            >
              Book Now
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={`flex h-11 w-11 items-center justify-center rounded-lg md:hidden ${
              scrolled ? "text-navy" : "text-white"
            }`}
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </header>
      <MobileMenu
        links={NAV_LINKS}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
