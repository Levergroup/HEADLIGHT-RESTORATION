import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { cities, additionalServiceAreaCities } from "@/lib/data/cities";
import { CityTag } from "@/components/ui/CityTag";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { PHONE_NUMBER_TEL } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Service Areas | Mobile Headlight Restoration Across Connecticut",
  description:
    "ClearBeam provides mobile headlight restoration across Connecticut, including Waterbury, Hartford, New Haven, Stamford, Norwalk, and more.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Serving All of Connecticut
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Our mobile technicians travel to drivers across the entire
            state. Choose your city below for local details, or book online
            from anywhere.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <a
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="rounded-2xl border border-navy/10 bg-surface p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <h2 className="font-heading text-lg font-bold text-navy">
                  {city.name}, CT
                </h2>
                <p className="mt-1 text-xs uppercase tracking-wide text-accent">
                  {city.county}
                </p>
                <p className="mt-3 text-sm text-ink/70">{city.blurb}</p>
              </a>
            ))}
          </div>

          <h2 className="mt-16 text-center font-heading text-2xl font-bold text-navy">
            Also Serving
          </h2>
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
            {additionalServiceAreaCities.map((name) => (
              <CityTag key={name} name={`${name}, CT`} />
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-ink/60">
            Don&apos;t see your city?{" "}
            <a href={`tel:${PHONE_NUMBER_TEL}`} className="font-semibold text-accent">
              Call us
            </a>{" "}
            — we travel.
          </p>
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }]} />
    </>
  );
}
