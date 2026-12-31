# HKCreative website notes

## Where to edit content
| What | File |
| --- | --- |
| Phone, email, hours, form endpoint | `src/data/contact.ts` |
| Web and social services, process steps | `src/data/services.ts` |
| Packages and prices | `src/data/packages.ts` |
| FAQs | `src/data/faqs.ts` |
| Portfolio projects | `src/data/projects.ts` |
| Portfolio page: top arc, large displays, filters | `src/data/showroom.ts` (words for the large displays are `showcase` in `src/data/projects.ts`) |
| Project stories (the interactive part of each project page) | words and colours in `src/data/stories.ts`, scenes in `src/components/stories` |
| Testimonials (section is hidden while empty) | `src/data/testimonials.ts` |
| About page text and founder photo | `src/app/about/page.tsx` |
| Completed courses (section hidden while empty) | `src/data/learning.ts` |
| Project brand colours and fonts | `src/data/brands.ts` |
| Concept social artwork and templates | `src/components/Campaigns.tsx` |
| Robot speech bubbles / still picture | `src/components/RobotHero.tsx`, `node scripts/capture-robot.mjs` |
| 3D homepage: which projects hang in the hall, the eight services and their wording | `src/data/headquarters.ts`. The scene is in `src/components/hq`. After changing how the opening looks, retake `public/images/hq/*.webp`, the still pictures shown while it loads and when 3D is off |

## Enquiry form
The form on `/contact` posts to `/api/contact`, which checks every field on the server, limits repeat sends and passes the enquiry to Formspree (`FORMSPREE_ENDPOINT`, or the address in `src/app/api/contact/route.ts`). It shows success only when Formspree accepts the enquiry.

Before launch:
1. Send one real test enquiry and check it arrives.
2. In the Formspree dashboard, confirm the notification email and monthly submission limit.
3. Optional: turn on Formspree spam filtering (a honeypot field is already included).

## Opening project websites inside the portfolio
`/portfolio` opens a website in place only if that website allows it. The server reads each site’s security headers and checks again every hour (`src/lib/embeds.ts`), so nothing here needs changing when a site does. Sites that refuse are shown as screenshots with a link. Preview links and your own computer also show screenshots, because the sites allow only the real address.

To let one of your sites open in place, send this header from that site and remove its `X-Frame-Options` header:
`Content-Security-Policy: frame-ancestors 'self' https://www.hkcreativeweb.com`

## Google Search Console
- Sitemap: https://www.hkcreativeweb.com/sitemap.xml (built from the pages in `src/app` and `src/data/projects.ts`; dates are in `src/app/sitemap.ts`).
- Easiest verification: a Domain property, with the TXT record Google gives you added at your domain registrar.
- Alternative: set `GOOGLE_SITE_VERIFICATION` in Vercel to the `content` value of Google's meta tag and redeploy, or put Google's HTML file in `public/`.
- Sharing image: `node scripts/capture-og.mjs` with the site running.

## Optional
`INSTAGRAM_ACCESS_TOKEN` (server environment variable) shows recent Instagram posts on the home page.

## To confirm before launch
- The consultation is free (the site now says so).
- Published prices are still current.
- You can deliver every listed service, including paid advertising and LinkedIn marketing.
- The privacy page matches how you actually handle enquiries.
- RizqShop's description matches what the shop offers now.
