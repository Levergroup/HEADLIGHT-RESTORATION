import Link from "next/link";
import { Calendar, MessageSquare, Phone } from "lucide-react";
import { PHONE_NUMBER_TEL, SMS_NUMBER_TEL } from "@/lib/constants";

export function FinalCtaBlock() {
  return (
    <section className="section-padding bg-navy text-white">
      <div className="container max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
          You Don&apos;t Have to Drive Another Night With Cloudy Headlights.
        </h2>
        <p className="mt-3 text-white/80">
          Book online in 60 seconds. We&apos;ll handle the rest.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/book"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 font-bold text-navy shadow-card transition-transform hover:scale-105"
          >
            <Calendar className="h-4 w-4" />
            Book Online
          </Link>
          <a
            href={`tel:${PHONE_NUMBER_TEL}`}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            Call Us
          </a>
          <a
            href={`sms:${SMS_NUMBER_TEL}`}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            <MessageSquare className="h-4 w-4" />
            Text Us
          </a>
        </div>
      </div>
    </section>
  );
}
