"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Review } from "@/lib/data/reviews";
import { ReviewCard } from "./ReviewCard";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % reviews.length);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  return (
    <div className="md:hidden">
      <div className="px-1">
        <ReviewCard review={reviews[index]} />
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5 text-navy"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-sm text-ink/60">
          {index + 1} / {reviews.length}
        </span>
        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5 text-navy"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
