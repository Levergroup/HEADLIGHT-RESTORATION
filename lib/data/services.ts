export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  startingPrice: string;
  features: string[];
  icon: "headlight" | "shield" | "truck" | "building";
}

export const services: Service[] = [
  {
    slug: "headlight-restoration",
    name: "Headlight Restoration",
    shortDescription:
      "Complete oxidation removal and multi-stage polishing that restores cloudy, yellowed headlights to like-new clarity.",
    description:
      "Our core service removes years of UV damage, oxidation, and road grime from your headlight lenses using a professional multi-stage wet-sanding and machine-polishing process. Every job includes a premium UV protective coating to keep your headlights clear longer, plus a 100% satisfaction guarantee.",
    startingPrice: "$79",
    features: [
      "Complete oxidation removal",
      "Multi-stage wet sanding",
      "Professional machine polishing",
      "Premium UV protective coating",
      "Before & after photos",
      "100% satisfaction guarantee",
    ],
    icon: "headlight",
  },
  {
    slug: "headlight-protection",
    name: "Headlight Protection Package",
    shortDescription:
      "An upgraded ceramic UV coating that extends clarity for years, not months, applied after every restoration.",
    description:
      "Standard restoration includes a protective coating, but our Headlight Protection Package upgrades that to a professional-grade ceramic UV sealant rated for years of sun and road exposure. It's the single best way to protect your investment and delay the next restoration as long as possible.",
    startingPrice: "$49",
    features: [
      "Ceramic-grade UV coating",
      "Extended clarity (multi-year protection)",
      "Hydrophobic finish repels rain and road film",
      "Applied same visit as your restoration",
    ],
    icon: "shield",
  },
  {
    slug: "fleet-services",
    name: "Fleet Services",
    shortDescription:
      "On-site headlight restoration for company vehicles, work trucks, and rental fleets — scheduled around your operations.",
    description:
      "Keep your entire fleet road-ready and DOT-compliant without losing a single day of uptime. We come to your lot or depot and restore headlights across multiple vehicles in one visit, with flexible scheduling and volume pricing for businesses managing 5 or more vehicles.",
    startingPrice: "Custom quote",
    features: [
      "On-site service at your lot or depot",
      "Volume pricing for 5+ vehicles",
      "Flexible after-hours scheduling",
      "Single invoice for the whole fleet",
      "Helps maintain DOT lighting compliance",
    ],
    icon: "truck",
  },
  {
    slug: "dealership-services",
    name: "Dealership Services",
    shortDescription:
      "Recurring or on-demand headlight restoration for used car lots and dealerships preparing inventory for sale.",
    description:
      "Cloudy headlights make even a well-maintained trade-in look neglected. We partner with dealerships to restore headlights on incoming inventory before it hits the lot, helping vehicles photograph better, sell faster, and command stronger offers.",
    startingPrice: "Custom quote",
    features: [
      "Recurring inventory-prep scheduling",
      "Fast turnaround before vehicles list",
      "Improves photos and curb appeal",
      "Volume pricing available",
      "Helps support higher resale value",
    ],
    icon: "building",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
