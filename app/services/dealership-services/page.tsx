import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/data/services";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const service = getServiceBySlug("dealership-services")!;

export const metadata: Metadata = buildMetadata({
  title: "Dealership Headlight Restoration Services | Connecticut | ClearBeam",
  description:
    "Inventory-prep headlight restoration for Connecticut used car dealerships. Faster turnaround, better photos, and stronger resale value for every vehicle.",
  path: "/services/dealership-services",
});

export default function DealershipServicesPage() {
  return (
    <>
      <ServiceDetailTemplate service={service} />
      <ServiceSchema service={service} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Dealership Services", path: "/services/dealership-services" },
        ]}
      />
    </>
  );
}
