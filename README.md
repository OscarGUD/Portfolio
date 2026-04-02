# Oscar Gabriel Uribe Durán — Portfolio

Personal portfolio site built with Next.js 15, Tailwind CSS 4, and TypeScript.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4 (CSS-first config, no `tailwind.config.ts`)
- **Language**: TypeScript strict
- **Fonts**: `next/font/google` — JetBrains Mono + Inter
- **Deploy**: Vercel (static generation)

## Features

- Dark mode design with cyan electric accent
- Fully static — zero backend, zero API routes
- SEO complete: `generateMetadata()`, Open Graph, Twitter Card, JSON-LD Person schema, `robots.txt`, `sitemap.xml`
- Scroll animations via Intersection Observer (no external libraries)
- Typewriter effect in hero (hydration-safe)
- Responsive mobile-first design
- Accessibility: semantic HTML, `aria-label`, keyboard navigation

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Page composition
│   ├── globals.css       # Tailwind CSS 4 @theme tokens
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── sections/         # Hero, About, Experience, Projects, Skills, Contact
│   ├── ui/               # Navbar, Footer, cards, AnimateOnScroll, TypewriterEffect
│   └── seo/              # JsonLd
└── lib/
    ├── data.ts            # All personal data (single source of truth)
    └── constants.ts       # Site URL, nav links, social links
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating Content

All personal data lives in `lib/data.ts` and `lib/constants.ts` — no need to touch component files.

| What | Where |
|------|-------|
| Bio, experience, projects, skills | `lib/data.ts` |
| Site URL, nav links, social links | `lib/constants.ts` |
| SEO metadata | `app/layout.tsx` |

## Deploy

```bash
npm run build
```

Deploys to Vercel automatically on push to `main`.
