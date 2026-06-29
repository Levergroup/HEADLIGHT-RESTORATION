import { Star, ShieldCheck, Truck, Users } from "lucide-react";
import { SOCIAL_PROOF } from "@/lib/constants";

const ITEMS = [
  { icon: Users, label: `${SOCIAL_PROOF.reviewCount}+ Connecticut Drivers` },
  { icon: Star, label: "5-Star Rated" },
  { icon: ShieldCheck, label: "Satisfaction Guaranteed" },
  { icon: Truck, label: "Mobile Service Available" },
];

export function SocialProofBar() {
  return (
    <div className="border-y border-navy/5 bg-surface">
      <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4 text-sm font-medium text-navy/80">
        {ITEMS.map((item, i) => (
          <span key={item.label} className="flex items-center gap-2">
            <item.icon className="h-4 w-4 text-accent" aria-hidden="true" />
            {item.label}
            {i < ITEMS.length - 1 && (
              <span className="ml-8 hidden h-4 w-px bg-navy/15 sm:inline-block" aria-hidden="true" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
