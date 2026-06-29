import { AlertTriangle, TrendingDown, Wallet } from "lucide-react";

const CARDS = [
  {
    icon: AlertTriangle,
    title: "Safety Risk",
    body: "Reduced visibility on dark Connecticut roads, rain, and snow. Longer reaction time. Real danger.",
  },
  {
    icon: Wallet,
    title: "Replacement Sticker Shock",
    body: "New headlights can cost $800–$5,000+. Most don't need replacing — they need restoring.",
  },
  {
    icon: TrendingDown,
    title: "Lost Resale Value",
    body: "Cloudy headlights make a clean car look 10 years older. Buyers notice immediately.",
  },
];

export function ProblemAgitation() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          What Cloudy Headlights Are Really Costing You
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-navy/10 bg-surface p-7 text-center shadow-card"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                <card.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
