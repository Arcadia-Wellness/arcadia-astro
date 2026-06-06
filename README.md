# Arcadia 沐然旅修 — Regenerative Wellness Website

> Bilingual (EN/ZH) ecotourism website for Arcadia Wellness. Built with Astro 6 + Tailwind CSS 4, based on the Rosewood template from Lexington Themes.

## Quick Start

```bash
bun install
bun run dev       # Start dev server at localhost:4321
bun run build     # Build for production
bun run preview   # Preview production build
```

## Tech Stack

- **Framework**: Astro 6 (static-first, islands architecture)
- **Styling**: Tailwind CSS 4 (with typography, forms plugins)
- **Content**: MDX-powered content collections
- **Template Base**: Rosewood (Lexington Themes)
- **Fonts**: EB Garamond (EN display), LXGW WenKai (ZH display), Switzer (body)
- **Color Theme**: Forest green accent + warm earth secondary on cream base (OKLCH)
- **i18n**: Folder-based routing — `/` = English (default), `/zh/` = Chinese

## Domain

- **Production**: https://findarcadia.com
- **Brand**: Arcadia 沐然旅修

## Content Collections

| Collection | Path | Purpose |
|-----------|------|---------|
| `experiences` | `src/content/experiences/` | Core wellness offerings (forest bathing, yoga, tea, permaculture, terrariums) |
| `gallery` | `src/content/gallery/` | Photo stories, seasonal documentation |
| `journal` | `src/content/journal/` | Seasonal blog — nature observations, updates |
| `legal` | `src/content/legal/` | Privacy, terms |

## Site Architecture

```
/                     → Homepage (Hero + Intro + Experiences + Gallery + CTA + Testimonials)
/experiences/         → All offerings listed
/experiences/[slug]   → Individual experience page
/about                → Arcadia story, philosophy, team
/process              → Your Journey — what to expect
/gallery/             → Photo stories (planned)
/journal/             → Seasonal blog (planned)
/faq                  → Practical visitor questions
/contact              → Inquiry form, directions, WeChat
/zh/                  → Chinese homepage
/zh/about             → 关于沐然旅修
/zh/experiences/      → 体验项目
```

## CRITICAL: Zoning Compliance

**DO NOT** advertise lodging, accommodation, or overnight stays anywhere on this site.

- Use "experience" not "stay"
- Use "practice space" not "accommodation"  
- Use "seasonal gathering" not "event"
- Tents/structures are "demonstration installations" for permaculture education
- See brand context for full language guidelines

## Brand Assets

- Logo concept: EB Garamond italic "Arcadia" + LXGW WenKai "沐然旅修"
- PDF pricelists: `docs/brand/`
- Full brand context: `FCWANG-Perceptiosphere/04_Execute_Efforts/ArcadiaWellness/.brand/context.md`

## Related

- `FCWANG-Perceptiosphere/` — Knowledge vault with brand context
- FW.VISION Dataviz — Potential permaculture mapping tools
