import type { Metadata } from "next";
import { BUSINESS_NAME, SITE_URL } from "./constants";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  ogTitle,
  image,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonical = `${SITE_URL}${path}`;
  const ogImage =
    image ??
    `${SITE_URL}/api/og?title=${encodeURIComponent(ogTitle ?? title)}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: ogTitle ?? title,
      description,
      url: canonical,
      siteName: BUSINESS_NAME,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
