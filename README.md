# The Upcoming Events – website (design review build)

React + Vite site built from the *UX/SEO Blueprint (Draft v1)*. Deploys to Vercel on every push to `main`.

```
npm install
npm run dev      # local dev server
npm run build    # production build
```

## Pages

| Page | URL |
|---|---|
| Home | `/` |
| Explore Events (all states) | `/states` |
| State pages (50 + DC) | `/states-1/[state]` |
| City pages | `/cities/[city]` – 5 featured events public, full list + date calendar + filters for members |
| Event detail (members only) | `/events/[id]` |
| Membership | `/membership` |
| Log in / Sign up | `/login`, `/signup` |
| Member account (favourite categories, membership) | `/account` |
| Add Your Event (organizer account required) | `/event-submission` |
| Organizer – my events | `/organizer` |
| About | `/about` |
| Contact | `/contact-us` |
| Privacy Policy / Terms of Use (draft text) | `/privacy-policy`, `/terms-of-use` |

Old Wix URLs `/blank` and `/about-3` 301-redirect to `/membership` and `/about` (`vercel.json`).

## What is placeholder in this build

- **Events and cities are sample data** (`src/data/`), generated for 24 cities. Real data comes from the Wix export.
- **Accounts, payments and form submissions are stored in the browser (localStorage)** so flows can be clicked through. "Unlock full access" simulates the Authorize.net pay link.
- **Images** are free Pexels photos loaded from the Pexels CDN. The **logo** is hotlinked from the current Wix site until the client sends the vector file.
- Legal pages contain draft text for the client's legal advisor.

## Before launch

- Backend: database, real auth, Authorize.net pay link with yearly renewal, admin for featured events and approvals, email capture storage.
- SEO: city/state pages must be pre-rendered (SSR/SSG) so Google sees the events as text; map every Wix URL.
- Analytics: sign-ups, logins, featured-event clicks, submissions.
