# Portfolio 2.0

Personal engineering portfolio of Ebenezer Rao.

> **Status:** Foundation milestone. No portfolio content has been built yet.

## Stack

| Concern    | Choice                                                     |
| ---------- | ---------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack, Cache Components)       |
| Language   | TypeScript 5 (strict)                                      |
| Styling    | Tailwind CSS 4 (CSS-first tokens in `src/app/globals.css`) |
| Animation  | Motion (installed; not used yet)                           |
| Icons      | Lucide React                                               |
| Linting    | ESLint 10 (flat config) with `eslint-config-next`          |
| Deployment | Vercel (planned)                                           |

There is no backend yet. One will only be added if a feature actually needs it.

## Getting started

Requires Node.js 20.9 or newer (developed on Node 24).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Development server                          |
| `npm run build`     | Production build                            |
| `npm run start`     | Serve the production build                  |
| `npm run lint`      | ESLint                                      |
| `npm run typecheck` | Generate route types and run `tsc`          |
| `npm run check`     | Lint + typecheck                            |

> `next/font` downloads Google Fonts at **build time** and serves them from the
> same domain as the site, so the build needs network access.

## Structure

```
src/
  app/              Routes, root layout, global styles + design tokens
    design-system/  Internal token & component specimen page (noindex)
  components/
    layout/         Page shell (Container, Section, SiteHeader, MobileNav, SiteFooter)
    ui/             Design-system primitives (Bento, Button, Reveal, Typography)
  config/           Site-wide config and navigation definitions
  content/          Typed portfolio content store (placeholders until populated)
  features/
    home/           Homepage sections (Hero, Work, Capabilities, Experience, Contact)
  lib/              Framework-agnostic utilities (fonts, cn)
  types/            Shared TypeScript domain types
```

New folders (`components/`, `features/`, `content/`, …) get added when the
first real code that needs them arrives.

## Environment variables

| Name                   | Required   | Description                                         |
| ---------------------- | ---------- | --------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Production | Canonical origin used for metadata and OG URLs      |
