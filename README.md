# RAXUS Protocol Website

Production website for [RAXUS Protocol](https://www.raxusprotocol.xyz), a blockchain-powered African real estate tokenization platform.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom CSS animations
- **Animations:** GSAP (scroll-triggered) + Framer Motion (component transitions)
- **Smooth Scroll:** Lenis
- **3D Effects:** React Three Fiber / Three.js
- **Icons:** Lucide React
- **Fonts:** Inter + Space Grotesk (via `next/font`)
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with all animated sections |
| `/about` | About & mission |
| `/how-it-works` | Investor journey & product walkthrough |
| `/roadmap` | Five-phase protocol timeline |
| `/contact` | Community & contact links |

## Project Structure

```
/app                    → Next.js App Router pages
/components
  /layout               → Navbar, Footer
  /sections             → Hero, Problem, Solution, Journey, etc.
  /ui                   → Button, Card, AnimatedCounter, etc.
  /providers            → SmoothScrollProvider (Lenis)
/lib
  /animations.ts        → GSAP presets & utilities
  /lenis.ts             → Smooth scroll hook
  /content.ts           → Site copy & data (sourced from GitBook)
/styles
  /globals.css          → Tailwind + custom animation CSS
```

## Design System

| Token | Value |
|-------|-------|
| Primary | `#1E6B3A` |
| Accent | `#2ECC71` |
| Background Dark | `#0A0F0D` |
| Background Card | `#111714` |
| Text Primary | `#FFFFFF` |
| Text Secondary | `#8A9E90` |

## Content Source

All copy is sourced from the [RAXUS Protocol GitBook documentation](https://raxus-protocol-1.gitbook.io/raxus-protocol-docs).

## Deploy to Vercel

```bash
npx vercel
```

Or connect the repository in the Vercel dashboard. No environment variables are required for the marketing site.

## License

© 2025 RAXUS Protocol. All rights reserved.
