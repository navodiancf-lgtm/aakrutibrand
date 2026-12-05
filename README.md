# Aakruti Branding website

Scroll-driven, motion-graphics marketing site for Aakruti Branding. Brand, content and rules live in [CLAUDE.md](CLAUDE.md).

**Stack:** Next.js (static export) · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Lenis smooth scroll.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out (deploy to Vercel or Cloudflare Pages)
```

## Where things are

| Path | What |
|---|---|
| `lib/content.ts` | All copy, services, clients, films, apps (single source for text) |
| `lib/gsap.ts` | GSAP setup + `useSectionMotion` (respects reduced motion, reverts on unmount) |
| `components/` | One file per section: Hero, Stats, About, TextFx, Services, Process, Work (Design, Films, Social, Apps), Clients, Why, Contact, Footer |
| `public/work` | Design portfolio (WebP) |
| `public/films` | `fNN.webp` poster · `fNN-p.mp4` 4s hover preview · `fNN.mp4` full film (854px, H.264) |
| `public/social` | Instagram creatives per client |
| `public/apps` | Website & software screenshots |

## Scroll motion

- Hero: CSS intro (lines rise, hand-drawn underline draws), scroll parallax on phone and floating cards
- Stats: band wipes open, counters count up
- About: paragraph inks in word by word; founder photo in an Aakruti drop rotates into place
- TextFx: pinned giant "LEGACIES" with tri-colour extrusion layers fanning out, film card rising through
- Services: pinned horizontal rail of 9 cards with progress bar
- Process: gradient spine draws as you scroll, steps pop in
- Work: clip-path reveals with inner parallax, filterable film wall with hover previews and a player, scrolling social columns, stacking app cards
- Clients: marquees that speed up and skew with scroll velocity

## To do with the owner

- Official logo SVG → `/public/brand/aakruti-logo.svg`, then swap `BrandMark` in `components/Brand.tsx`
- Office address & hours (footer + LocalBusiness schema), Aakruti's own social handles
- Set `NEXT_PUBLIC_SITE_URL` once the domain is live
