export interface City {
  slug: string;
  name: string;
  county: string;
  population: string;
  blurb: string;
  landmarks: string[];
}

export const cities: City[] = [
  {
    slug: "waterbury-ct",
    name: "Waterbury",
    county: "New Haven County",
    population: "114,000",
    blurb:
      "Connecticut's fifth-largest city, where commuters on I-84 and Route 8 rely on clear headlights through long winter nights.",
    landmarks: ["Brass Mill Center", "Library Park", "Hamilton Park"],
  },
  {
    slug: "hartford-ct",
    name: "Hartford",
    county: "Hartford County",
    population: "121,000",
    blurb:
      "The capital city's dense commuter traffic on I-91 and I-84 means cloudy headlights put drivers at risk every single night.",
    landmarks: ["State Capitol", "Bushnell Park", "XL Center"],
  },
  {
    slug: "new-haven-ct",
    name: "New Haven",
    county: "New Haven County",
    population: "135,000",
    blurb:
      "Home to Yale and a busy I-95 corridor, where coastal salt air accelerates headlight oxidation faster than inland towns.",
    landmarks: ["Yale University", "East Rock Park", "Long Wharf"],
  },
  {
    slug: "bridgeport-ct",
    name: "Bridgeport",
    county: "Fairfield County",
    population: "148,000",
    blurb:
      "Connecticut's largest city and a coastal hub where salt air and highway grime cloud headlights faster than almost anywhere in the state.",
    landmarks: ["Seaside Park", "Captain's Cove", "Beardsley Zoo"],
  },
  {
    slug: "stamford-ct",
    name: "Stamford",
    county: "Fairfield County",
    population: "135,000",
    blurb:
      "A fast-growing business hub on the Merritt Parkway and I-95, where professionals need their vehicles looking sharp and seeing clearly.",
    landmarks: ["Mill River Park", "Downtown Stamford", "Cove Island Park"],
  },
  {
    slug: "norwalk-ct",
    name: "Norwalk",
    county: "Fairfield County",
    population: "91,000",
    blurb:
      "A coastal commuter city where harsh sun and salt spray off the Long Island Sound take a heavy toll on plastic headlight lenses.",
    landmarks: ["SoNo", "Calf Pasture Beach", "The Maritime Aquarium"],
  },
  {
    slug: "danbury-ct",
    name: "Danbury",
    county: "Fairfield County",
    population: "86,000",
    blurb:
      "Tucked in the hills near the New York border, Danbury drivers deal with foggy mornings and winding rural roads that demand maximum visibility.",
    landmarks: ["Danbury Fair Mall", "Candlewood Lake", "Tarrywile Park"],
  },
  {
    slug: "meriden-ct",
    name: "Meriden",
    county: "New Haven County",
    population: "60,000",
    blurb:
      "Centrally located between Hartford and New Haven, Meriden commuters spend hours on I-91 where visibility matters most.",
    landmarks: ["Hubbard Park", "Meriden Green", "Castle Craig"],
  },
  {
    slug: "middletown-ct",
    name: "Middletown",
    county: "Middlesex County",
    population: "47,000",
    blurb:
      "A riverside college town on the Connecticut River where Wesleyan students and longtime residents alike count on safe, clear nighttime driving.",
    landmarks: ["Wesleyan University", "Harbor Park", "Main Street"],
  },
  {
    slug: "naugatuck-ct",
    name: "Naugatuck",
    county: "New Haven County",
    population: "32,000",
    blurb:
      "A tight-knit Naugatuck Valley borough where neighbors trust local, mobile service over driving across town for headlight repairs.",
    landmarks: ["Naugatuck River Greenway", "Hop Brook Lake", "Downtown Naugatuck"],
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export function getNearbyCities(slug: string, count = 3): City[] {
  const others = cities.filter((c) => c.slug !== slug);
  const startIndex = cities.findIndex((c) => c.slug === slug);
  const rotated = [
    ...others.slice(startIndex % others.length),
    ...others.slice(0, startIndex % others.length),
  ];
  return rotated.slice(0, count);
}

// Additional CT cities for the homepage service-area tag grid (not all have dedicated pages yet)
export const additionalServiceAreaCities = [
  "West Hartford",
  "Manchester",
  "Milford",
  "Stratford",
  "East Hartford",
  "Greenwich",
  "Hamden",
  "Enfield",
  "Wallingford",
  "Southington",
  "Shelton",
  "Torrington",
  "New Britain",
  "Trumbull",
  "Glastonbury",
  "Newington",
  "Cheshire",
  "Vernon",
  "Windsor",
  "Branford",
];
