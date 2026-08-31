# Layla Roseanne Karin — Portfolio Site

## Design DNA, Design System & Web Direction

> Source: `karin_portofolio.pdf` (1 page, A4 landscape cover) plus the client's calligraphic **K** mark and the **Tangerine** display typeface (Google Fonts, SIL Open Font License). The PDF supplies name, three role labels, one portrait and a visual language. All body copy, case studies and metrics below are structural placeholders and must be replaced with real content.
>
> Built reference: `Karin Portfolio Landing.dc.html` (Omelette project "Portfolio landing design system"). That file is the visual source of truth; this doc records its rules.

---

## 0. Extracted Design DNA

**Composition**

- Three role labels justified edge-to-edge across the top — the page's only structural device.
- Subject centered, cropped hard by the bottom frame, no container, no drop shadow.
- Wordmark pair sharing one baseline at ~80% height: name flush left, `PORTFOLIO` flush right.
- ~60% of the canvas is empty. Whitespace is the layout, not the leftover.

**Color** (sampled)

- Base: pure white → warm off-white `#F7F5F1`
- Soft blurred wash: blush `#FAD9DD` (center-left) → cream → sage `#D2E3C3` (right). No hard edges anywhere.
- Photography carries all real saturation: sand `#CFAD90`, cocoa `#96674F`, rose `#B85E55`.
- Text is warm gray `#6F6F6F` — never black. Contrast is intentionally low.

**Typography**

- Two registers: small **bold compact serif** for role labels; large **light high-contrast display serif** for name and `PORTFOLIO`.
- Zero body copy. Zero sans in the source.
- **Web override:** the display register is now the calligraphic Google Font **Tangerine**. Because the letterforms already carry the expression, display type is set in **sentence case with near-zero tracking**, not tracked caps. Tracking is no longer the expressive variable; the script is.

**Motifs to carry forward**: full-bleed soft wash · subject cropped by the frame · justified triad · shared baseline pairs · wide tracking · total absence of boxes, rules, borders and shadows.

**Character**: soft-luxury beauty/lifestyle editorial. Calm, feminine, personal, Indonesian creator-economy adjacent. Not corporate. Not experimental.

---

## 1. Design Direction

**Concept — "Quiet masthead."** The site behaves like an editorial title page that keeps unfolding. The masthead triad from the PDF becomes the site's actual navigation grammar, and every section is set as a spread: generous margins, flush-left text, flush-right meta, nothing boxed.

**Where boldness is spent (one place only):** the hero — full-bleed wash, name at display scale with wide tracking, portrait cropped by the fold. Everything after it is deliberately quiet: white paper, black-ish text, unframed images.

**Three rules that govern every decision**

1. **The wash appears once.** Hero only, plus one faint echo in the contact block. Never on cards, never as decoration.
2. **No containers.** No borders, no shadows, no rounded cards. Hierarchy comes from scale, space and alignment.
3. **Photography is the only saturated element on the page.** If a section has no image, it is white and typographic.

**Explicitly avoided:** terracotta-on-cream AI house style, tracked-caps eyebrow labels above every heading, `01 / 02 / 03` markers on non-sequential content, identical rounded cards with soft grey shadows, arrows appended to link text, glassmorphism.

---

## 2. Design System

### 2.1 Color tokens

```css
:root {
  /* surfaces */
  --paper: #ffffff; /* default page */
  --paper-warm: #f7f5f1; /* alternating sections, image backdrops */
  --paper-tint: #fbf8f5; /* input fields, subtle blocks */

  /* ink */
  --ink: #2e2b28; /* headings + body — 14.07:1 on white */
  --ink-muted: #6f6b66; /* meta, captions, nav idle — 5.29:1 on white */
  --ink-invert: #faf8f5; /* text on cocoa */

  /* wash (decorative only, never behind small text) */
  --blush: #fad9dd;
  --blush-deep: #e9b9bf;
  --sage: #d2e3c3;
  --sage-deep: #b4cba0;

  /* photographic neutrals */
  --sand: #cfad90; /* hairlines, dividers at 40% alpha */
  --cocoa: #6b4a3a; /* primary button fill, footer — white on it = 7.88:1 */

  /* single accent */
  --rose: #a64e48; /* links, active nav, key metrics — 5.52:1 on white */

  --line: #e8e2da; /* the only permitted hairline */
}
```

**Semantic usage**

