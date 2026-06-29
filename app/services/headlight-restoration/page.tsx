import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/data/services";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const service = getServiceBySlug("headlight-restoration")!;

export const metadata: Metadata = buildMetadata({
  title: "Headlight Restoration in Connecticut | Starting at $79 | ClearBeam",
  description:
    "Mobile headlight restoration that removes oxidation and yellowing for like-new clarity. Starting at $79, 100% satisfaction guaranteed, anywhere in Connecticut.",
  path: "/services/headlight-restoration",
});

export default function HeadlightRestorationPage() {
  return (
    <>
      <ServiceDetailTemplate service={service} />
      <ServiceSchema service={service} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Headlight Restoration", path: "/services/headlight-restoration" },
        ]}
      />
    </>
  );
}
