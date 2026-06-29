import { ComparisonTable } from "@/components/ui/ComparisonTable";

export function ComparisonSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <h2 className="mx-auto max-w-2xl text-balance text-center font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          Why Restoration Beats Replacement
        </h2>
        <div className="mx-auto mt-10 max-w-3xl">
          <ComparisonTable />
        </div>
      </div>
    </section>
  );
}