| Token                | Use                                                  | Never                                          |
| -------------------- | ---------------------------------------------------- | ---------------------------------------------- |
| `--paper`            | default section background                           | —                                              |
| `--paper-warm`       | every second section, image backdrops                | large flat blocks below the fold               |
| `--ink`              | all headings, all body text                          | as a "black" — it is warm grey-brown by design |
| `--ink-muted`        | captions, role meta, idle nav, form labels           | on `--blush` (4.04:1, fails AA)                |
| `--blush` / `--sage` | hero wash, metric band, tag fills                    | card backgrounds, hover states, icons          |
| `--rose`             | links, active nav underline, headline metric numbers | on `--blush` (4.21:1); as a fill               |
| `--cocoa`            | primary button, footer surface                       | body text                                      |

**The wash — one token, one job**

```css
--wash-hero:
  radial-gradient(58% 78% at 26% 46%, var(--blush) 0%, transparent 62%),
  radial-gradient(54% 74% at 82% 38%, var(--sage) 0%, transparent 64%),
  linear-gradient(180deg, #ffffff 0%, var(--paper-warm) 100%);
```

Apply to the hero container only. Contact block uses the same at `opacity: .45`.

### 2.2 Typography

Two families, both distinct, both faithful to the PDF's registers.

| Role                                                                 | Family              | Weight    | Case          | Tracking | Line-height |
| -------------------------------------------------------------------- | ------------------- | --------- | ------------- | -------- | ----------- |
| Display (name, section titles, metrics, pull quote, footer wordmark) | **Tangerine**       | 400       | Sentence case | `0.01em` | `1.02`      |
| Label (role triad, practice titles, brand list, table values)        | **Bodoni Moda**     | 700       | Title Case    | `0.02em` | `1.2`       |
| Body / UI (paragraphs, nav, buttons, forms)                          | **Instrument Sans** | 400 / 500 | Sentence case | `0`      | `1.65`      |

Loaded via `next/font/google` (self-hosted at build, weight 400 only). The `opengraph-image.tsx` route reads its own copy at `public/fonts/Tangerine-Regular.ttf` directly, since `next/og` needs raw font bytes rather than a `next/font` handle.

**Three families, and the reason.** Tangerine (Google Font, SIL Open Font License) carries the brand's script signature; Bodoni Moda holds the small-label register the PDF establishes (a script is unreadable at 13px); Instrument Sans carries all reading copy. Never add a fourth. Fallback for display: `'Tangerine', 'Bodoni Moda', Didot, serif`.

**Display rules for the script face**

- Never UPPERCASE, never tracked wider than `0.02em`. Its swashes collide.
- Optically smaller than Bodoni at the same px, so every display step is set ~15% larger than the old scale.
- Minimum display size 20px. Below that, use Bodoni Moda 700 instead.
- Never in a paragraph, a button, a nav item, a form label, or on the wash at small size.

UI fallback: `'Instrument Sans', system-ui, sans-serif`. No licensed display upgrade needed — Tangerine (Google Font, open license) is the display voice.

```css
--fs-display-xl: clamp(3.4rem, 11vw, 9.4rem); /* hero name */
--fs-display-l: clamp(2.1rem, 5vw, 4.1rem); /* section titles */
--fs-display-m: clamp(1.5rem, 3.2vw, 2.5rem); /* pull quote */
--fs-metric-l: clamp(2.5rem, 4.6vw, 3.7rem); /* results metrics */
--fs-metric-m: clamp(2.2rem, 3.9vw, 3.1rem); /* case-study metrics */
--fs-metric-s: clamp(1.35rem, 1.9vw, 1.7rem); /* work-tile metric */
--fs-title: clamp(1.25rem, 1.6vw, 1.5rem); /* pillar headings */
--fs-body-lg: 1.125rem; /* lead paragraph */
--fs-body: 1rem;
--fs-small: 0.875rem; /* captions, meta */
--fs-label: 0.8125rem; /* role triad */
```

Rules: measure `62ch` max for body, `48ch` for lead paragraphs. Never letterspace body copy, and never letterspace the script face.

### 2.3 Spacing & layout scale

4px base, 8px rhythm.

```css
--s-1: 4px;
--s-2: 8px;
--s-3: 12px;
--s-4: 16px;
--s-5: 24px;
--s-6: 32px;
--s-7: 48px;
--s-8: 64px;
--s-9: 96px;
--s-10: 128px;
--s-11: 192px;

--section-y: clamp(88px, 12vw, 192px); /* vertical section padding */
--gutter: clamp(20px, 4vw, 48px); /* page side margin */
```

Whitespace is the brand asset — when in doubt, go one step up the scale, not down.

### 2.4 Grid & containers

