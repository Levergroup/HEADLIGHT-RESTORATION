import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_EMAIL, BUSINESS_NAME } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | ClearBeam Headlight Restoration",
  description: `Read the privacy policy for ${BUSINESS_NAME}, explaining how we collect and use your information.`,
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <section className="section-padding bg-white">
      <div className="container max-w-2xl">
        <h1 className="font-heading text-3xl font-extrabold text-navy">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/70">
          {/* TODO: Replace with real, attorney-reviewed privacy policy before launch */}
          <p>
            {BUSINESS_NAME} collects only the information necessary to
            schedule and complete your headlight restoration appointment,
            including your name, phone number, email address, vehicle
            details, and service location.
          </p>
          <p>
            We do not sell or share your personal information with third
            parties for marketing purposes. Information submitted through
            our booking and contact forms is used solely to communicate
            with you about your appointment and service.
          </p>
          <p>
            If you have questions about this policy or would like your
            information removed from our records, contact us at{" "}
            {BUSINESS_EMAIL}.
          </p>
        </div>
      </div>
    </section>
  );
}
