# Abhinav P S — Engineering Portfolio

Personal portfolio for **Abhinav P S** (`@abhinav4001`), Full-Stack & AI Engineer. Built with a dark obsidian architectural palette (`#0c0c0b`, `#e9e4da`, `#d9262e`), an interactive 2D-canvas halftone hero wordmark, frosted-glass project cards, and slide-over technical case studies.

## Features

- **Interactive Halftone Hero (`HalftoneWordmarkHero`):** 2D-canvas halftone dot field with spring physics, pointer repulsion, and click shock-rings, paced to 60fps with `prefers-reduced-motion` and mobile `touch-action: pan-y` support.
- **Selected Works & Case Study Drawer (`CaseStudySheet`):** Full-width and grid studio cards for **PitWall**, **AEVORIX**, and **AI Traffic Sign Detection**, opening a focus-trapped drawer with problem statements, ASCII architecture diagrams, and engineering trade-offs.
- **Credentials & Technical Toolbox:** Vertical cartridge cards for internship experience (**Small Binary LLP**) and university education (**B.Tech CSE, 7.89/10 CGPA**), followed by a 4-column technical ledger.
- **Frosted Glass Navigation & Footer:** Fixed frosted-glass navigation bar with quick-jump modal and an editorial footer featuring one-click email copy.

## Tech Stack

- **Framework:** React 18, TypeScript (strict mode)
- **Build & Styling:** Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons:** Framer Motion, Lenis smooth scroll, Lucide React
- **Typography:** Space Grotesk, Inter, JetBrains Mono

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |

## Project Structure

```text
src/
  App.tsx                          # Root layout, Lenis smooth scroll, case study state
  index.css                        # Theme tokens, typography, grain & tactile utilities
  data/portfolio.ts                # Single source of truth for projects, bio, and skills
  components/
    FloatingNav.tsx                # Fixed frosted navbar + quick-navigation modal
    EditorialHero.tsx              # Hero header + halftone centerpiece
    SelectedWorks.tsx              # Frosted-glass project showcase cards
    CredentialsSection.tsx         # Experience, education, and technical toolbox
    EditorialFooter.tsx            # Contact dispatch, copy-email, and watermark
    CaseStudySheet.tsx             # Slide-over architecture & trade-offs drawer
    frost.css                      # Frosted glass surface styles
    ui/halftone-wordmark-hero.tsx  # Halftone particle canvas component
```

## Deployment

Configured for static SPA hosting on **Vercel** ([`vercel.json`](vercel.json)) and **Netlify / Cloudflare Pages** ([`public/_redirects`](public/_redirects)). All content is driven from [`src/data/portfolio.ts`](src/data/portfolio.ts) with no required environment variables.
