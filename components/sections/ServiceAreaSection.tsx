import { PHONE_NUMBER_TEL } from "@/lib/constants";
import { cities, additionalServiceAreaCities } from "@/lib/data/cities";
import { CityTag } from "@/components/ui/CityTag";

export function ServiceAreaSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          Serving All of Connecticut
        </h2>

        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
          {cities.map((city) => (
            <CityTag key={city.slug} name={`${city.name}, CT`} href={`/locations/${city.slug}`} />
          ))}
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
  );
}
