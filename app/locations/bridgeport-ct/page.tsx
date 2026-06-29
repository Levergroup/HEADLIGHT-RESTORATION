import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";
import { getCityBySlug } from "@/lib/data/cities";
import { LocationPageTemplate } from "@/components/sections/LocationPageTemplate";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const city = getCityBySlug("bridgeport-ct")!;

export const metadata: Metadata = buildMetadata({
  title: `Headlight Restoration in Bridgeport, CT | ClearBeam`,
  description: `Mobile headlight restoration in Bridgeport, Connecticut. We come to your home or office. Starting at $79, 100% satisfaction guaranteed.`,
  path: "/locations/bridgeport-ct",
});

export default function BridgeportPage() {
  if (!city) return notFound();

  return (
    <>
      <LocationPageTemplate city={city} />
      <LocalBusinessSchema cityName={city.name} url={`${SITE_URL}/locations/bridgeport-ct`} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: "Bridgeport, CT", path: "/locations/bridgeport-ct" },
        ]}
      />
    </>
  );
}
