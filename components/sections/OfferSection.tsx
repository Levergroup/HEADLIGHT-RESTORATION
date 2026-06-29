import Link from "next/link";
import { OfferStack } from "@/components/ui/OfferStack";

export function OfferSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          Everything Included — No Hidden Fees
        </h2>

        <div className="mx-auto mt-10 max-w-3xl">
          <OfferStack />
        </div>

        <div className="mx-auto mt-10 max-w-xl rounded-2xl bg-navy p-8 text-center text-white shadow-card">
          <p className="font-heading text-2xl font-extrabold">
            Starting at $79 per vehicle
          </p>
          <p className="mt-1 text-white/70">Free quotes in 60 seconds</p>
          <Link
            href="/book"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
          >
            Get My Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
