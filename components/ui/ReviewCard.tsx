import { Star } from "lucide-react";
import type { Review } from "@/lib/data/reviews";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-card">
      <div className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold text-gold" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-navy/10 pt-4 text-sm">
        <span className="font-semibold text-navy">{review.name}</span>
        <span className="text-ink/60"> — {review.city}</span>
        <div className="text-xs text-ink/50">{review.vehicle}</div>
      </figcaption>
    </figure>
  );
}
