# CLAUDE.md — Aakruti Branding Website

This file gives Claude full context for building and maintaining the **Aakruti Branding** website.
Read it fully before writing code or copy. Everything here is the single source of truth for brand, content and rules.

---

## 1. Project

- **Goal:** the official website for Aakruti Branding, live at **https://www.aakrutibranding.com** (Vercel project `aakruti-branding`; DNS on GoDaddy, apex redirects to www; live since Dec 2026).
- **Type:** marketing website, mobile-first, fast, SEO-friendly. Main conversion = WhatsApp / call / email enquiry.
- **Target audience (owner, Dec 2026):** real estate developers, in India and in Dubai/UAE. Real estate leads the site (chapter 01, home sections). Dubai is a market we serve: never claim Dubai clients, a Dubai office, a Dubai number or AED figures unless the owner provides them.
- **Design reference:** the owner will share a reference design. Follow the reference for layout and interaction, but always apply this brand system (colours, type, logo, tone).
- **Stack:** not fixed yet. Decide with the owner once the reference arrives (default suggestion: Next.js + TypeScript + Tailwind, static export, deploy on Vercel or Cloudflare Pages).

## 2. Company facts (use exactly, do not invent more)

| Field | Value |
|---|---|
| Name | Aakruti Branding (always "Aakruti": capital A, double a) |
| Meaning | આકૃતિ, Gujarati/Sanskrit for "form, shape, figure". Line: "We give ideas a form." |
| Tagline | We don't create Brands, We build Legacies |
| What it is | Full-service branding, design, film and digital studio |
| Location | Vadodara, Gujarat, India |
| Studio address | Parivar Cross Road, Waghodia Road, Vadodara 390025, Gujarat, India |
| Studio hours | Mon to Fri, 9am to 6pm |
| Director | Umang Patel: 10+ years in graphic design, 2 years running the agency |
| Design since | 2018 |
| Phone / WhatsApp | +91 97148 46982 |
| WhatsApp link | https://wa.me/919714846982 |
| Studio email | info@aakrutibranding.com |
| Portfolio | https://www.behance.net/umangpatel999 |
| Instagram | https://www.instagram.com/aakruti_branding/ (@aakruti_branding) |
| Facebook | https://www.facebook.com/p/Aakruti-Branding-61571641832163/ |
| Director's portfolio site | https://umang-portfolio-woad.vercel.app |

**Numbers allowed on the site:** 10+ years design experience · 40+ brands · 50+ (51) films & motion pieces · 3 countries (India, USA, Canada) · 8 sites/apps live.
Do not add other stats, awards, testimonials or client quotes unless the owner provides them.

### Client names are off the site (owner, 1 Jan 2027)
A previous company objected to the work shown from client Instagram accounts. The owner asked for **every client name and every client Instagram post to come off the website**, and will send a new list of clients and work.
- Until then, do not show any client named in this file (6.6, 6.7, 6.8, 6.8b) on the site: not in text, titles, alt text, structured data or file names, and not as a logo or name inside an image or video. Those sections are kept as history only.
- Removed: `/work/social/` and its case studies, the client wall, real estate ads from the previous company, films and design pieces with a client name in the picture, and `/umangpatel`. An E2E test fails the build if a name comes back.
- To add the new clients: names go in `clients`, work in `designWork`, `films` and `projects` in `lib/content.ts`; remove those names from the E2E list if they are on it.
- **Exception (owner, same day):** every website on `/work/projects/` is back, with its name, because Aakruti built those sites itself. The full sites served on our domain keep running too.
- Aakruti's own Instagram and Facebook links stay.

## 3. Brand guidelines

### 3.1 Colours

| Token | Name | HEX | RGB | Use |
|---|---|---|---|---|
| `--yellow` | Spark Yellow | `#FFF200` | 255 242 0 | Highlights, accents. Text on it = Ink, never white |
| `--orange` | Energy Orange | `#FBB03B` | 251 176 59 | CTAs, key words, warmth |
| `--teal` | Trust Cyan | `#02D3D3` | 2 211 211 | Links, numbers, secondary headlines (the "u" drop in the logo) |
| `--teal-ink` | Deep Cyan | `#007A7A` | 0 122 122 | Small cyan text on white/Cloud (AA). Never use `#02D3D3` for text on white |
| `--grey` | Aakruti Grey | `#666666` | 102 102 102 | Wordmark, section headings |
| `--ink` | Ink | `#2E2E2E` | 46 46 46 | Body text, dark backgrounds |
| `--cyan` | Pop Cyan | `#02D3D3` | 2 211 211 | Same as Trust Cyan; hero accent ("Brands") |
| `--cloud` | Cloud | `#F4F4F2` | — | Light panels |
| `--line` | Line | `#E3E3E0` | — | Borders, dividers |

