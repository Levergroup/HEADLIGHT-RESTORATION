"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

// TODO: Replace these placeholder graphics with real before/after photos of restored customer vehicles.
const SLIDES = [
  { vehicle: "Sedan", before: "/images/sedan-before.svg", after: "/images/sedan-after.svg" },
  { vehicle: "SUV", before: "/images/suv-before.svg", after: "/images/suv-after.svg" },
  {
    vehicle: "Pickup Truck",
    before: "/images/pickup-truck-before.svg",
    after: "/images/pickup-truck-after.svg",
  },
  { vehicle: "Minivan", before: "/images/minivan-before.svg", after: "/images/minivan-after.svg" },
  { vehicle: "Coupe", before: "/images/coupe-before.svg", after: "/images/coupe-after.svg" },
  { vehicle: "Crossover", before: "/images/crossover-before.svg", after: "/images/crossover-after.svg" },
];

export function BeforeAfterGallery() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  const goTo = (next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  };

  return (
    <section className="section-padding bg-surface">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          The Difference Is Night and Day
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-balance text-center text-ink/70">
          Drag the slider to compare real before-and-after results across every
          vehicle type we restore.
        </p>

        <div className="mx-auto mt-10 max-w-xl">
          <BeforeAfterSlider
            key={slide.vehicle}
            beforeSrc={slide.before}
            afterSrc={slide.after}
            beforeAlt={`${slide.vehicle} headlight before restoration, cloudy and yellowed`}
            afterAlt={`${slide.vehicle} headlight after restoration, crystal clear`}
            label={slide.vehicle}
          />

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous vehicle"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-card transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
              {SLIDES.map((s, i) => (
                <button
                  key={s.vehicle}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${s.vehicle} before and after`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    i === index ? "bg-accent" : "bg-navy/20"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next vehicle"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-card transition-transform hover:scale-105"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
