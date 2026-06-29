import { Check, X } from "lucide-react";

const ROWS = [
  { label: "Cost", replacement: "$800–$5,000+", restoration: "Starting at $79" },
  { label: "Wait Time", replacement: "Days / Weeks", restoration: "Same Day" },
  { label: "Comes To You", replacement: false, restoration: true },
  { label: "Results", replacement: "New lens", restoration: "Like-new clarity" },
  { label: "Guarantee", replacement: "Varies", restoration: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto h-5 w-5 text-accent" aria-label="Yes" />
    ) : (
      <X className="mx-auto h-5 w-5 text-ink/30" aria-label="No" />
    );
  }
  return <span>{value}</span>;
}

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-navy/10 shadow-card">
      <table className="w-full min-w-[480px] border-collapse bg-white text-sm">
        <thead>
          <tr className="bg-navy text-white">
            <th className="px-5 py-4 text-left font-heading">&nbsp;</th>
            <th className="px-5 py-4 text-center font-heading font-semibold">
              Replacement
            </th>
            <th className="px-5 py-4 text-center font-heading font-semibold text-gold">
              Our Restoration
            </th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, i) => (
            <tr key={row.label} className={i % 2 === 0 ? "bg-surface" : "bg-white"}>
              <th scope="row" className="px-5 py-4 text-left font-semibold text-navy">
                {row.label}
              </th>
              <td className="px-5 py-4 text-center text-ink/70">
                <Cell value={row.replacement} />
              </td>
              <td className="px-5 py-4 text-center font-semibold text-navy">
                <Cell value={row.restoration} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
