import { JsonLd } from "./JsonLd";
import {
  ADDRESS,
  BUSINESS_NAME,
  PHONE_NUMBER_TEL,
  SITE_URL,
  SOCIAL_PROOF,
} from "@/lib/constants";

interface LocalBusinessSchemaProps {
  cityName?: string;
  url?: string;
}

export function LocalBusinessSchema({ cityName, url }: LocalBusinessSchemaProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS_NAME,
    image: `${SITE_URL}/api/og`,
    url: url ?? SITE_URL,
    telephone: PHONE_NUMBER_TEL,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.streetAddress,
      addressLocality: cityName ?? ADDRESS.city,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    areaServed: {
      "@type": "State",
      name: "Connecticut",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SOCIAL_PROOF.rating,
      reviewCount: SOCIAL_PROOF.reviewCount,
    },
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Mobile Headlight Restoration",
      },
    },
  };

  return <JsonLd data={data} />;
}
