export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readingTime: string;
  content: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-your-car-failed-connecticut-inspection",
    title: "Why Your Car Failed Connecticut Inspection (And How to Fix It)",
    excerpt:
      "Cloudy headlights are one of the most common — and most overlooked — reasons Connecticut vehicles fail emissions and safety inspection. Here's what's actually happening and how to fix it fast.",
    date: "2025-09-08",
    author: "ClearBeam Headlight Restoration",
    readingTime: "6 min read",
    content: [
      {
        type: "p",
        text: "If you just got handed a failed inspection slip in Connecticut and you're staring at it wondering what 'headlight lens condition' even means, you're not alone. Every year, thousands of Connecticut drivers fail their state-mandated vehicle inspection for a problem that has nothing to do with their engine, brakes, or emissions system: cloudy, yellowed headlight lenses.",
      },
      {
        type: "h2",
        text: "What Connecticut Inspectors Are Actually Looking For",
      },
      {
        type: "p",
        text: "Connecticut's vehicle inspection program checks headlight lenses for excessive haze, yellowing, pitting, and UV oxidation that reduces light output below a safe threshold. It's not a cosmetic judgment call — oxidized polycarbonate lenses can block 50–80% of the light your bulbs actually produce, even with brand-new bulbs installed. Inspectors are trained to look for exactly this kind of degradation because it's a measurable safety risk.",
      },
      {
        type: "p",
        text: "The frustrating part for most drivers is that nothing electrical is wrong. New bulbs don't fix it. A new battery doesn't fix it. The problem is sitting right on the surface of the headlight housing itself, and it builds up slowly enough that most people don't notice it until an inspector points it out.",
      },
      {
        type: "h2",
        text: "Why Headlights Cloud Up in the First Place",
      },
      {
        type: "p",
        text: "Modern headlight lenses are made of polycarbonate plastic, not glass. Polycarbonate is lighter and more impact-resistant than glass, but it's also far more vulnerable to UV radiation. Manufacturers apply a thin protective clear-coat on top of the polycarbonate at the factory, but that coating breaks down over 3–7 years depending on sun exposure, climate, and how often the vehicle is parked outdoors.",
      },
      {
        type: "ul",
        items: [
          "UV exposure breaks down the factory clear-coat",
          "Oxidation sets into the exposed polycarbonate underneath",
          "Road salt, sand, and winter grime accelerate the damage in Connecticut specifically",
          "Microscopic pitting scatters light instead of focusing it forward",
        ],
      },
      {
        type: "p",
        text: "Connecticut's climate is particularly hard on headlights. Cold winters mean heavy road salt use, and that salt combines with UV exposure to degrade the clear-coat faster than in milder climates. It's part of why so many CT drivers see noticeable yellowing well before the 5-year mark.",
      },
      {
        type: "h2",
        text: "Your Two Options: Replace or Restore",
      },
      {
        type: "h3",
        text: "Replacement",
      },
      {
        type: "p",
        text: "Replacing a headlight assembly outright typically runs anywhere from $800 to $5,000+ depending on your vehicle, especially if it has integrated LED or adaptive lighting components. You'll also likely be waiting days or weeks for parts, particularly for less common makes and models.",
      },
      {
        type: "h3",
        text: "Restoration",
      },
      {
        type: "p",
        text: "For the vast majority of vehicles, the underlying headlight housing and electronics are completely fine — it's only the outer lens surface that's degraded. Professional restoration removes the damaged layer through wet sanding and machine polishing, then seals the lens with a new UV-protective coating. Done correctly, this restores enough clarity to pass Connecticut inspection and looks like-new in under 90 minutes per vehicle, often for less than $100. Learn more on our ",
      },
      {
        type: "h2",
        text: "What to Do Before Your Re-Inspection",
      },
      {
        type: "p",
        text: "If you've already failed inspection because of headlight lens condition, you typically have a limited window to get the issue corrected and return for a free re-inspection. Don't wait until the last day — book a mobile restoration appointment as soon as possible so you have time on your side if anything needs a second pass.",
      },
      {
        type: "p",
        text: "Our mobile technicians come directly to your home or office anywhere in Connecticut, so you don't need to take time off work or sit in a waiting room. Most restorations are completed same-day or next-day, with before-and-after photos so you can see exactly what changed.",
      },
      {
        type: "p",
        text: "Ready to fix your failed inspection the easy way? Book your mobile headlight restoration online in under a minute and drive into your re-inspection with confidence.",
      },
    ],
  },
  {
    slug: "headlight-restoration-vs-replacement-connecticut-guide",
    title:
      "Headlight Restoration vs Replacement: The Complete Connecticut Driver's Guide",
    excerpt:
      "Should you restore or replace your cloudy headlights? We break down the real costs, timelines, and outcomes so Connecticut drivers can make the right call.",
    date: "2025-09-22",
    author: "ClearBeam Headlight Restoration",
    readingTime: "7 min read",
    content: [
      {
        type: "p",
        text: "Every week, Connecticut drivers ask us the same question: should I restore my cloudy headlights, or just replace them? It's a fair question — and the answer depends on a few specific factors that we'll walk through in detail below.",
      },
      {
        type: "h2",
        text: "Start Here: What's Actually Wrong With Your Headlights?",
      },
      {
        type: "p",
        text: "Before deciding between restoration and replacement, it helps to know what you're actually dealing with. Take a close look at your headlight lenses in daylight.",
      },
      {
        type: "ul",
        items: [
          "Yellow, hazy, or cloudy but the plastic surface is intact → Restoration candidate",
          "Visible cracks, chips, or broken mounting tabs → Replacement candidate",
          "Water intrusion or moisture trapped inside the housing → Replacement candidate",
          "Faded but no physical damage to the housing itself → Restoration candidate",
        ],
      },
      {
        type: "p",
        text: "The good news: roughly 9 out of 10 headlight complaints we see in the field fall into the restoration category. Cloudiness and yellowing are surface-level UV damage, not structural failures — which means they're fixable without replacing the whole assembly.",
      },
      {
        type: "h2",
        text: "Cost Comparison",
      },
      {
        type: "p",
        text: "This is usually the deciding factor for most Connecticut drivers. Replacement headlight assemblies — especially on newer vehicles with integrated LED projectors or adaptive lighting — can run anywhere from $800 to $5,000+ per pair once you factor in parts and labor. Restoration, by comparison, starts at $79 per vehicle and rarely exceeds a few hundred dollars even for heavily oxidized lenses.",
      },
      {
        type: "h2",
        text: "Time Comparison",
      },
      {
        type: "p",
        text: "Replacement parts for less common vehicles can take days or even weeks to arrive, especially for imports or older models where OEM parts are back-ordered. Restoration is a same-visit service — our mobile technicians typically complete a full restoration in 45 to 90 minutes, and you're back on the road the same day.",
      },
      {
        type: "h2",
        text: "Quality of Results",
      },
      {
        type: "p",
        text: "A properly executed restoration — multi-stage wet sanding, machine polishing, and a UV-protective topcoat — produces clarity that's visually indistinguishable from a new lens for most vehicles. The only scenario where replacement clearly wins is when the housing itself is physically compromised.",
      },
      {
        type: "h3",
        text: "What About Resale Value?",
      },
      {
        type: "p",
        text: "If you're prepping a vehicle for sale or trade-in, cloudy headlights are one of the first things buyers notice — and one of the easiest ways to make a well-maintained car look neglected. A quick restoration before listing or appraisal can measurably improve first impressions and negotiating position, at a tiny fraction of what a full detailing package costs.",
      },
      {
        type: "h2",
        text: "The Bottom Line for Connecticut Drivers",
      },
      {
        type: "p",
        text: "Unless your headlight housing is cracked, leaking, or physically broken, restoration is almost always the smarter financial decision — and it comes with the added convenience of mobile service that comes directly to your home or office anywhere in Connecticut.",
      },
      {
        type: "p",
        text: "Curious what your specific vehicle would cost? Get a free quote in about 60 seconds and we'll tell you honestly whether restoration or replacement is the right call for your car.",
      },
    ],
  },
  {
    slug: "how-to-tell-if-your-headlights-are-dangerous",
    title: "How to Tell If Your Headlights Are Dangerous (And What to Do)",
    excerpt:
      "Cloudy headlights aren't just unsightly — they're a real safety hazard. Here's how to know if your visibility has dropped to a dangerous level, and what to do about it.",
    date: "2025-10-03",
    author: "ClearBeam Headlight Restoration",
    readingTime: "5 min read",
    content: [
      {
        type: "p",
        text: "Most drivers don't realize how much their nighttime visibility has degraded until it's pointed out to them — because the change happens gradually, over months and years, not overnight. By the time headlights look noticeably yellow or hazy in daylight, the actual light output at night has often already dropped by 50% or more.",
      },
      {
        type: "h2",
        text: "Warning Signs Your Headlights Have Become a Safety Risk",
      },
      {
        type: "ul",
        items: [
          "Street signs and road markings seem to 'appear suddenly' rather than being visible from a distance",
          "Other drivers flash their lights at you, thinking your high beams are on",
          "You find yourself driving slower at night out of caution",
          "Headlights look yellow, hazy, or cloudy in daylight",
          "Rain or fog seems to make visibility dramatically worse than it should",
        ],
      },
      {
        type: "p",
        text: "If even one of these sounds familiar, it's worth taking seriously. Reduced headlight output doesn't just make driving less comfortable — it directly increases your reaction time to hazards like pedestrians, deer, stopped traffic, and lane departures, especially on Connecticut's many unlit rural and suburban roads.",
      },
      {
        type: "h2",
        text: "Why This Matters More in Connecticut",
      },
      {
        type: "p",
        text: "Connecticut sees a real mix of driving conditions: dense urban commuter corridors, unlit rural roads, coastal fog, and heavy winter weather. Each of those conditions amplifies the danger of degraded headlights. Rain and snow scatter light even more when it's passing through an oxidized, pitted lens surface, compounding an already reduced light output.",
      },
      {
        type: "h3",
        text: "The Numbers Behind the Risk",
      },
      {
        type: "p",
        text: "Independent studies on headlight degradation have found that severely oxidized lenses can transmit as little as 20% of the light that a clear, new lens would allow through — even with the exact same bulb. That's the visibility equivalent of driving with one headlight burned out, except both sides are affected equally, so it's much harder to notice from inside the car.",
      },
      {
        type: "h2",
        text: "What To Do About It",
      },
      {
        type: "p",
        text: "The fix is usually much simpler — and cheaper — than most drivers expect. If your headlight housings are physically intact (no cracks, no water intrusion), a professional restoration can typically bring light transmission back close to factory levels in under 90 minutes, without replacing any parts.",
      },
      {
        type: "ul",
        items: [
          "Inspect your headlights in direct daylight for yellowing or haze",
          "Have a quick pass made over them with your hand — pitting will feel rough, not smooth",
          "If they look cloudy but feel structurally solid, you're almost certainly a restoration candidate",
          "Book a mobile restoration appointment rather than waiting for your next inspection cycle to catch it",
        ],
      },
      {
        type: "p",
        text: "Don't wait for an inspector — or worse, a near-miss on the road — to tell you what your headlights are already telling you. If you've noticed any of the warning signs above, it's worth a free, no-obligation quote to see how quickly and affordably this can be fixed.",
      },
      {
        type: "p",
        text: "Book your mobile headlight restoration today and see — literally — the difference one appointment can make.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
