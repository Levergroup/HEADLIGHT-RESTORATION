import type { Metadata } from "next";
import { CheckCircle2, Mail, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  BUSINESS_EMAIL,
  CALENDLY_URL,
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_TEL,
  SMS_NUMBER_TEL,
} from "@/lib/constants";
import { BookingForm } from "@/components/ui/BookingForm";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = buildMetadata({
  title: "Book Your Headlight Restoration | ClearBeam Connecticut",
  description:
    "Book your mobile headlight restoration appointment online in under a minute. We come to your home or office anywhere in Connecticut.",
  path: "/book",
});

const EXPECTATIONS = [
  "We confirm your appointment same day",
  "Our mobile technician comes to you",
  "Most restorations take 45–90 minutes",
  "Before & after photos included",
];

export default function BookPage() {
  return (
    <>
      <section className="bg-navy py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Book Your Headlight Restoration
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Choose a time below, or fill out the quick form and we&apos;ll
            confirm your appointment by phone or text.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy">
              What to Expect
            </h2>
            <ul className="mt-5 space-y-3">
              {EXPECTATIONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 rounded-2xl border border-navy/10 bg-surface p-6">
              <h3 className="font-heading text-base font-bold text-navy">
                Prefer to Talk First?
              </h3>
              <a
                href={`tel:${PHONE_NUMBER_TEL}`}
                className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy"
              >
                <Phone className="h-4 w-4 text-accent" /> Call {PHONE_NUMBER_DISPLAY}
              </a>
              <a
                href={`sms:${SMS_NUMBER_TEL}`}
                className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy"
              >
                <MessageSquare className="h-4 w-4 text-accent" /> Text Us
              </a>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy"
              >
                <Mail className="h-4 w-4 text-accent" /> {BUSINESS_EMAIL}
              </a>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-gold/10 p-5 text-sm text-navy">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p>
                Every restoration is backed by our 100% satisfaction
                guarantee — if you&apos;re not happy, we make it right.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="overflow-hidden rounded-2xl border border-navy/10 shadow-card">
              {/* TODO: Replace with real Calendly embed URL */}
              <iframe
                src={CALENDLY_URL}
                title="Schedule your headlight restoration appointment"
                className="h-[700px] w-full"
                loading="lazy"
              />
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy">
                Or Request an Appointment Below
              </h2>
              <p className="mt-1 text-sm text-ink/60">
                Can&apos;t find a time that works? Send us your details and
                we&apos;ll reach out to schedule directly.
              </p>
              <div className="mt-5">
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Book", path: "/book" }]} />
    </>
  );
}
