import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { services } from "@/lib/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = buildMetadata({
  title: "Headlight Restoration Services in Connecticut | ClearBeam",
  description:
    "Explore our full lineup of mobile headlight services in Connecticut: restoration, UV protection, fleet services, and dealership inventory prep.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Mobile headlight restoration and protection for individual
            drivers, fleets, and dealerships across Connecticut.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
    </>
  );
}
