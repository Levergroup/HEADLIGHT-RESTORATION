import Link from "next/link";
import { Check, Phone } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_TEL, SOCIAL_PROOF } from "@/lib/constants";

const TRUST_BULLETS = [
  "Results guaranteed or you don't pay",
  "Mobile service — we come to your home or office",
  "Save hundreds over headlight replacement",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 0%, rgba(30,111,204,0.35) 0%, rgba(10,22,40,0) 70%), radial-gradient(40% 40% at 90% 20%, rgba(245,166,35,0.18) 0%, rgba(10,22,40,0) 70%)",
        }}
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute -left-1/4 top-0 h-full w-3/4 opacity-30"
        viewBox="0 0 800 800"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E6FCC" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1E6FCC" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="0,0 500,0 200,800 0,800" fill="url(#beam)" />
      </svg>

      <div className="container relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-2 lg:py-0">
        <div className="max-w-xl">
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            See Better. Drive Safer. Save Thousands.
          </h1>
          <p className="mt-5 text-lg text-white/80">
            Professional Mobile Headlight Restoration Serving All of
            Connecticut — We Come To You.
          </p>

          <ul className="mt-7 space-y-3">
            {TRUST_BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <span className="text-white/90">{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/book"
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-7 py-3.5 text-center font-bold text-navy shadow-card transition-transform hover:scale-105"
            >
              Book My Appointment
            </Link>
            <a
              href={`tel:${PHONE_NUMBER_TEL}`}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 text-center font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Call or Text Us
            </a>
          </div>

          <p className="mt-6 text-sm font-medium text-white/70">
            <span className="text-gold" aria-hidden="true">
              ★★★★★
            </span>{" "}
            Rated 5 Stars by {SOCIAL_PROOF.reviewCount}+ Connecticut Drivers
          </p>
          <p className="sr-only">Call us at {PHONE_NUMBER_DISPLAY}</p>
        </div>

        <div className="lg:pl-6">
          <BeforeAfterSlider
            beforeSrc="/images/sedan-before.svg"
            afterSrc="/images/sedan-after.svg"
            beforeAlt="Cloudy, yellowed headlight before professional restoration"
            afterAlt="Crystal clear headlight after professional restoration"
            label="Drag to compare — real restoration results"
          />
        </div>
      </div>
    </section>
  );
}
