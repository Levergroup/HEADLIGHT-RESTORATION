import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { Service } from "@/lib/data/services";

export function ServiceDetailTemplate({ service }: { service: Service }) {
  return (
    <>
      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-4 text-lg text-white/80">{service.shortDescription}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-ink/80">
              {service.description}
            </p>
          </div>
          <aside className="rounded-2xl border border-navy/10 bg-surface p-7 shadow-card">
            <p className="font-heading text-2xl font-extrabold text-navy">
              {service.startingPrice}
            </p>
            <ul className="mt-5 space-y-3">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/book"
              className="mt-6 flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-6 py-3 font-bold text-navy shadow-card transition-transform hover:scale-105"
            >
              Book My Appointment
            </Link>
          </aside>
        </div>
      </section>

      <section className="section-padding bg-navy text-center text-white">
        <div className="container">
          <h2 className="font-heading text-3xl font-extrabold">
            Ready to Get Started?
          </h2>
          <p className="mt-2 text-white/70">
            Free quotes in 60 seconds. Mobile service across Connecticut.
          </p>
          <Link
            href="/book"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
          >
            Get My Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
