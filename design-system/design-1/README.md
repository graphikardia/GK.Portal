# Design 1 — Original Graphikardia Site (Preserved Reference)

This folder preserves the **original** Graphikardia design (the "vibe-coded" brutalist
lime-on-black site) so it can be restored or referenced after the professional redesign
("Design 2") went live.

> **Note:** The full original source is also recoverable from git history. This snapshot
> exists as a convenient reference. Some files were re-snapshotted from the live tree at
> the time the redesign began; for the exact original, use git.

## Design 1 — Design Tokens

| Token | Value |
|-------|-------|
| Background (dark) | `#0a0a0a` |
| Background (light) | `#f0ede8` |
| Foreground (dark) | `#f0ede8` |
| Foreground (light) | `#0d0d0d` |
| Accent | `#b9ff66` (neon lime) |
| Accent foreground | `#0a0a0a` |

## Design 1 — Fonts

- Display/Heading: **Clash Display** (Fontshare)
- Body: **Satoshi** (Fontshare)
- Mono: **DM Mono** (Google Fonts)

## Design 1 — Layout & Components

Single-page landing site built with the Next.js App Router:

- `/` — Hero (inline nav + giant typography + stats + marquee) → ProjectGallery (hover video rows) → About (stats + pillars) → Services (accordion) → Footer (CTA + socials)
- Background: fixed 3D wireframe icosahedron (react-three-fiber) + custom cursor + film-grain noise overlay
- Smooth scrolling via Lenis, animations via framer-motion

## How to restore Design 1

1. Copy `components-original/`. `Hero/`, `Work/`, `About/`, `Services/`, `Footer/`
   back into `src/components/`.
2. Restore the original `globals.css` design tokens (lime-on-black, Clash Display,
   Satoshi, DM Mono) and the original `layout.tsx` (inline nav inside Hero, no global
   header).

---

# Design 2 — New Professional Redesign

The live site (this repo) now uses **Design 2**, generated following the
`ui-ux-pro-max` design intelligence skill. See `design-system/graphikardia/MASTER.md`.

## Design 2 — Design Tokens

| Role | Value |
|------|-------|
| Primary | `#EC4899` (pink) |
| Secondary | `#F472B6` |
| CTA/Accent | `#06B6D4` (cyan) |
| Background | `#FDF2F8` |
| Text | `#831843` |
| Heading font | **Archivo** |
| Body font | **Space Grotesk** |

## Design 2 — Improvements over Design 1

- Global, accessible header with real internal links + keyboard-friendly mobile menu
- Dedicated Contact page with an accessible, consent-gated form
- Legal pages: Privacy, Terms, Cookie Policy, Refund Policy
- Custom 404 page
- Accessibility: skip link, visible focus states, `prefers-reduced-motion`,
  semantic landmarks, alt text, keyboard-friendly controls
- Full SEO: sitemap, robots, llms.txt, canonical tags, structured data,
  Open Graph / Twitter images, unique titles & descriptions
- Cookie consent banner
