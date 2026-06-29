import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";
import { getCityBySlug } from "@/lib/data/cities";
import { LocationPageTemplate } from "@/components/sections/LocationPageTemplate";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const city = getCityBySlug("middletown-ct")!;

export const metadata: Metadata = buildMetadata({
  title: `Headlight Restoration in Middletown, CT | ClearBeam`,
  description: `Mobile headlight restoration in Middletown, Connecticut. We come to your home or office. Starting at $79, 100% satisfaction guaranteed.`,
  path: "/locations/middletown-ct",
});

export default function MiddletownPage() {
  if (!city) return notFound();

  return (
    <>
      <LocationPageTemplate city={city} />
      <LocalBusinessSchema cityName={city.name} url={`${SITE_URL}/locations/middletown-ct`} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: "Middletown, CT", path: "/locations/middletown-ct" },
        ]}
      />
    </>
  );
}
