import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SocialProofBar } from "@/components/sections/SocialProofBar";
import { ProblemAgitation } from "@/components/sections/ProblemAgitation";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { OfferSection } from "@/components/sections/OfferSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { EmotionalBlock } from "@/components/sections/EmotionalBlock";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { AddOnUpsell } from "@/components/sections/AddOnUpsell";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaBlock } from "@/components/sections/FinalCtaBlock";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mobile Headlight Restoration in Connecticut | ClearBeam",
  description:
    "Cloudy headlights? ClearBeam restores them to like-new clarity at your home or office anywhere in Connecticut. Starting at $79, guaranteed results, free quotes.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProofBar />
      <ProblemAgitation />
      <BeforeAfterGallery />
      <HowItWorks />
      <OfferSection />
      <ComparisonSection />
      <EmotionalBlock />
      <ReviewsSection />
      <AddOnUpsell />
      <ServiceAreaSection />
      <FaqSection />
      <FinalCtaBlock />
      <LocalBusinessSchema />
    </>
  );
}
