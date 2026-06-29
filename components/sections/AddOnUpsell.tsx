import { Droplets, ShieldCheck, Sparkles } from "lucide-react";

const ADD_ONS = [
  {
    icon: ShieldCheck,
    name: "Headlight Protection Package",
    body: "UV ceramic coating upgrade",
    price: "$49",
  },
  {
    icon: Sparkles,
    name: "Wiper Blade Replacement",
    body: "Clear visibility upgrade",
    price: "$29",
  },
  {
    icon: Droplets,
    name: "Windshield Water Repellent",
    body: "Rain-X professional application",
    price: "$39",
  },
];

export function AddOnUpsell() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          Enhance Your Restoration
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ADD_ONS.map((addon) => (
            <div
              key={addon.name}
              className="rounded-2xl border border-navy/10 bg-surface p-7 text-center shadow-card"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <addon.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                {addon.name}
              </h3>
              <p className="mt-2 text-sm text-ink/70">{addon.body}</p>
              <p className="mt-4 font-heading text-xl font-bold text-gold">
                {addon.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