Since Dec 2026 the website uses the logo file's own colours (owner's request); older material may show the earlier yellow `#FBED21`, orange `#FAAF3B` and teal `#44C0C6`.
Balance: white ~55%, ink/grey ~20%, teal ~10%, orange ~8%, yellow ~7%.
The three drop colours always appear together in the order **yellow → orange → teal**.

```css
:root{
  --yellow:#FFF200; --orange:#FBB03B; --teal:#02D3D3; --teal-ink:#007A7A; --cyan:#02D3D3;
  --grey:#666666; --ink:#2E2E2E; --cloud:#F4F4F2; --line:#E3E3E0; --white:#FFFFFF;
}
```

```js
// tailwind.config theme.extend.colors
aakruti: { yellow:'#FFF200', orange:'#FBB03B', teal:'#02D3D3', 'teal-ink':'#007A7A', cyan:'#02D3D3',
           grey:'#666666', ink:'#2E2E2E', cloud:'#F4F4F2', line:'#E3E3E0' }
```

### 3.2 Typography

- **Brand font:** Nexa (Bold for headlines, Light/Regular for body). Use it only if the owner supplies licensed web font files.
- **Web fallback (default):** **Outfit** (Google Fonts) for body and UI, **Urbanist 800–900 italic** for section headings.
- **Section headings:** heavy, italic, UPPERCASE, Aakruti Grey (e.g. "SOCIAL MEDIA MARKETING").
- **Statement style (hero):** light lead-in words + one heavy coloured keyword:
  "We don't create **Brands** (cyan) / We build **Legacies** (orange)".
- Body 16–17px, line-height 1.5, left-aligned. Never justified.

### 3.3 Logo