```css
--container-wide: 1440px; /* hero, work grid, full spreads */
--container: 1200px; /* default */
--container-text: 720px; /* prose, case detail body */
```

- Desktop 12 columns / 32px gutters. Tablet 6 / 24px. Mobile 4 / 16px.
- **Justified triad**: `grid-template-columns: 1fr auto 1fr` with items aligned `start / center / end` — reuse for the masthead, the three service pillars and the footer.
- **Baseline band**: a flex row, `justify-content: space-between`, `align-items: baseline` — reuse for section headers (title left, meta right) and the footer wordmark pair.
- Wash and hero photography are full-bleed; all text stays inside the container.

### 2.5 Radius, borders, effects

```css
--r-0: 0; /* images, work tiles, section blocks — default */
--r-sm: 2px; /* inputs */
--r-pill: 999px; /* buttons and tags only */

--line-hairline: 1px solid var(--line); /* footer + form dividers only */
--shadow-nav: 0 1px 0 rgba(46, 43, 40, 0.06); /* sticky nav after scroll — the only shadow */
```

No card shadows. No glass. No blur except the hero wash gradient itself.

### 2.6 Components

**Buttons**

| Variant   | Spec                                                                              | States                                                                                                           |
| --------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Primary   | `--cocoa` fill, `--ink-invert` text, `--r-pill`, `14px 28px`, Instrument Sans 500 | hover: lighten 6% + `translateY(-1px)`; active: `translateY(0)`; focus-visible: `2px solid --rose`, offset `3px` |
| Secondary | transparent, `--ink` text, `1px solid --ink` at 18% alpha, `--r-pill`             | hover: border to 100% alpha                                                                                      |
| Text link | `--ink`, 1px underline in `--rose` scaling from `transform-origin: left`          | hover: underline scales `0 → 1` over 240ms                                                                       |

Minimum target 44×44px. No arrows in button labels — the label states the action ("Send the brief", not "Get in touch →").

**Work tile** (not a card)
Image at `--r-0`, no border, no shadow. Below it: brand name (Label 700), one-line role + year (`--ink-muted`, `--fs-small`), and one headline metric in `--rose`. Hover: image warm-grade lifts to full saturation over 400ms; caption unchanged.

**Navigation**
Sticky baseline band: K mark left, links right, wraps to two rows below ~520px (`flex-wrap`, `min-height: 60px`, never a fixed height). Transparent-warm over the hero. After 80px scroll: background `--paper-warm`, `--shadow-nav`, height 88→64px over 200ms. Idle links `--ink-muted`; active link `--ink` with a 1px `--rose` underline. No hamburger: five short links wrap gracefully, so the overlay menu was dropped.

**Tag / pill** — `--blush` or `--sage` fill, `--ink` text (10.7:1 and 10.4:1), `--fs-small`, `4px 12px`, `--r-pill`. Used for verticals (Beauty, F&B, Fashion), never for navigation.

**Metric** — number in Bodoni Moda 400 at `--fs-display-m` in `--rose`; caption below in `--ink-muted` `--fs-small`. No icons.

**Form** — `--paper-tint` fill, `--r-sm`, bottom hairline only, label above in `--ink-muted`. Error text in `--rose` stating what to fix, never an apology.

### 2.6b Brand mark

The client's calligraphic **K** (`/assets/logo-k.png`, source 58×39px, transparent, blush `#FAD9DD`-range strokes).

- **Topbar:** the mark alone at 40px wide, no container, no disc, no wordmark beside it. It is the only logo lockup on the site.
- **Never** place it on a tinted disc, add a border, recolor it, or set it below 28px wide (strokes break up).
- **Favicon:** `/assets/favicon-k.png` — the mark centred on `--cocoa`, 256×256. The cocoa plate exists only because the blush strokes vanish on a browser's light tab bar. It is a favicon-only treatment, never reused in the page.
- Source art is low resolution. Request an SVG or ≥512px PNG before production build.

### 2.7 Image & media treatment

- Crops: 4:5 portrait (people), 3:2 (campaign stills), 1:1 (social grid captures).
- Grade: saturation −6%, warmth +2%, no vignette. Consistent across every asset.
- Idle state `filter: saturate(.94)`, hover/in-view `saturate(1)`.
- **Crop motif**: hero portrait and one mid-page image extend past their container's bottom edge (`margin-bottom: calc(var(--s-8) * -1)` with `overflow: visible`) — the PDF's defining gesture, used exactly twice.
- Cut-out portraits sit directly on the wash with no frame. Campaign images are hard-edged rectangles. Never both treatments in one section.
- All images `loading="lazy"` except the hero; AVIF/WebP with fallbacks; explicit `width`/`height` to hold layout.

