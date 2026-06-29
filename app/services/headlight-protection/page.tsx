import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/data/services";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const service = getServiceBySlug("headlight-protection")!;

export const metadata: Metadata = buildMetadata({
  title: "Headlight Protection Package | Ceramic UV Coating | ClearBeam CT",
  description:
    "Upgrade your headlight restoration with a ceramic-grade UV protective coating for multi-year clarity. Available with every mobile restoration in Connecticut.",
  path: "/services/headlight-protection",
});

export default function HeadlightProtectionPage() {
  return (
    <>
      <ServiceDetailTemplate service={service} />
      <ServiceSchema service={service} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Headlight Protection", path: "/services/headlight-protection" },
        ]}
      />
    </>
  );
}
