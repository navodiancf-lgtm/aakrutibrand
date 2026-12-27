# Aakruti Branding website

Scroll-driven, motion-graphics marketing site for Aakruti Branding. Brand, content and rules live in [CLAUDE.md](CLAUDE.md).

**Stack:** Next.js (static export) · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Lenis smooth scroll.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out, with https://www.aakrutibranding.com in OG, canonicals and sitemap
npm run e2e            # Playwright suite against ./out
E2E_URL=https://www.aakrutibranding.com/ npm run e2e   # same suite against the live site
```

## Pages (chapters)

| Route | Contents |
|---|---|
| `/` | Hero, numbers, real estate skyline (pinned), launch journey tower, Vadodara-to-Dubai band, Explore hub, call to action. The E2E fails above 10 screens |
| `/real-estate/` | Launch journey with deliverables, real estate gallery (filter + lightbox), current property clients, Dubai band |
| `/about/` | About, founder, values, vision & mission, LEGACIES text effect, Why Aakruti |
| `/services/` | Nine services rail, six-step process |
| `/guides/`, `/guides/<slug>/` | Practical guides (`lib/guides.ts`); legal points carry their sources |
| `/work/social/<slug>/` | Client case studies built from social posts (`lib/caseStudies.ts`); no results unless the owner supplies them |
| `/services/<slug>/`, `/real-estate/<slug>/` | Seven service and five real estate pages (`lib/servicePages.ts`), each written for one search such as "logo design company in Vadodara" |
| `/llms.txt` | Plain-text summary for AI assistants, built from the same copy |
| `/work/` | Hub with four doors: `/work/design/`, `/work/films/`, `/work/social/`, `/work/apps/` (shared sticky sub-nav) |
| `/clients/` | Client marquee, industries |
| `/contact/` | WhatsApp form, contact details, ways to work, FAQ |

Every inner page opens with `PageHead` (breadcrumb, layered title, chapter dots) and ends with `NextChapter`.
Header, footer, smooth scroll and the floating WhatsApp button live in `app/layout.tsx`; `app/template.tsx`
plays the tri-stripe sweep on each page change. Asset paths are root-absolute (`/gfx/...`).

## Where things are

| Path | What |
|---|---|
| `lib/content.ts` | All copy, services, clients, films, apps (single source for text) |
| `lib/gsap.ts` | GSAP setup + `useSectionMotion` (respects reduced motion, reverts on unmount) |
| `components/` | One file per section: Hero, Stats, Explore, About, TextFx, Services, Process, DesignGrid, Films, Social, Apps, Clients, Why (+ Ways, Faq), Contact, Footer |
| `lib/seo.ts` | Site URL, per-page metadata helper and the route list (sitemap, E2E). Titles up to 65 characters with the brand, descriptions up to 160 |
| `.claude/skills/` | `seo-audit`, `schema`, `ai-seo` and `content-strategy` skills for Claude Code, from skills.sh |
| `e2e/site.spec.ts` | End-to-end tests |
| `public/work` | Design portfolio (WebP) |
| `public/films` | `fNN.webp` poster · `fNN-p.mp4` 4s hover preview · `fNN.mp4` full film (854px, H.264) |
| `public/social` | Instagram creatives per client |
| `public/apps` | Website & software screenshots |
| `public/realestate` | Real estate creatives from the owner's PDF (team work before Aakruti) |
| `public/brand` | Official logo: `aakruti-logo.svg` (colour), `aakruti-logo-white.svg` (on Ink), `aakruti-logo.png` (schema). Favicon `app/icon.svg` and `app/apple-icon.png` use the first "a" of the logo |

## Scroll motion

- Hero: CSS intro (lines rise, hand-drawn underline draws), scroll parallax on phone and floating cards
- Stats: band wipes open, counters count up
- About: paragraph inks in word by word; founder photo in an Aakruti drop rotates into place
- TextFx: pinned giant "LEGACIES" with tri-colour extrusion layers fanning out, film card rising through
- Services: pinned horizontal rail of 9 cards with progress bar
- Process: gradient spine draws as you scroll, steps pop in
- Work: clip-path reveals with inner parallax, filterable film wall with hover previews and a player, scrolling social columns, stacking app cards
- Clients: marquees that speed up and skew with scroll velocity

## Dubai concept sites (`concepts/`)

Three pitch websites for fictional Dubai projects, a separate Vite project (GSAP, Lenis). Each page carries a
"Concept design by Aakruti Branding · not a real project" badge, is `noindex`, shows no prices and ends on WhatsApp.

| Concept | Idea | Live |
|---|---|---|
| Sahrova | drone flythrough scrubbed by the scroll, then a lift ride up through the residences | https://sahrova-concept.vercel.app |
| Lumarah | giant name behind a villa, layered parallax, live palm frond | https://lumarah-concept.vercel.app |
| Verandor | dark and cinematic, scroll walks through the glass doors | https://verandor-concept.vercel.app |

```bash
cd concepts && npm install && npm run build   # dist/<slug>/ for each concept
npm run smoke                                 # checks the build at 360, 768, 1440 and reduced motion
```

Deploy: copy `dist/<slug>` to a folder named `<slug>-concept` and run `vercel deploy --prod` there (one Vercel project
each). Assets and their prompts: `concepts/IMAGE-PROMPTS.md`.

## To do with the owner

- Aakruti's LinkedIn (address, hours, Instagram and Facebook are in)
