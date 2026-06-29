import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS_EMAIL, PHONE_NUMBER_DISPLAY, PHONE_NUMBER_TEL } from "@/lib/constants";
import { ContactForm } from "@/components/ui/ContactForm";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | ClearBeam Headlight Restoration Connecticut",
  description:
    "Get in touch with ClearBeam for mobile headlight restoration anywhere in Connecticut. Call, text, email, or send us a message online.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Questions about pricing, scheduling, or your vehicle? We&apos;re
            here to help.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <a
              href={`tel:${PHONE_NUMBER_TEL}`}
              className="flex min-h-[44px] items-center gap-3 rounded-xl border border-navy/10 bg-surface p-5 text-sm font-semibold text-navy"
            >
              <Phone className="h-5 w-5 text-accent" /> {PHONE_NUMBER_DISPLAY}
            </a>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="flex min-h-[44px] items-center gap-3 rounded-xl border border-navy/10 bg-surface p-5 text-sm font-semibold text-navy"
            >
              <Mail className="h-5 w-5 text-accent" /> {BUSINESS_EMAIL}
            </a>
            <div className="flex min-h-[44px] items-center gap-3 rounded-xl border border-navy/10 bg-surface p-5 text-sm font-semibold text-navy">
              <MapPin className="h-5 w-5 text-accent" /> Mobile service across all of Connecticut
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy">Send a Message</h2>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
    </>
  );
}