- Lowercase rounded wordmark "aakruti" in Aakruti Grey with "branding" in light, widely spaced letters below.
- Three colour drops fill the letter counters: **yellow** (1st "a") = spark, **orange** (2nd "a") = energy, **cyan** ("u") = trust.
- Versions: full colour on white (primary) · white on Ink (reversed) · full colour on Cloud.
- Clear space = height of the letter "a" on all sides. Min size: 120px wide (digital), 30mm (print). Below that, drop "branding".
- **Never:** stretch, rotate, recolour, add effects or place on busy backgrounds. Never re-type the logo in a font.
- **On the website:** `public/brand/aakruti-logo.svg` (owner's SVG export, cropped to the artwork), `aakruti-logo-white.svg` (reversed, for Ink). The site palette now matches the logo's fills.
- **Source files (owner's PC):** `D:\Work\Aakruti\Logo\` → `Aakruti Logo.ai`, `Aakruti Logo.pdf` (vector; export SVG from here), `Aakruti-Logo.png`, `01.ai`, `Whatsapp cover.psd`.
- Existing website images: `D:\Work\Aakruti\Website\` → `desktop-image.jpg/.psd/.webp`, `mobile-image.jpg/.psd`, `wallpaper.jpg/.psd`, `wallpaper 2.jpg/.psd`. Check with the owner before using.

### 3.4 Graphic elements

- **Tri-stripe:** three equal blocks yellow | orange | teal, centred on the top and bottom edge of pages and sections. Most recognisable element after the logo.
- **The Aakruti drop:** a circle with one sharp corner (`border-radius:50% 50% 0 50%`), taken from the logo. Use for bullets, icons, image masks, card corners.
- **Sketch illustration:** hand-drawn pencil-style grey line art (the raised fist from the rate card cover). Hero/cover use, one per section.
- **Layout:** generous white space, left-aligned text, one focal point per section.
- **Photography:** real people, products, places. Bright natural light. No generic stock.

### 3.5 Tone of voice

- **We are:** confident, witty (smart, never cheap), clear (short sentences), warm (partner, not vendor), proud of craft.
- **We are not:** arrogant, jargon-heavy, generic ("best quality, best price"), pushy, careless with spelling.
- Sample lines:
  - CTA: "Have a project in mind? Let's build legacies."
  - "Your logo is the first handshake. Make it a firm one."
  - "Here is how we'll give your idea a form, step by step."
  - WhatsApp: "Thanks for reaching out! Tell us a little about your business and we'll get back with ideas today."
- Website copy in English. Hindi/Gujarati/Hinglish only if the owner asks.

## 4. Website rules

1. **Never show prices or rates** on the website. Pricing is shared only in proposals.
2. Never invent testimonials, client quotes, awards or numbers. Use only facts in this file.
3. Primary CTA everywhere: **WhatsApp** (`https://wa.me/919714846982`), plus call and email shown as text.
4. Contact form: no backend yet. Either build the message into a WhatsApp link (`https://wa.me/919714846982?text=...`) or wire it to a form service the owner approves.
5. Mobile-first. Must look right at 360px, 768px and 1440px. No horizontal scroll.
6. Performance: optimised images (WebP/AVIF), lazy loading, fonts with `display=swap`, Lighthouse 90+.
7. SEO: proper title/description per page, Open Graph image, LocalBusiness schema (Vadodara), sitemap, robots.txt.
8. Accessibility: alt text on all images, visible focus states, colour contrast AA (never white text on yellow).
9. The canonical site URL is https://www.aakrutibranding.com (set as the default in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`; override with `NEXT_PUBLIC_SITE_URL`).

## 5. Site map (suggested — adapt to the reference)

Home (single page or multi-page): Hero → About → Services → Process → Work (Design, Films, Social, Web & Apps) → Clients → Industries → Why Aakruti → Contact → Footer.

## 6. Content

### 6.1 Hero
- Statement: "We don't create **Brands**. We build **Legacies**."
- Sub: "Aakruti Branding is a full-service branding, design, film and digital studio based in Vadodara, Gujarat. We help businesses look as good as they really are, and then get seen by the people who matter."
- CTAs: "Start a project on WhatsApp" · "See our work"

### 6.2 About
"We give ideas a form." We started with one belief: a brand is not a logo, it is everything people feel when they meet your business. So we work across the whole journey, from the first sketch of a logo to the brochure on a sales desk, the reel on someone's phone, the website that closes the deal and the campaign that keeps it growing. Our team brings together graphic design, social media marketing, motion and film, photography, web development and custom software: one partner, one creative direction, one team accountable for the result. Our style is bold, impactful and premium.

**Founder's note (Umang Patel, Director):** "We don't just design, we build legacies. Every brand that walks into Aakruti deserves to walk out looking bigger, clearer and more confident than when it came in." More than ten years in graphic design, the last two building Aakruti into a studio where design, film, marketing and technology sit at the same table.

### 6.3 Vision, mission, values
- **Vision:** To be the creative partner growing businesses trust to turn them into brands that last, building legacies from Vadodara that are recognised across India and the world.
- **Mission:** (1) Give every business a brand identity that is clear, consistent and premium. (2) Bring design, film, marketing and technology under one roof. (3) Create work that drives real business results: enquiries, sales, trust and recall. (4) Build long-term partnerships on honest advice, transparent process and dependable delivery.
- **Values:** Bold by default · Strategy before style · Craft in every detail · One roof, one vision · Honest partnership · Results that last.

### 6.4 Services (9)
1. **Brand Identity:** logo design (multiple concepts with 3D mockups), identity systems, stationery (business card, envelope, letterhead), digital business cards, brand guidelines, rebranding.
2. **Creative & Print Design:** brochures (corporate, real estate incl. 2D planning drawings, product), leaflets, flyers, banners, standees, corporate presentations (slide design & animation), email newsletters, calendars, event branding, exhibition stall design.
3. **Packaging & Product Design:** packaging concepts with 3D mockups, labels, boxes, pouches, bottles, range architecture, print-ready artwork & printer coordination.
4. **Illustration:** pop art, portraits, sketches, character & mascot design, theme-based artwork.
5. **Social Media Marketing:** Facebook, Instagram, LinkedIn, X. Profile setup & optimisation, monthly content planner, creatives (posts, carousels, stories), posting & interaction, advanced audience building, paid ads setup & management, monthly reports, dedicated account manager (premium).
6. **Films, Animation & Motion:** brand ads, product launch films, motion graphics, kinetic typography, whiteboard & infographic animation, animated logos & intros, corporate films, presentation videos, reels, video editing, AI cinema & AI series.
7. **Photography & Cinematography:** corporate, product, event, wedding, modelling/portfolio shoots, HD cinematography, drone shoots.
8. **Websites, Apps & Software:** UI-UX, static & dynamic websites, e-commerce, web apps & PWAs, custom software & ERP, Windows desktop apps, domain/hosting/server, maintenance.
9. **Performance Marketing:** SEO, Google Ads (search, display, YouTube), WhatsApp marketing, email marketing.

### 6.5 Process
1. **Discover:** we listen: business, customers, competitors, goals.
2. **Plan & Propose:** clear direction, scope and timeline in a written proposal.
3. **Create:** designers, film-makers and developers build it; identity work comes with multiple concepts and mockups.
4. **Refine:** feedback and approvals over email or WhatsApp.
5. **Deliver & Launch:** print-ready files, web assets, live sites, published campaigns.
6. **Grow:** social, ads and ongoing support month after month.

### 6.6 Industries (with example clients)
Healthcare (Kidney Care Hospital, Total Health Solutions, PhysioMove USA) · Real Estate & Housing (Siesta Farm, Aadhar Housing Finance) · Education & Immigration (Foreign Buddy, High Glow Immigrations, Cambridge) · Manufacturing & Industrial (SRP Private Limited, Aeron Composite, Immense Industry) · Food & Hospitality (KB's Scoops & Bakes USA, Atithi) · Technology & Apps (Ovio) · EV, Energy & Lighting (GoCharge, Canstar Light Canada, Pramukh Solar) · Sports & Nutrition (A4 Power Strikers, Riddhi Sports Nutrition, Athlento) · Retail, Lifestyle & Interiors (Bagline, Arcedior, Arris Concepts, Ketan Decorators) · Travel (Lookback Travel, Indian Weekender, Goa Daddy) · Events (Raas Ni Raat, Unbox Tunes) · Professional Services (Sanjay Mehta Associates, Jupiter Enterprise, Mobility Plus).

### 6.7 Clients (wall)
PhysioMove, Foreign Buddy, A4 Power Strikers, Jupiter Enterprise (★ key social clients), KB's Scoops & Bakes, SRP Private Limited, Kidney Care Hospital, Canstar Light, Sanjay Mehta Associates, Total Health Solutions, GoCharge, Ovio, Raas Ni Raat, Ketan Decorators, Siesta Farm, Aadhar Housing Finance, Indian Weekender, Unbox Tunes, Arris Concepts, Bagline, Cambridge, Boss, Atithi, Arcedior, Alpha Mortal, Aeron Composite, VMC, SUC, Zeno, SUS, The Outdoors, High Glow Immigrations, Mobility Plus, Lookback Travel, Phoenix, TWIS, Goa Daddy, Immense Industry, Riddhi Sports Nutrition, Ahnlich's, BDQ IND, Pramukh Solar.
Countries: India · USA (PhysioMove, KB's Scoops & Bakes, Texas) · Canada (Canstar Light).

### 6.8 Portfolio

**Design (selected work, images on the director's portfolio site `/assets/work/p1.jpg` … `p11.jpg` and Behance):**
1. Logo & Stationery Design (Goa Daddy) · 2. Industrial Branding · 3. Creative Sports Nutrition · 4. Jewellery Branding · 5. Event Branding · 6. Slot Machine Game Design · 7. Creative Print Media · 8. Calendar Customized Design · 9. Kayak Brochure Project · 10. Beverages Packaging Design · 11. Beverages Company Brochure

**Films & motion (51 total: 19 brand ads, 17 motion graphics, 8 reels, 6 corporate & docs, 1 AI series):**
| # | Title | Client | Type | Format |
|---|---|---|---|---|
| 1 | Lost in Time with Aara | YouTube AI series | AI cinema | 16:9 series |
| 2 | Built on Relationships: corporate film | SUC | Corporate | 16:9 · 4:00 |
| 3 | Break the Glass Ceiling | — | Motion | 16:9 · 1:00 |
| 4 | Showroom presenter film | Arris Concepts | Brand ad | 1:1 · 0:26 |
| 5 | Conquer the World: bag launch | Bagline | Brand ad | 9:16 · 0:28 |
| 6 | Kinetic type: Satisfied | — | Motion | 1:1 · 0:43 |
| 7 | Low Motility: doctor explainer | Kidney Care Hospital | Motion | 9:16 · 0:48 |
| 8 | Business deal promo | — | Motion | 1:1 · 0:49 |
| 9 | Some Enjoy the Challenge | Alpha Mortal | Brand ad | 9:16 · 0:44 |
| 10 | Custom workspace furniture | Arcedior | Brand ad | 9:16 · 0:48 |
| 11 | Vega rollator launch | Mobility Plus | Brand ad | 9:16 · 0:33 |
| 12 | Different Province: immigration explainer | High Glow Immigrations | Motion | 9:16 · 0:28 |

**Social media clients (Instagram):** PhysioMove (@physiomove.us, USA) · Foreign Buddy (@foreignbuddyofficial) · A4 Power Strikers (@a4powerstrikers) · Jupiter Enterprise (@jupiterenterprise) · KB's Scoops & Bakes (@kbsscoops, Texas) · SRP Private Limited (@srp_private_limited) · Kidney Care Hospital (@kidneycare_hospital) · Canstar Light (@canstarlightca, Canada) · Sanjay Mehta Associates (@sanjay_mehta_associates) · Total Health Solutions (@total_health_solutions_) · GoCharge (@gocharge_evcharger) · Ovio (@ovio_official_) · Ketan Decorators (@ketandecoratorsvadodara) · Siesta Farm (@siesta.farm) · Raas Ni Raat (@raas_ni_raat)

**Web, apps & software (built and live):**
| Product | Type | Link | One-liner |
|---|---|---|---|
| WedLink Invites | Web platform | wedlinkinvites.in | Wedding invite websites, 13 motion themes, RSVP, admin dashboard |
| QR Print | Windows app + server | qr-print-server.vercel.app | Scan QR, send files from phone, print in one click; UPI billing |
| TeamLink | Desktop messenger | Windows · macOS · Linux | Serverless office chat for 30+ people, E2E encryption |
| KagazScan | Web app / PWA | scanner-one-phi.vercel.app | In-browser document scanner, ID-card mode, PDF export |
| Folio | Web app / PDF editor | fiolo-iota.vercel.app | Edit, sign, merge, split, compress, OCR PDFs offline |
| TypeRoll | Web app / notes | typeroll-notes.netlify.app | Typewriter-style notes for phone, Google Docs sync |
| Athlento Old School | Website / web app | athlentooldschool.vercel.app | Calisthenics platform, 50+ routines, 30-day challenges |
| Pramukh Solar | Corporate website | pramukh-solar-live.vercel.app | Bilingual solar site, PM Surya Ghar subsidy estimator |

### 6.8b Real estate work (team history)
From the owner's PDF "Real Estate Work" (marked "the work we did in our previous company"): social and print ads for Shreenathji Palace and Shreenathji Aangan (Shreenathji Builders), Mayur (Bhayli), Shree Aarna Sky Waves (Shree Aarna) and Aarya Bliss (Vaishnavi Developers), all Vadodara. Show it as earlier work by our team, made before Aakruti Branding. Do not add these developers to the client wall, industries or the 40+ count unless the owner says they are Aakruti clients now. Keep prices out of alt text and captions.

### 6.9 Why Aakruti
1. Everything under one roof: identity, print, packaging, films, social, websites, software.
2. Founder-led creative direction: 10+ years of design on every project.
3. Bold, premium output: looks like a much bigger company.
4. Design that can be built: we ship real software, so designs are practical.
5. Proven across sectors and borders: 40+ brands, India, USA, Canada.
6. Clear process, quick approvals: written scopes, honest timelines, approvals on email/WhatsApp.

**Ways to work with us:** Project (fixed scope) · Monthly retainer (social, content, ads) · Launch partner (end-to-end for new businesses).

### 6.10 Contact / footer
"Have a project in mind? Let's build legacies."
Call/WhatsApp +91 97148 46982 · info@aakrutibranding.com · Parivar Cross Road, Waghodia Road, Vadodara 390025 · Mon to Fri, 9am to 6pm · Instagram @aakruti_branding · Facebook · Behance: behance.net/umangpatel999 · © Aakruti Branding.

## 7. Still to confirm with the owner
- Aakruti's LinkedIn (Instagram and Facebook confirmed above)
- Real testimonials (if any) and permission to show client logos
- Portfolio images and showreel/video files (sources: Behance, director's portfolio site)
- Licensed Nexa web font files (else stay on Outfit + Urbanist)
- Hosting choice (Vercel / Cloudflare) and form handling
