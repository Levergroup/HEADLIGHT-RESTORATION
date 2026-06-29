import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { reviews } from "@/lib/data/reviews";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { TestimonialSchema } from "@/components/ui/TestimonialSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { SOCIAL_PROOF } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Customer Reviews | ClearBeam Headlight Restoration Connecticut",
  description:
    `Read what ${SOCIAL_PROOF.reviewCount}+ Connecticut drivers say about ClearBeam's mobile headlight restoration service.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            What Connecticut Drivers Are Saying
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Rated 5 stars by {SOCIAL_PROOF.reviewCount}+ drivers across the
            state.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>

        <div className="container mt-12 text-center">
          <Link
            href="/book"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gold px-8 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
          >
            Book My Appointment
          </Link>
        </div>
      </section>

      <TestimonialSchema reviews={reviews} />
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }]} />
    </>
  );
}
