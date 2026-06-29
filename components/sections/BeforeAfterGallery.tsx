import Image from "next/image";

const PAIRS = [
  { vehicle: "Sedan", before: "/images/sedan-before.svg", after: "/images/sedan-after.svg" },
  { vehicle: "SUV", before: "/images/suv-before.svg", after: "/images/suv-after.svg" },
  {
    vehicle: "Pickup Truck",
    before: "/images/pickup-truck-before.svg",
    after: "/images/pickup-truck-after.svg",
  },
  { vehicle: "Minivan", before: "/images/minivan-before.svg", after: "/images/minivan-after.svg" },
];

const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjMiIGZpbGw9IiMwQTE2MjgiLz48L3N2Zz4=";

export function BeforeAfterGallery() {
  return (
    <section className="section-padding bg-surface">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          The Difference Is Night and Day
        </h2>
        {/* TODO: Replace placeholders with real before/after photos */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PAIRS.map((pair) => (
            <div key={pair.vehicle}>
              <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-xl shadow-card">
                <div className="relative aspect-square">
                  <Image
                    src={pair.before}
                    alt={`${pair.vehicle} headlight before restoration, cloudy and yellowed`}
                    fill
                    sizes="200px"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={BLUR}
                  />
                </div>
                <div className="relative aspect-square">
                  <Image
                    src={pair.after}
                    alt={`${pair.vehicle} headlight after restoration, crystal clear`}
                    fill
                    sizes="200px"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={BLUR}
                  />
                </div>
              </div>
              <p className="mt-3 text-center text-sm font-semibold text-navy">
                {pair.vehicle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