### 2.8 Accessibility floor

- Body ≥ 4.86:1 everywhere; `--ink-muted` and `--rose` are white/warm-paper only.
- Wash never sits behind text smaller than `--fs-display-m`.
- Visible `focus-visible` ring on every interactive element.
- `prefers-reduced-motion: reduce` → all reveals and the hero sequence resolve instantly to final state.
- Semantic landmarks, one `h1`, alt text describing the campaign not the file.

---

## 3. Information Architecture

Derived from what the PDF actually asserts: a person, a face, and three services.

```
1  Hero                  Who she is, in one screen
2  Positioning           One paragraph + three facts
3  Three practices       Social Media · KOL · Digital Marketing  ← the PDF's triad
4  Selected work        3 campaigns, uniform 4:5
5  One campaign in depth Problem / approach / result
6  Brands & creators     Quiet name wall
7  Results               3–4 metrics on the wash
8  In their words        One testimonial
9  Work together         CTA + contact + footer wordmark pair
```

Deliberately excluded: skills bars, tool-logo grids, timeline résumés, blog teaser, "My Journey", Instagram feed embed. None are supported by the source.

---

## 4. Section-by-Section Layout

**1 — Hero** (100vh, min 640px)
`--wash-hero` full bleed. Masthead triad pinned top. Name in `--fs-display-xl`, flush left, tracked `0.10em`, wrapping across three lines exactly as the PDF does. Cut-out portrait center-right, cropped by the bottom edge. One-line positioning statement in `--fs-body-lg` (max 48ch) sits on the shared baseline at right, mirroring the `PORTFOLIO` wordmark position. Primary CTA below the name. No scroll indicator.

_Copy shape:_ headline is her name — nothing else. The positioning line does the explaining: "I build social and creator programs for beauty and lifestyle brands in Indonesia."

**2 — Positioning** (`--paper`, `--container-text` offset left within a 12-col grid)
One 3–4 sentence first-person paragraph, `--fs-body-lg`. Right column: three facts in baseline-band rows — Years active `2023 to present`, Based in `Bandung, Indonesia`, Verticals `Beauty and Fashion` — then the vertical tags. Food & Beverage was removed from the offer, so it appears nowhere. No heading label above it — the paragraph opens the section.

**3 — Three practices** (`--paper-warm`)
The justified triad at full scale: three equal columns, each with a title (`--fs-title`, Bodoni 700), a two-line description, and 3–4 deliverables as a plain list — no bullets, no icons, no cards, no borders. Column dividers omitted; space separates them.

**4 — Selected work** (`--paper`, `--container-wide`)
Three tiles, all 4:5, on `repeat(auto-fit, minmax(min(300px,100%), 1fr))`. With only three pieces the asymmetric 7/5 split reads as an accident, so the row is uniform and the whitespace does the work instead. Section header is a baseline band: title left, count right ("Three selected campaigns, 2024 to 2026"). Images are user-filled drop slots until real campaign stills arrive.

**5 — One campaign in depth** (`--paper-warm`)
Full-bleed image at top with the crop motif. Below: three baseline-band rows — Problem / Approach / Result — each a label left and 2–3 sentences right, `--container-text`. Three metrics close the section.

**6 — Brands & creators** (`--paper`)
Names set in Bodoni Moda 700 at `--fs-title`, flowing text block separated by `·`, not a logo grid. Current list: eBright Skin · Omara · Sophia AlJufri · PT. Dekatama Centra · Invio · Pertamina.

**7 — Results** (wash echo at 45% opacity)
Three or four metrics across the justified triad. Numbers `--rose`, captions `--ink-muted` on white portions only.

**8 — In their words** (`--paper`)
A single quote at `--fs-display-m` in Bodoni Moda 400, sentence case, no quotation-mark graphic, no card. Attribution on a baseline band below.

**9 — Work together** (`--cocoa` surface, `--ink-invert` text)
Short invitation line, primary CTA, then Email / WhatsApp / LinkedIn as baseline-band rows (label left, value right). No Instagram row. Meta line: "Based in Bandung. Working with brands across Indonesia." Footer closes on the PDF's signature: name flush left, wordmark flush right, sharing one baseline, hairline above.

---

## 5. Responsive Strategy

**Fluid first, breakpoints second.** The built reference uses **no layout media queries** — every size is `clamp()` and every multi-column block is `repeat(auto-fit, minmax(min(Npx,100%), 1fr))` with `flex-wrap` fallbacks, so the page is correct at _every_ width, not at four. Rules that hold everywhere:

