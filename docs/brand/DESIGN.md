# Arcadia 沐然旅修 — Design Specification

> Actionable design reference for coding agents. For full brand positioning, voice, and strategy, see:
> `FCWANG-Perceptiosphere/04_Execute_Efforts/ArcadiaWellness/.brand/context.md`

---

## Color System

All colors defined in `src/styles/global.css` using OKLCH color space.
**This site uses warm tones throughout — no cold grays or pure whites.**

### Accent — Deep Forest Green (hue 155)

Primary brand color. Used for CTAs, links, nature-related highlights, and brand identity.

| Token | Value | Use |
|-------|-------|-----|
| `accent-50` | `oklch(0.965 0.020 155)` | Subtle green tints, card backgrounds |
| `accent-100` | `oklch(0.920 0.040 155)` | Light hover, tags |
| `accent-200` | `oklch(0.850 0.070 155)` | Borders, light emphasis |
| `accent-300` | `oklch(0.750 0.100 155)` | Icons, secondary buttons |
| `accent-400` | `oklch(0.620 0.115 155)` | Hover states |
| `accent-500` | `oklch(0.500 0.110 155)` | **Primary accent** — buttons, links, CTAs |
| `accent-600` | `oklch(0.420 0.100 155)` | Button hover, active |
| `accent-700` | `oklch(0.360 0.090 155)` | Strong emphasis |
| `accent-800` | `oklch(0.300 0.075 155)` | Dark green backgrounds |
| `accent-900` | `oklch(0.250 0.060 155)` | Very dark green |
| `accent-950` | `oklch(0.200 0.045 155)` | Near-black green |

### Secondary — Warm Earth/Terracotta (hue 50)

Supporting warmth. Used for secondary CTAs, seasonal highlights, and earthy accents.

| Token | Value | Use |
|-------|-------|-----|
| `secondary-50` | `oklch(0.970 0.015 50)` | Warm background tints |
| `secondary-100` | `oklch(0.930 0.035 50)` | Card warm accents |
| `secondary-200` – `300` | mid-range | Decorative elements, borders |
| `secondary-400` – `500` | `oklch(0.550 0.120 50)` | Secondary buttons, autumn theme |
| `secondary-600` – `950` | darker range | Dark earth tones |

### Base — Warm Cream (hues 70–90)

**NOT pure gray.** The base palette has warmth (yellow-orange undertone).

| Token | Value | Role |
|-------|-------|------|
| `base-50` | `oklch(0.985 0.008 90)` | **Page background** — warm off-white, not #fff |
| `base-100` | `oklch(0.970 0.010 85)` | Card backgrounds |
| `base-200` | `oklch(0.940 0.012 80)` | Subtle separators |
| `base-300` – `400` | mid-range | Borders, disabled states |
| `base-500` – `600` | `oklch(0.520–0.620 ...)` | Secondary text, captions |
| `base-700` – `800` | darker | Primary body text |
| `base-900` | `oklch(0.250 0.020 50)` | Headings (warm dark brown, NOT black) |
| `base-950` | `oklch(0.180 0.020 50)` | Darkest (footer, nav dark mode) |

### Usage Rules

- **Never use `#000` or `#fff`** — always use the warm token system
- **Accent (green) for nature/action** — buttons, links, nature-related UI
- **Secondary (earth) for warmth** — seasonal accents, secondary actions
- **Base for everything else** — always warm, never clinical
- **No dark mode yet** — when added, base inverts but keeps warm undertone

---

## Typography

Defined in `src/styles/global.css` under `@theme`.

| CSS Variable | Font | Role | Tailwind Class |
|-------------|------|------|----------------|
| `--font-display` | EB Garamond, LXGW WenKai | Display headings (EN + ZH fallback) | `font-display` |
| `--font-sans` | Switzer, LXGW WenKai | Body text, UI (EN + ZH fallback) | `font-sans` (default) |
| `--font-zh-display` | LXGW WenKai, EB Garamond | Chinese-first display headings | `font-zh-display` |

### Hierarchy

| Element | Font | Style | Class Example |
|---------|------|-------|---------------|
| Brand name (EN) | EB Garamond | Italic | `font-display italic` |
| Brand name (ZH) | LXGW WenKai | Normal | `font-zh-display` |
| Page H1 (EN) | EB Garamond | Normal, uppercase | `font-display uppercase tracking-tighter` |
| Page H1 (ZH) | LXGW WenKai | Normal | `font-zh-display tracking-tight` |
| Section headings | EB Garamond | Normal | `font-display text-xl` |
| Body text | Switzer | Normal | (default, no class needed) |
| Navigation | Switzer | Medium, uppercase | `font-medium text-xs uppercase tracking-wide` |
| Metadata | Switzer | Normal | `text-xs text-base-600` |

### Font Loading (TODO)

