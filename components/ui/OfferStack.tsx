import { CheckCircle2 } from "lucide-react";

const INCLUDED_ITEMS = [
  "Complete oxidation removal",
  "Multi-stage sanding & wet sanding",
  "Professional machine polishing",
  "Premium UV protective coating",
  "Before & after photos",
  "100% satisfaction guarantee",
  "Mobile service (we come to you)",
  "Same-day or next-day availability",
];

export function OfferStack() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {INCLUDED_ITEMS.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
          <span className="text-sm font-medium text-ink/80">{item}</span>
        </li>
      ))}
    </ul>
  );
}
