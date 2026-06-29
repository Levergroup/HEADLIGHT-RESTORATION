import { JsonLd } from "./JsonLd";
import { BUSINESS_NAME, SITE_URL } from "@/lib/constants";
import type { Service } from "@/lib/data/services";

export function ServiceSchema({ service }: { service: Service }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "State",
      name: "Connecticut",
    },
    url: `${SITE_URL}/services/${service.slug}`,
  };

  return <JsonLd data={data} />;
}
