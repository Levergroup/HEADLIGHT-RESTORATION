import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_NAME } from "@/lib/constants";
import type { Review } from "@/lib/data/reviews";

export function TestimonialSchema({ reviews }: { reviews: Review[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_NAME,
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.name,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
      },
      reviewBody: review.quote,
    })),
  };

  return <JsonLd data={data} />;
}
