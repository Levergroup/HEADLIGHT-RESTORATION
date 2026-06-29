import { reviews } from "@/lib/data/reviews";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { ReviewCarousel } from "@/components/ui/ReviewCarousel";
import { TestimonialSchema } from "@/components/ui/TestimonialSchema";

export function ReviewsSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          What Connecticut Drivers Are Saying
        </h2>

        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>

        <div className="mt-10">
          <ReviewCarousel reviews={reviews} />
        </div>
      </div>
      <TestimonialSchema reviews={reviews} />
    </section>
  );
}
