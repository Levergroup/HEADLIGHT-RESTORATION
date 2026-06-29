import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
import type { City } from "@/lib/data/cities";
import { getNearbyCities } from "@/lib/data/cities";
import { services } from "@/lib/data/services";
import { faqs } from "@/lib/data/faqs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function LocationPageTemplate({ city }: { city: City }) {
  const nearby = getNearbyCities(city.slug, 3);

  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/locations" className="hover:text-white">
              Locations
            </Link>{" "}
            / <span className="text-white">{city.name}, CT</span>
          </nav>
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Headlight Restoration in {city.name}, CT
          </h1>
          <p className="mt-4 text-lg text-white/80">{city.blurb}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-surface p-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <p className="text-sm text-ink/80">
              Serving {city.name} and surrounding areas in {city.county}{" "}
              ({city.population} residents). Our mobile technicians come
              directly to your home, office, or job site near{" "}
              {city.landmarks.join(", ")} — no shop visit required.
            </p>
          </div>

          <h2 className="mt-12 font-heading text-2xl font-bold text-navy">
            Our Services in {city.name}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {services.slice(0, 2).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              `Same-day or next-day availability in ${city.name}`,
              "100% satisfaction guarantee on every job",
              "Free quotes in 60 seconds",
              "Before & after photos with every restoration",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink/80">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container max-w-2xl">
          <h2 className="text-center font-heading text-2xl font-bold text-navy">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy text-center text-white">
        <div className="container">
          <h2 className="font-heading text-3xl font-extrabold">
            Book Your {city.name} Appointment
          </h2>
          <p className="mt-2 text-white/70">
            Free quotes in 60 seconds. We come to you anywhere in {city.name}.
          </p>
          <Link
            href="/book"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
          >
            Book My Appointment
          </Link>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="container max-w-3xl">
          <h2 className="font-heading text-base font-bold text-navy">
            Nearby Service Areas
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {nearby.map((nearbyCity) => (
              <Link
                key={nearbyCity.slug}
                href={`/locations/${nearbyCity.slug}`}
                className="rounded-full border border-navy/10 px-4 py-2 text-sm font-medium text-navy hover:border-accent hover:text-accent"
              >
                {nearbyCity.name}, CT
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
