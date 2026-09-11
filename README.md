# Graphikardia — portfolio & agency site

Source for the Graphikardia studio website (https://graphikardia.com). A web design and
digital marketing studio in Bangalore, India.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS v4 with CSS-custom-property design tokens
- Self-hosted fonts via `next/font` (Inter + Newsreader)
- No analytics, no advertising, no third-party scripts — fonts and assets are served
  from this domain

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint check

## Structure

- `src/app` — App Router pages (home, about, work, case-studies, contact) and legal
  pages (privacy, terms, cookies, refund)
- `src/components/new` — shared components (header, footer, contact form, reels gallery,
  growth chart, breadcrumbs, cookie banner)
- `src/data/instagram.ts` — Instagram reel/post gallery data and metrics
- `public/llms.txt` — machine-readable site summary for LLMs
- Metadata, sitemap, robots, manifest, and favicon files under `src/app`

## Domain & SEO

- Canonical domain: `https://graphikardia.com` (set as `metadataBase`)
- Unique titles, meta descriptions, and canonical tags per page
- `sitemap.ts`, `robots.ts`, Open Graph + Twitter share images, JSON-LD
  (Organization, WebSite, BreadcrumbList)
- Custom 404 page at `src/app/not-found.tsx`

## Data & privacy posture

- Contact form opens the visitor's email app (mailto) — no server-side storage
- The site sets no analytics or advertising cookies; only a local-storage flag for the
  cookie notice
- Meter info for the growth chart and Instagram metrics is gathered from public
  account data