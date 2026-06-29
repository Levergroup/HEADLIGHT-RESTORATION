export interface Review {
  name: string;
  city: string;
  vehicle: string;
  rating: number;
  quote: string;
}

export const reviews: Review[] = [
  {
    name: "Mike D.",
    city: "Waterbury, CT",
    vehicle: "2016 Honda Accord",
    rating: 5,
    quote:
      "I couldn't believe the difference. My headlights looked brand new and the whole thing took less than an hour in my own driveway. Driving at night feels completely different now.",
  },
  {
    name: "Sarah T.",
    city: "Hartford, CT",
    vehicle: "2018 Toyota RAV4",
    rating: 5,
    quote:
      "Was quoted $1,200 for replacement headlight assemblies at the dealership. Paid a fraction of that for restoration and they look just as clear. Wish I'd known about this sooner.",
  },
  {
    name: "James O.",
    city: "New Haven, CT",
    vehicle: "2015 Ford F-150",
    rating: 5,
    quote:
      "Super professional, showed up on time, and walked me through the before-and-after photos. My truck looks 5 years younger just from the headlights alone.",
  },
  {
    name: "Linda R.",
    city: "Stamford, CT",
    vehicle: "2017 BMW 3 Series",
    rating: 5,
    quote:
      "I was nervous about anyone touching my car's lenses, but the results speak for themselves. Crystal clear, no scratches, and the mobile service made it effortless.",
  },
  {
    name: "Carlos M.",
    city: "Norwalk, CT",
    vehicle: "2014 Subaru Outback",
    rating: 5,
    quote:
      "Failed my CT emissions/safety check because of hazy headlights. They came out the next day, fixed it, and I passed re-inspection with zero issues.",
  },
  {
    name: "Patricia W.",
    city: "Bridgeport, CT",
    vehicle: "2019 Jeep Grand Cherokee",
    rating: 5,
    quote:
      "Booked online in under a minute, got a confirmation text same day, and the technician was friendly and fast. Highly recommend to anyone on the fence.",
  },
];
