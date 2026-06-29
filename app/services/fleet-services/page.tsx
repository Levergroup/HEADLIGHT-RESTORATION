import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/data/services";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const service = getServiceBySlug("fleet-services")!;

export const metadata: Metadata = buildMetadata({
  title: "Fleet Headlight Restoration Services in Connecticut | ClearBeam",
  description:
    "On-site mobile headlight restoration for company fleets and work trucks across Connecticut. Volume pricing and flexible scheduling for 5+ vehicles.",
  path: "/services/fleet-services",
});

export default function FleetServicesPage() {
  return (
    <>
      <ServiceDetailTemplate service={service} />
      <ServiceSchema service={service} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Fleet Services", path: "/services/fleet-services" },
        ]}
      />
    </>
  );
}
