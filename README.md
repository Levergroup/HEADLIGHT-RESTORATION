# ClearBeam Headlight Restoration

Marketing website for ClearBeam Headlight Restoration, a mobile headlight
restoration service serving Connecticut. Built with Next.js 14 (App Router),
TypeScript, and Tailwind CSS.

## Running Locally

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

To verify a production build:

```bash
npm run build
npm run start
```

## TODO: Placeholders to Replace Before Launch

All placeholder values are marked with `// TODO:` (or `{/* TODO: */}`)
comments in the source. Search the repo for `TODO` to find every instance.
The main ones:

| Placeholder | File(s) | Notes |
| --- | --- | --- |
| Business name | `lib/constants.ts`, `public/llms.txt`, `public/llms-full.txt` | Currently "ClearBeam Headlight Restoration" |
| Phone number | `lib/constants.ts` (`PHONE_NUMBER_DISPLAY`, `PHONE_NUMBER_TEL`), `public/llms.txt`, `public/llms-full.txt` | Update both the display string and the `tel:`-formatted version |
| SMS number | `lib/constants.ts` (`SMS_NUMBER_TEL`) | Update if different from the phone number |
| Email address | `lib/constants.ts` (`BUSINESS_EMAIL`), `public/llms.txt`, `public/llms-full.txt` | |
| Domain / Site URL | `lib/constants.ts` (`DOMAIN`, `SITE_URL`), `public/llms.txt`, `public/llms-full.txt` | Used for canonical URLs, OG tags, sitemap, JSON-LD |
| Calendly URL | `lib/constants.ts` (`CALENDLY_URL`), `app/book/page.tsx` | Swap in the real Calendly scheduling page embed URL |
| Business address | `lib/constants.ts` (`ADDRESS`) | Used in LocalBusiness JSON-LD |
| Lead notification integration | `app/api/contact/route.ts`, `app/api/mcp/route.ts` | Currently just logs submissions to the console — wire up a real email/CRM/SMS provider (e.g. Resend, SendGrid, Twilio) |
| Before/after photos | `components/sections/BeforeAfterGallery.tsx`, `public/images/*.svg` | Placeholder SVG graphics are used for all vehicle before/after images — replace with real photography |
| Privacy Policy copy | `app/privacy-policy/page.tsx` | Stub copy — needs an attorney-reviewed policy before launch |
| Terms of Service copy | `app/terms/page.tsx` | Stub copy — needs an attorney-reviewed policy before launch |

## How to Add a New City/Location Page

Location pages live at `app/locations/<city-slug>/page.tsx` (e.g.
`app/locations/hartford-ct/page.tsx`), not as a dynamic `[slug]` route, so
each one is a real static route.

1. Add a new entry to the `cities` array in `lib/data/cities.ts`:
   ```ts
   {
     slug: "new-city-ct",
     name: "New City",
     county: "Some County",
     population: "50,000",
     blurb: "A short, unique sentence about the city relevant to headlight restoration.",
     landmarks: ["Landmark One", "Landmark Two", "Landmark Three"],
   }
   ```
2. Create `app/locations/new-city-ct/page.tsx`, copying the structure of an
   existing city page (e.g. `app/locations/hartford-ct/page.tsx`), and update
   the slug used to call `getCityBySlug("new-city-ct")`.
3. The page automatically picks up the shared `LocationPageTemplate`,
   `LocalBusinessSchema`, and `BreadcrumbSchema`, and `getNearbyCities()` will
   start linking to/from it.
4. The new route is picked up automatically by `app/sitemap.ts` and
   `app/locations/page.tsx` (the locations overview grid) since both read
   from the `cities` array.

If a town doesn't warrant a dedicated page yet, just add its name to the
`additionalServiceAreaCities` array in `lib/data/cities.ts` instead — it will
show up in the "also served" list on `/locations`.

## How to Add a New Blog Post

Blog posts are data-driven and rendered through a single dynamic route at
`app/blog/[slug]/page.tsx`.

1. Open `lib/data/blog.ts` and add a new entry to the `blogPosts` array:
   ```ts
   {
     slug: "your-post-slug",
     title: "Your Post Title",
     excerpt: "A one-sentence summary used on the blog index and in meta descriptions.",
     date: "2025-01-01",
     readingTime: "5 min read",
     content: [
       { type: "p", text: "Opening paragraph..." },
       { type: "h2", text: "A Section Heading" },
       { type: "p", text: "More body copy..." },
       { type: "ul", items: ["Point one", "Point two", "Point three"] },
     ],
   }
   ```
2. That's it — no new files are needed. `app/blog/[slug]/page.tsx` calls
   `generateStaticParams()` from `blogPosts`, so the new post is statically
   generated automatically, picked up by `app/blog/page.tsx` (the index),
   `app/sitemap.ts`, and gets a `BlogPosting` JSON-LD schema for free.
3. Supported `content` block types are `h2`, `h3`, `p`, and `ul` (see the
   `BlogBlock` type in `lib/data/blog.ts`).

## Project Structure

- `app/` — Routes (App Router), including API routes under `app/api/`
- `components/layout/` — Header, footer, mobile menu, sticky mobile call bar
- `components/sections/` — Page-section components (hero, FAQ, reviews, etc.) and shared page templates
- `components/ui/` — Smaller reusable UI primitives
- `components/seo/` — JSON-LD structured data components
- `lib/data/` — Static content (cities, services, FAQs, reviews, blog posts)
- `lib/constants.ts` — Business info placeholders (see TODO table above)
- `lib/seo.ts` — Shared `buildMetadata()` helper used by every page
- `public/llms.txt` / `public/llms-full.txt` — AI-crawler-readable business summaries
- `app/api/mcp/route.ts` — Machine-readable tool-call API for AI agents (`get_services`, `get_pricing`, `get_locations`, `get_faqs`, `submit_quote_request`)
