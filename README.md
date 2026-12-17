# Monetunes hero rebuild

A rebuild of the [monetunes.com](https://www.monetunes.com) homepage hero in **React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion**, the same stack as the production site.

**Live demo:** https://monetunes-hero-beryl.vercel.app/
**Walkthrough:** `<your Loom URL>`

## Run it locally

Requires Node.js 20.19+ (22 LTS recommended).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint
```

## What's in it

| Piece | File | Notes |
| --- | --- | --- |
| Header | `src/components/Header.tsx` | Sticky, blurs on scroll, keyboard-friendly "Use Cases" dropdown, animated mobile menu |
| Hero | `src/components/Hero.tsx` | Headline, subheadline, CTAs, staggered entrance |
| Royalty search | `src/components/HeroSearch.tsx` | Validates names and Spotify artist links, loading state, `aria-live` messages |
| Society hub | `src/components/SocietyHub.tsx` | Inline SVG diagram with signals flowing between societies |
| Society strip | `src/components/SocietyMarquee.tsx` | Seamless logo marquee using optimized WebP images (12 logos, 160px tall, `public/logos`), pauses on hover. Logos went from about 566 KB (PNG) to about 56 KB (WebP). Regenerate with `npm run optimize:logos` |
| Copy | `src/content/hero.ts` | All text in one typed object, shaped like a Contentful entry |
| Tokens | `src/index.css` | Colors taken from the live site's CSS variables, mapped to Tailwind v4 `@theme` |

## Decisions

**Matches the production stack and tokens.** Same libraries and the same color values as monetunes.com (`--bg-canvas`, `--accent-brand`, ...), so this could be dropped into the real codebase with little change.

**Content is separate from components.** Copy lives in `src/content/hero.ts` behind a `HeroContent` type. Swapping it for a Contentful fetch only changes where the object comes from; the components stay the same.

**Subtle motion with one easing curve.**
- Entrance: a short stagger (fade-up with a slight blur) for headline, copy, search and CTAs.
- "owed" changes from white to brand red, and an underline draws in.
- The hub draws its connectors, then loops signals from societies into Monetunes and out again. The loop is plain CSS `stroke-dashoffset`, so it costs no JavaScript per frame.
- `MotionConfig reducedMotion="user"` plus a `prefers-reduced-motion` CSS block: people who ask for less motion get a static hero.

**Improvement over the live site: the diagram on mobile.** monetunes.com hides the hub below the `md` breakpoint. Here it has a separate compact geometry for phones (not a scaled-down desktop SVG), so labels stay readable and phone visitors still see what Monetunes does.

**Performance.**
- `LazyMotion` + `domAnimation` cuts the Framer Motion bundle from about 54 KB to 38 KB gzipped.
- React and Motion are split into their own long-cached chunks.
- Inter is self-hosted: one 48 KB Latin variable-font file, preloaded, with `font-display: swap`.
- The diagram is inline SVG: no image requests, sharp on every screen.

**Accessibility.** Semantic `<header>`, `<nav>`, `<main>`, `<section>` and one `<h1>`; labelled input; `aria-live` validation; `aria-expanded` on menus; Escape closes menus; visible focus rings; skip link; descriptive `aria-label` on the diagram; error text uses a lighter red that passes WCAG AA contrast.

## Lighthouse (mobile, production build)

| Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| 99 | 100 | 100 | 69 * |

First Contentful Paint 1.5 s · Largest Contentful Paint 1.6 s

Measured on the live Vercel deployment in Chrome DevTools Lighthouse (mobile, incognito), after the logo optimization.

\* The SEO score is low on purpose. This demo is set to `noindex, nofollow` and its canonical link points to https://www.monetunes.com/, so a copy of their hero never gets indexed or competes with the real site. The SEO deduction comes from the "Page is blocked from indexing" check, which is the intended result.

## What I'd do next in production

- Replace the placeholder mark with the official logo SVG.
- Connect the search to the real royalty-estimate endpoint and track `hero_search_submitted` in Mixpanel, firing only after consent.
- Pre-render each route with its own title, description, canonical and `og:image` (see the SEO note in the proposal).