import Link from "next/link";
import { Sparkles, Phone, Mail, MapPin } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_SHORT_NAME,
  BUSINESS_TAGLINE,
  BUSINESS_EMAIL,
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_TEL,
} from "@/lib/constants";
import { cities } from "@/lib/data/cities";

const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Book Now", href: "/book" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const featuredCities = cities.slice(0, 7).map((c) => c.name);

  return (
    <footer className="bg-navy text-white/80">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-heading text-xl font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
              <Sparkles className="h-5 w-5 text-gold" />
            </span>
            {BUSINESS_SHORT_NAME}
          </Link>
          <p className="mt-3 max-w-sm text-sm text-white/60">{BUSINESS_TAGLINE}</p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={`tel:${PHONE_NUMBER_TEL}`} className="flex min-h-[44px] items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4 text-gold" /> {PHONE_NUMBER_DISPLAY}
            </a>
            <a href={`mailto:${BUSINESS_EMAIL}`} className="flex min-h-[44px] items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-gold" /> {BUSINESS_EMAIL}
            </a>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" /> Mobile service across Connecticut
            </p>
          </div>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
            Service Area
          </h2>
          <p className="mt-4 text-sm text-white/60">
            Serving {featuredCities.join(", ")}, and all of Connecticut.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <p>
            © {year} {BUSINESS_NAME}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
