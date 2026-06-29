import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, MapPin, Award, Heart } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_NAME } from "@/lib/constants";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = buildMetadata({
  title: "About Us | Mobile Headlight Restoration in Connecticut | ClearBeam",
  description:
    "Learn why ClearBeam is Connecticut's trusted mobile headlight restoration specialist — premium results, transparent pricing, and a 100% satisfaction guarantee.",
  path: "/about",
});

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Guaranteed Results",
    body: "Every restoration is backed by a 100% satisfaction guarantee. If you're not happy, we make it right.",
  },
  {
    icon: MapPin,
    title: "Truly Mobile",
    body: "We bring professional-grade equipment directly to your home, office, or job site anywhere in Connecticut.",
  },
  {
    icon: Award,
    title: "Professional Process",
    body: "Multi-stage wet sanding, machine polishing, and UV-protective coating — not a quick wipe-down.",
  },
  {
    icon: Heart,
    title: "Honest Advice",
    body: "If restoration isn't the right fix for your headlights, we'll tell you before you pay a dime.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            About {BUSINESS_NAME}
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Connecticut&apos;s mobile headlight restoration specialist — built on
            craftsmanship, transparency, and respect for your time.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container max-w-3xl space-y-6 text-ink/80">
          <p>
            We started {BUSINESS_NAME} because too many Connecticut drivers
            were being told the same expensive lie: that cloudy, yellowed
            headlights mean an $800–$5,000+ replacement bill. For the vast
            majority of vehicles, that simply isn&apos;t true. The plastic lens
            housing is fine — it just needs to be properly restored.
          </p>
          <p>
            So we built a mobile restoration service that brings
            professional-grade tools directly to drivers across the state,
            instead of asking them to take time off work, sit in a shop
            waiting room, or pay dealership prices for a problem that takes
            us under 90 minutes to fix correctly.
          </p>
          <p>
            Every appointment follows the same multi-stage process: complete
            oxidation removal, wet sanding, machine polishing, and a premium
            UV-protective coating to keep your headlights clear for as long
            as possible. We document every job with before-and-after photos,
            and every restoration is backed by our 100% satisfaction
            guarantee.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container">
          <h2 className="text-center font-heading text-3xl font-extrabold text-navy">
            What We Stand For
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-navy/10 bg-white p-6 text-center shadow-card"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <value.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-ink/70">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy text-center text-white">
        <div className="container">
          <h2 className="font-heading text-3xl font-extrabold">
            Ready to See the Difference?
          </h2>
          <Link
            href="/book"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
          >
            Book My Appointment
          </Link>
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
    </>
  );
}
