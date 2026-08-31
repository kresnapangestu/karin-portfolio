@AGENTS.md

# Design System

Full spec: `docs/karin-design-system.md` (color tokens, typography, spacing, grid, components, section-by-section layout, responsive strategy, motion). Read it before writing or reviewing any UI code — it is the source of truth, not this summary.

Built visual reference: `Karin Portfolio Landing.dc.html` (Omelette project "Portfolio landing design system"). When code and doc disagree, the built reference wins and the doc gets updated.

## Hard constraints

- **No card shadows.** No `box-shadow` anywhere except `--shadow-nav` (sticky nav after scroll — the only permitted shadow in the whole system).
- **No border-radius** except on buttons/tags/pills (`--r-pill`), form inputs (`--r-sm`), and nothing else. Images, work tiles and section blocks are square.
- **Colors: tokens only.** Use only the palette in `docs/karin-design-system.md` §2.1 (`--paper`, `--paper-warm`, `--paper-tint`, `--ink`, `--ink-muted`, `--ink-invert`, `--blush`, `--blush-deep`, `--sage`, `--sage-deep`, `--sand`, `--cocoa`, `--rose`, `--line`). Never introduce ad-hoc hex values.
- **Three font families, no more:**
  - `Miracle History` (client-owned script) — display only: hero name, section titles, metric numbers, pull quote, footer wordmark. Sentence case, tracking `0.01em`, minimum 20px. Never uppercase, never tracked wide, never in body copy, buttons, nav or labels.
  - `Bodoni Moda` 700 — small labels only: role triad, practice titles, brand list, table values.
  - `Instrument Sans` 400/500 — all reading copy and UI.
- **Logo:** the K mark (`/assets/logo-k.png`) alone at 40px in the topbar. No tinted disc, no border, no recolor, no wordmark beside it. The cocoa plate exists only in the favicon.
- **The wash appears twice:** hero (full strength) and Results (45% opacity). Never on cards, never as decoration.
- **No em-dashes in user-facing text.** Use a colon, a period, "to", or "and".

## Responsive rules (non-negotiable)

Fluid first. The reference ships **no layout media queries** — keep it that way unless something genuinely cannot be expressed fluidly.

- Sizes are `clamp()`. Multi-column blocks are `repeat(auto-fit, minmax(min(Npx,100%), 1fr))`.
- Never a bare `minmax(300px, 1fr)` — it overflows a 320px viewport.
- Never `grid-column: span 2` in an `auto-fit` grid; use `flex-wrap` label/value rows instead.
- Nav uses `min-height`, never a fixed height, because links wrap.
- `overflow-x: hidden` on body is a guard, not a fix for a real overflow. Find the real overflow.

## Content facts (do not drift)

- Based in **Bandung**, working with brands across **Indonesia**.
- Years active: **2023 to present**.
- Verticals: **Beauty and Fashion**. Food & Beverage is not offered.
- Brands & creators: eBright Skin, Omara, Sophia AlJufri, PT. Dekatama Centra, Invio, Pertamina.
- Contact rows: Email, WhatsApp, LinkedIn. No Instagram.
- Selected work: **three** campaigns, all 4:5.

## Page structure (IA)

Sections render in this fixed order — see doc §3–4 for the full spec of each:

1. Hero
2. Positioning
3. Three practices (Social Media · KOL & Creators · Digital Marketing)
4. Selected work (3 tiles, 4:5)
5. One campaign in depth (case study)
6. Brands & creators
7. Results
8. In their words (testimonial)
9. Work together (CTA, cocoa surface)

## Still placeholder

Positioning paragraph, all three work tiles' brands/metrics, the case study, the four Results metrics, the testimonial, and all contact details are invented stand-ins. Do not treat them as facts. See doc §7.