- `overflow-x: hidden` on body as a guard, never as a fix for a real overflow.
- Every `minmax()` floor is wrapped in `min(Npx, 100%)`. A bare `minmax(300px,1fr)` overflows a 320px viewport.
- Label/value rows are `flex-wrap` with `flex: 0 0 auto` label and `flex: 1 1 min(360px,100%)` value. Never `grid-column: span 2`, which spawns an implicit column when the grid drops to one.
- Hero: text `flex: 1 1 min(430px,100%)`, portrait `flex: 1 1 min(280px,100%)` at `clamp(200px,44vw,470px)`. It stacks by wrapping, and the bottom crop survives.
- Nav has `min-height`, never a fixed height, because links wrap.

The table below describes the _resulting_ behaviour, not implemented breakpoints.

| Breakpoint | Behaviour                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ |
| ≥1280      | Full 12-col. Hero name and portrait side by side. Section padding `192px`.                                               |
| 1024–1279  | Container fluid, gutters `32px`. Work grid stays 2-up but the 7/5 split flattens to 6/6.                                 |
| 768–1023   | 6 columns. Practices triad collapses to stacked rows. Hero name above portrait, portrait still bottom-cropped.           |
| 480–767    | 4 columns. Work grid 1-up. Metrics 2×2. Section padding `88px`.                                                          |
| <480       | `--fs-display-xl` bottoms out at `3.4rem`; the name breaks to three lines as in the PDF. Nav links wrap to a second row. |

Mobile-specific: the wash is repositioned so blush sits behind the name and sage behind the portrait — at narrow widths the horizontal wash reads as a muddy band otherwise. Keep the hero at `100svh` (not `vh`) to avoid mobile-browser chrome jump.

---

## 6. Interaction & Motion

**One orchestrated moment — the hero, on load:**

1. Wash fades `0 → 1` over 600ms, `ease-out`.
2. Name rises 16px per line, 40ms stagger, 500ms ease-out.
3. Portrait fades and settles `scale(1.02) → 1` over 900ms.
   Total under 1.2s, runs once, never repeats.

**Everything after that is nearly still.**

- Images only: one reveal on entry — opacity `0 → 1` plus 12px rise, 500ms, `once: true`. Text does not animate on scroll.
- Hover: link underline scale-x 240ms; image saturation 400ms; button `translateY(-1px)` 160ms.
- Sticky nav transition 200ms.
- No parallax, no counters that tick, no marquee, no cursor effects.

**Reduced motion:** every transition above collapses to `0ms`; the hero renders in its final state.

---

## 7. Content still required

Supplied so far: name, three role labels, portrait, K mark, Tangerine, brand list, location (Bandung), years active (2023 to present), verticals (Beauty and Fashion).

Still placeholder, must be replaced before launch:

- Positioning paragraph (currently written in her voice as a stand-in).
- Three campaigns: brand, role, year, one verified metric each. Tiles currently read eBright Skin / Omara / PT Pertamina Patra Niaga — invented. Likely real candidates from the brand list: eBright Skin, Omara, PT. Dekatama Centra.
- The in-depth case study (problem / approach / result + three metrics).
- The four Results metrics.
- Testimonial and attribution.
- Real contact details (email, WhatsApp, LinkedIn are placeholders).
- 4 campaign images at the crops in §2.7: three 4:5 work tiles, one 3:2 full-bleed case visual.
- Higher-resolution K (SVG or ≥512px PNG).

---

## 8. Change log

**2026-08-31 — synced to `Karin Portfolio Landing.dc.html`**

- Display face changed from Bodoni Moda to client's **Tangerine**; display type is now sentence case at `0.01em` tracking, sizes up ~15%. Bodoni Moda retained for the small-label register only. Three families total.
- Added §2.6b **Brand mark**: calligraphic K, 40px in the topbar, no disc, no wordmark. Favicon is the K on cocoa.
- Selected work: 4–6 asymmetric tiles → **3 uniform 4:5 tiles**.
- Location: Jakarta → **Bandung**; scope "Indonesia · SEA" → **Indonesia**.
- Years active: 2019 → **2023 to present**; Results metric 6 yrs → 3 yrs.
- **Food & Beverage removed** from verticals, tags and brand list.
- Brands & creators list replaced with the client's six.
- Footer contact: Instagram row removed.
- Responsive approach documented as fluid-first with **zero layout media queries** (§5).
- Copy convention: **no em-dashes** anywhere in user-facing text. Use a colon, a period, "to", or "and".
