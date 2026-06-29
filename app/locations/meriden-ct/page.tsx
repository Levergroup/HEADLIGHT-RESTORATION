import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";
import { getCityBySlug } from "@/lib/data/cities";
import { LocationPageTemplate } from "@/components/sections/LocationPageTemplate";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const city = getCityBySlug("meriden-ct")!;

export const metadata: Metadata = buildMetadata({
  title: `Headlight Restoration in Meriden, CT | ClearBeam`,
  description: `Mobile headlight restoration in Meriden, Connecticut. We come to your home or office. Starting at $79, 100% satisfaction guaranteed.`,
  path: "/locations/meriden-ct",
});

export default function MeridenPage() {
  if (!city) return notFound();

  return (
    <>
      <LocationPageTemplate city={city} />
      <LocalBusinessSchema cityName={city.name} url={`${SITE_URL}/locations/meriden-ct`} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: "Meriden, CT", path: "/locations/meriden-ct" },
        ]}
      />
    </>
  );
}
