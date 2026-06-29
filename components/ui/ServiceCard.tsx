import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, Sparkles, Truck } from "lucide-react";
import type { Service } from "@/lib/data/services";

const ICONS = {
  headlight: Sparkles,
  shield: ShieldCheck,
  truck: Truck,
  building: Building2,
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.icon];

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-heading text-lg font-bold text-navy">
        {service.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
        {service.shortDescription}
      </p>
      <span className="mt-4 text-sm font-semibold text-gold">
        {service.startingPrice}
      </span>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
