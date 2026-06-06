# Agents — Arcadia 沐然旅修 Website

> Agent instructions for working in this repository.

## Project Context

This is the **Arcadia 沐然旅修** regenerative wellness ecotourism website. It's a bilingual (EN/ZH) site for a pilot location at 2061 Muskoka Rd 169, Ontario, Canada.

- **Stack**: Astro 6 + Tailwind CSS 4 + MDX
- **Template base**: Rosewood (Lexington Themes) — adapted
- **Domain**: findarcadia.com
- **Design spec**: `docs/brand/DESIGN.md` ← START HERE for colors, fonts, component rules, ZONING RULES
- **Brand context** (full): `FCWANG-Perceptiosphere/04_Execute_Efforts/ArcadiaWellness/.brand/context.md`

## CRITICAL CONSTRAINT: Zoning Compliance

**NEVER** use these words on any public page regarding the pilot site at 2061 Muskoka Rd 169 Gravenhurst:
- lodging, accommodation, stay, overnight, hotel, B&B, lodge, cabin, room

**ALWAYS** use these alternatives:
- "experience" (not "stay")
- "practice space" / "outdoor pavilion" (not "accommodation")
- "demonstration installation" (for tents/structures)
- "seasonal gathering" (not "event")
- "guided journey" (not "tour")

This is a legal compliance requirement, not a style preference.

## Architecture Notes

### i18n Strategy
- English: default locale, no URL prefix
- Chinese: `/zh/` prefix
- Astro's built-in i18n config handles routing
- Content schemas support dual-language fields (title + titleZh, etc.)
- Chinese font (LXGW WenKai) included in font stack globally

### Content Flow
- Content authored as Markdown/MDX in `src/content/{collection}/`
- Collections defined in `src/content.config.ts`
- Experiences = core offerings (5 pilot services)
- Gallery = photo stories (seasonal, restoration journey)
- Journal = blog (seasonal updates, nature observations)

### Key Directories
```
src/
├── components/
│   ├── global/        → Navigation, MegaMenu, Footer, Search
│   ├── fundations/    → Design system primitives (Text, Button, Wrapper, Icons)
│   ├── landing/       → Homepage sections (Hero, Intro, ServicePreview, etc.)
│   ├── about/         → About page sections
│   ├── process/       → Journey/process page sections
│   ├── ctas/          → Call-to-action sections
│   ├── blog/          → Journal card components
│   ├── services/      → Experience listing components (from template)
│   ├── projects/      → Gallery components (from template)
│   └── assets/        → Logo
├── content/           → All content collections
├── layouts/           → BaseLayout, ServicesLayout, ProjectsLayout, etc.
├── pages/
│   ├── zh/           → Chinese locale pages
│   └── experiences/  → Experience routes (EN)
├── styles/            → global.css (theme tokens)
└── images/            → Site imagery
```

### Design Tokens
- **Colors**: `src/styles/global.css` under `@theme`
  - Accent: Deep forest green (OKLCH hue 155)
  - Secondary: Warm earth/terracotta (OKLCH hue 50)
  - Base: Warm cream (OKLCH hue 70-90)
- **Fonts**: `--font-display` (EB Garamond + LXGW WenKai), `--font-sans` (Switzer), `--font-zh-display` (LXGW WenKai primary)

### Component Conventions
- Rosewood uses full-screen menu overlay (MegaMenu with translate-y animation)
- Greyscale hero images with color on hover (signature visual effect)
- Text component standardizes typography variants
- Wrapper handles layout widths

## Working Guidelines

1. **Bilingual**: Every user-facing string needs EN + ZH consideration
2. **Sensory language**: Copy should evoke forest, water, earth, seasons
3. **No cold whites**: Base palette is warm cream, never pure white backgrounds
4. **Photography**: Nature, macro textures, soft light, seasonal variation
5. **Gentle animations**: Slow, organic transitions (parallax, fade) — never jarring
6. **Font loading**: EB Garamond + LXGW WenKai need to be loaded via font import (not yet configured in BaseLayout head)

## Future Work

- [ ] Add font imports to BaseLayout (Google Fonts or self-hosted)
- [ ] Build Gallery page and components (adapt ProjectsLayout)
- [ ] Build Journal page and components (adapt BlogLayout)
- [ ] Create language switcher component
- [ ] Replace demo images with Muskoka/nature photography
- [ ] Write full About page content (EN + ZH)
- [ ] Add WeChat QR code to contact page
- [ ] Configure newsletter/mailing list integration
- [ ] Add structured data (JSON-LD) for local business + experiences
- [ ] Process brand PDFs when PDF reader becomes available
