import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { faqs } from "@/lib/data/faqs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FaqSchema } from "@/components/seo/FaqSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = buildMetadata({
  title: "Headlight Restoration FAQ | ClearBeam Connecticut",
  description:
    "Answers to the most common questions about mobile headlight restoration in Connecticut: pricing, timelines, guarantees, and more.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Everything Connecticut drivers ask us before booking.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container max-w-2xl">
          <FaqAccordion faqs={faqs} />
          <p className="mt-8 text-center text-sm text-ink/60">
            Still have a question?{" "}
            <Link href="/contact" className="font-semibold text-accent">
              Contact us
            </Link>{" "}
            and we&apos;ll get back to you quickly.
          </p>
        </div>
      </section>

      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
    </>
  );
}
