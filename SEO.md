# SEO, AEO and speed

## How it works

- `npm run build` builds the app, then `scripts/prerender.mjs` writes real HTML for every public page
  (home, states, 51 state pages, 24 city pages, membership, submit an event, about, contact, legal, 404).
  Google, social networks and AI crawlers (ChatGPT, Claude, Perplexity), which often don't run JavaScript,
  see the full content, meta tags and structured data. The app then hydrates in the browser.
- Client-only pages (account, organizer dashboard, login, sign-up, event details, concepts) are served `app.html`
  and are `noindex`.
- Page metadata is set with `useSeo()` in `src/lib/seo.js` (title, description, focus keyword, canonical,
  Open Graph, Twitter card, JSON-LD). Canonicals point to `https://www.theupcomingevents.com`.
- The build also writes `sitemap.xml` (indexable pages only), `robots.txt` (search and AI crawlers allowed)
  and `llms.txt` (plain-language summary of the site for AI assistants).

## Focus keywords

| Page | URL | Focus keyword | Structured data |
| --- | --- | --- | --- |
| Home | `/` | local events near me, things to do near me | WebPage, Organization, WebSite |
| Events by state | `/states` | events by state | CollectionPage + ItemList, BreadcrumbList |
| State | `/states-1/{state}` | events in {State}, things to do in {State} | CollectionPage + ItemList, BreadcrumbList |
| City | `/cities/{city}` | things to do in {City}, events in {City} this week | CollectionPage, BreadcrumbList, FAQPage |
| Membership | `/membership` | local events membership | Service + Offer ($19.99), FAQPage, BreadcrumbList |
| Submit an event | `/event-submission` | submit an event for free | WebPage, BreadcrumbList |
| About | `/about` | local events website | AboutPage, BreadcrumbList |
| Contact | `/contact-us` | contact The Upcoming Events | ContactPage, BreadcrumbList |
| Privacy / Terms | `/privacy-policy`, `/terms-of-use` | – | WebPage |

States without live cities yet are `noindex` and left out of the sitemap until they have events.

## Answer engines (AEO)

- City pages open with a one-sentence answer ("This week in Austin: …") and end with a "Quick answers" FAQ
  (what's on this week, free events, how to see everything, how to list an event), mirrored in FAQPage schema.
- The membership FAQ is in the HTML (not loaded on click) and in FAQPage schema.

## Before launch

- Event listings are sample data, so `SAMPLE_DATA = true` in `src/data/events.js` keeps `schema.org/Event`
  off. Set it to `false` once real listings are connected: each city page then publishes its events as rich results.
- Rebuild daily (Vercel deploy hook + cron) so prerendered "this week" content and the sitemap stay fresh.
- Point the domain at Vercel, then submit `https://www.theupcomingevents.com/sitemap.xml` in Google Search Console
  and Bing Webmaster Tools.
- Replace the hotlinked Wix logo and Pexels photos with files hosted on the site (or an image CDN) for faster loads.

## Speed

- Prerendered HTML paints before JavaScript loads; hero photo preloaded with high priority, 800px on phones,
  1920px on desktop (`rbg()` in `src/data/images.js`).
- Images below the fold are lazy-loaded and async-decoded with width/height to prevent layout shift.
- Only the four font weights in use are loaded; hashed assets are cached for a year (`vercel.json`).
