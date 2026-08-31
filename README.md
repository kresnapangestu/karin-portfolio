<img src="public/assets/logo-k.png" alt="Layla Roseanne Karin logo" width="56" />

# Karin Portfolio

Portfolio site for **Layla Roseanne Karin** — Social Media & KOL Specialist. Next.js 16 (App Router) + TypeScript + Tailwind v4, built to a fixed design system, not a generic template.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**, **Tailwind CSS v4**
- Fonts via `next/font/google`: **Tangerine** (script display), **Bodoni Moda**, **Instrument Sans**

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. in `.env.local`) to the real deploy domain before shipping — it feeds `metadataBase`, OpenGraph/canonical URLs, `robots.ts`, and `sitemap.ts`. Falls back to `http://localhost:3000`.

## Project structure

```
app/
  data.ts                  content constants (copy, work, results, contact)
  layout.tsx                fonts, metadata, JSON-LD
  page.tsx                  thin composition of organisms
  globals.css                design tokens, keyframes, base styles
  opengraph-image.tsx        generated OG image (next/og)
  robots.ts / sitemap.ts     SEO file conventions
  components/
    atoms/                   Button, Tag, TextLink, SectionHeading, Reveal, focusRing
    molecules/                FactRow, WorkCard, PracticeCard, MetricStat, ContactRow
    organisms/                 SiteHeader, Hero, Positioning, Practices, SelectedWork,
                                CaseStudy, BrandsCreators, Results, Testimonial, SiteFooter
docs/
  karin-design-system.md    full design spec — read before touching UI
  reference/index.html       flattened static build of the design canvas (visual truth)
public/
  assets/                     logo-k, favicon-k, hero-wash, karin-portrait
  fonts/Tangerine-Regular.ttf  local copy for opengraph-image.tsx (next/og needs raw bytes)
```

## Content status

Positioning copy, work-tile brands/metrics, the case study, results metrics, and the testimonial are placeholders written to spec, not client-verified facts. See `docs/karin-design-system.md` for what's still pending real content.

## Notes

- Motion (entrance animation, scroll-reveal, `@view-transition`) respects `prefers-reduced-motion` throughout.
