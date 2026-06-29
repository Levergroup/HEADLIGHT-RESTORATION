import Link from "next/link";
import { faqs } from "@/lib/data/faqs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FaqSchema } from "@/components/seo/FaqSchema";

export function FaqSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mx-auto mt-10 max-w-2xl">
          <FaqAccordion faqs={faqs} />
        </div>
        <p className="mt-8 text-center text-sm text-ink/60">
          Have more questions?{" "}
          <Link href="/faq" className="font-semibold text-accent">
            Visit our full FAQ page
          </Link>
        </p>
      </div>
      <FaqSchema faqs={faqs} />
    </section>
  );
}
