import Link from "next/link";
import { Phone, MessageSquare, Calendar } from "lucide-react";
import { PHONE_NUMBER_TEL, SMS_NUMBER_TEL } from "@/lib/constants";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-navy/10 bg-white shadow-[0_-4px_16px_-4px_rgba(10,22,40,0.15)] md:hidden">
      <a
        href={`tel:${PHONE_NUMBER_TEL}`}
        className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 border-r border-navy/10 text-xs font-semibold text-navy"
        aria-label="Call us"
      >
        <Phone className="h-5 w-5 text-accent" />
        Call
      </a>
      <a
        href={`sms:${SMS_NUMBER_TEL}`}
        className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 border-r border-navy/10 text-xs font-semibold text-navy"
        aria-label="Text us"
      >
        <MessageSquare className="h-5 w-5 text-accent" />
        Text
      </a>
      <Link
        href="/book"
        className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 bg-gold text-xs font-semibold text-navy"
        aria-label="Book now"
      >
        <Calendar className="h-5 w-5" />
        Book Now
      </Link>
    </div>
  );
}