Fonts are referenced but **not yet loaded** in `<head>`. To implement:
```html
<!-- EB Garamond (EN display) -->
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">

<!-- LXGW WenKai (ZH display + body) — hosted on CDN -->
<link href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css" rel="stylesheet">

<!-- Switzer — self-host from atipotype.com or use font-face -->
```

### Chinese Typography Notes

- LXGW WenKai (霞鹜文楷) is an open-source handwriting-style serif — elegant, literary, matches EB Garamond's organic feel
- On `/zh/` pages, use `font-zh-display` for headings (ZH-first stack)
- Body text on ZH pages uses `font-sans` which falls back to LXGW WenKai
- Chinese text generally needs slightly more line-height: use `leading-relaxed` or `leading-loose`

---

## Component Conventions

### Layout

- **Wrapper** component controls max-width:
  - `variant="standard"` — standard page width with padding
  - `variant="paddingless"` — full-bleed sections

### Text Component

Standardized typography via `<Text>`:
- `variant="display2XL"` — Hero headlines (very large)
- `variant="displayMD"` — Section headings
- `variant="textBase"` — Body paragraphs
- `variant="textSM"` — Smaller text
- `variant="textXS"` — Captions, labels, navigation

### Spacing

- Hero: `pt-62 pb-12` (generous top padding, Rosewood's signature)
- Sections: `py-12 lg:py-24`
- Component gaps: `gap-12` (generous, breathing room)
- The overall feel should be **spacious, unhurried** — generous whitespace is intentional

### Images

- **Signature effect**: Grayscale by default, color on hover
  ```
  class="grayscale hover:grayscale-0 transition-all duration-500 ease-in-out"
  ```
- Use Astro's `<Image>` for optimization
- Prefer `object-cover` with natural aspect ratios
- Photography: soft light, muted colors, seasonal, macro textures

### Navigation

- Fixed top nav (`fixed w-full top-0 z-50 bg-white`)
- Full-screen overlay menu (MegaMenu slides down with `translate-y`)
- Burger icon toggle (no hamburger text)
- Clean: logo left, contact center, burger right

---

## i18n Implementation

### Routing

- English: `/` (default, no prefix)
- Chinese: `/zh/` prefix
- Configured in `astro.config.mjs` → `i18n` block

### Content Strategy

Content schemas support bilingual fields:
```typescript
title: z.string(),        // English title (required)
titleZh: z.string().optional(),  // Chinese title
description: z.string(),
descriptionZh: z.string().optional(),
```

For pages: parallel files in `src/pages/` and `src/pages/zh/`

### Language Switcher (TODO)

Needs a component that maps current path to its counterpart:
- `/about` ↔ `/zh/about`
- `/experiences/forest-bathing` ↔ `/zh/experiences/forest-bathing`

Currently the nav has a simple `中文` link to `/zh`.

---

## Zoning Compliance (CRITICAL)

**This is a legal requirement, not style guidance.**

### NEVER use these words on any public page:
- lodging, accommodation, stay, overnight, hotel, B&B, glamping, lodge, cabin, room, retreat center

### ALWAYS use these alternatives:
| Instead of | Use |
|-----------|-----|
| Stay / overnight | Experience / journey |
| Accommodation | Practice space / outdoor pavilion |
| Tent / glamping | Demonstration installation |
| Event | Seasonal gathering |
| Tour | Guided journey |
| Training | Cultivation |
| Retreat center | Wellness sanctuary / experience center |

### Copy tone:
- Gentle, inviting, sensory-rich
- Describe textures, sounds, seasons
- Feel like a forest bath itself — calm, unhurried

---

## Seasonal Design Awareness

Content and imagery should shift with seasons:

| Season | Color Emphasis | Imagery | Mood |
|--------|---------------|---------|------|
| **Spring** | Fresh greens (accent-200–400) | Buds, water, new growth | Renewal, awakening |
| **Summer** | Full green (accent-500) + gold | Canopy, warmth, abundance | Immersion, fullness |
| **Autumn** | Earth tones (secondary-300–500) | Color, harvest, letting go | Reflection, gratitude |
| **Winter** | Muted (base-300–500) | Stillness, frost, bare branches | Rest, introspection |

---

## File Reference

| What | Where |
|------|-------|
| Color/font tokens | `src/styles/global.css` |
| Logo component | `src/components/assets/Logo.astro` |
| Navigation | `src/components/global/Navigation.astro` |
| Mega Menu (full-screen) | `src/components/global/MegaMenu.astro` |
| Footer | `src/components/global/Footer.astro` |
| Base layout | `src/layouts/BaseLayout.astro` |
| Content schemas | `src/content.config.ts` |
| Experience content | `src/content/experiences/*.md` |
| Chinese pages | `src/pages/zh/` |
| Brand PDFs (reference) | `docs/brand/` |
| Full brand bible | `FCWANG-Perceptiosphere/04_Execute_Efforts/ArcadiaWellness/.brand/context.md` |
