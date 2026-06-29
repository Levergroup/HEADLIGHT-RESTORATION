import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";
import { getCityBySlug } from "@/lib/data/cities";
import { LocationPageTemplate } from "@/components/sections/LocationPageTemplate";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

const city = getCityBySlug("new-haven-ct")!;

export const metadata: Metadata = buildMetadata({
  title: `Headlight Restoration in New Haven, CT | ClearBeam`,
  description: `Mobile headlight restoration in New Haven, Connecticut. We come to your home or office. Starting at $79, 100% satisfaction guaranteed.`,
  path: "/locations/new-haven-ct",
});

export default function NewHavenPage() {
  if (!city) return notFound();

  return (
    <>
      <LocationPageTemplate city={city} />
      <LocalBusinessSchema cityName={city.name} url={`${SITE_URL}/locations/new-haven-ct`} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: "New Haven, CT", path: "/locations/new-haven-ct" },
        ]}
      />
    </>
  );
}
