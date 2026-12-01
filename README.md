# Muhammad Nasywan Amin — Portfolio

Personal portfolio of **Muhammad Nasywan Amin**, an Informatics Engineering
student and software developer focused on web development and artificial
intelligence.

**Live:** https://portofolio-awan-kappa.vercel.app/

Dark, motion-first single-page site with a bilingual (English / Indonesian)
interface, an editorial project showcase with case-study modals, and a
data-driven structure that keeps content separate from presentation.

## Tech stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** — dev server and production build
- **Tailwind CSS 4** — design tokens and utilities (`src/index.css`)
- **Framer Motion** — page and scroll animation
- **Lucide React** — icon set

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
npm run lint     # ESLint
```

Requires Node.js 20+.

## Project structure

```
src/
├─ components/
│  ├─ nav/          # sticky navbar + language switcher
│  ├─ projects/     # project cards and case-study modal
│  ├─ sections/     # Hero, About, Projects, Skills, Journey, Contact, Footer
│  └─ ui/           # shared primitives (cursor, tilt card, marquee, headings)
├─ data/            # ← all content lives here
│  ├─ profile.ts    # name, email, socials, location, optional photo override
│  ├─ projects.ts   # projects, tech, problem/solution, repo links
│  ├─ skills.ts     # skill categories and honest status labels
│  ├─ journey.ts    # timeline milestones
│  └─ photo.ts      # shared portrait asset
├─ lib/
│  ├─ i18n.ts       # EN/ID copy + language context
│  └─ useReducedMotion.ts
└─ index.css        # Tailwind theme tokens and component classes
```

## Editing content

Most updates need only one file:

| What | File |
| --- | --- |
| Name, email, socials, location | `src/data/profile.ts` |
| Projects, tech tags, repo/demo links | `src/data/projects.ts` |
| Skills and categories | `src/data/skills.ts` |
| Timeline / achievements | `src/data/journey.ts` |
| UI copy (EN/ID) | `src/lib/i18n.ts` |

**Photos:** `src/assets/photo.webp` is the formal portrait used by the hero
card, and `src/assets/about.webp` is the outdoor photo used in the About
section. Replace either file keeping the same name. Keep them small — both are
WebP, 640–1000 px wide and under ~200 KB.

## Localization

The language switcher persists the choice in `localStorage`
(`portfolio.lang`), falls back to the browser locale, and keeps
`<html lang>` in sync. Every string in `src/lib/i18n.ts` must exist in both
`en` and `id`; `TranslationKey` is derived from the English table.

## SEO & sharing

`index.html` ships Open Graph, Twitter Card and `Person` JSON-LD metadata, with
a 1200×630 social image at `public/og-image.png`. Canonical/OG URLs, the
sitemap and `robots.txt` point at the live Vercel domain.

If you move to a custom domain, update the absolute URLs in `index.html`,
`public/robots.txt` and `public/sitemap.xml`.

`public/404.html` is a styled fallback page for static hosts.

## Deployment

The output is a fully static site in `dist/`, so any static host works.

- **Live:** https://portofolio-awan-kappa.vercel.app/
- **Repository:** https://github.com/Awanskuy/portofolio-awan

The Vercel project is connected to the `master` branch: **every push deploys
automatically** to production. Each push also runs lint + build in GitHub
Actions (`.github/workflows/ci.yml`).

Manual deploy, if ever needed:

```bash
npx vercel deploy --prod --yes
```

Other hosts:

- **Netlify** — build `npm run build`, publish directory `dist`.
- **GitHub Pages** — if the site is served from a subpath, set `base` in
  `vite.config.ts` (e.g. `base: '/repo-name/'`) before building.

## Accessibility & performance

- Honors `prefers-reduced-motion` across animations, the custom cursor and the
  tilt effects.
- Keyboard-visible focus rings, semantic landmarks, `aria-current` navigation,
  and labelled sections.
- Images are lazy-loaded outside the hero; the portrait is served as WebP.
- No 3D runtime dependencies — the bundle stays lean.

## License

Personal project. Content and portrait © Muhammad Nasywan Amin.
