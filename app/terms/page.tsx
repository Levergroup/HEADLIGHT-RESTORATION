import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_EMAIL, BUSINESS_NAME } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service | ClearBeam Headlight Restoration",
  description: `Read the terms of service for ${BUSINESS_NAME}'s mobile headlight restoration services.`,
  path: "/terms",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <section className="section-padding bg-white">
      <div className="container max-w-2xl">
        <h1 className="font-heading text-3xl font-extrabold text-navy">
          Terms of Service
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/70">
          {/* TODO: Replace with real, attorney-reviewed terms of service before launch */}
          <p>
            By booking a service with {BUSINESS_NAME}, you agree to provide
            accurate vehicle and contact information and to allow our
            technician reasonable access to your vehicle at the agreed
            service location and time.
          </p>
          <p>
            Headlight restoration is performed on plastic lens housings that
            are intact and free of cracks. We reserve the right to decline
            or pause service if a vehicle&apos;s headlight housing is
            structurally damaged, and will advise you honestly when
            replacement is the better option.
          </p>
          <p>
            All restorations are covered by our 100% satisfaction guarantee
            as described at the time of booking. Pricing quoted online is an
            estimate and may be adjusted after an in-person inspection of
            your vehicle.
          </p>
          <p>
            Questions about these terms? Contact us at {BUSINESS_EMAIL}.
          </p>
        </div>
      </div>
    </section>
  );
}
