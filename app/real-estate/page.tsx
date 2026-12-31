import Link from "next/link";
import PageHead from "@/components/PageHead";
import LaunchJourney from "@/components/LaunchJourney";
import RealEstateGallery from "@/components/RealEstateGallery";
import DubaiBand from "@/components/DubaiBand";
import FaqList from "@/components/FaqList";
import RelatedLinks from "@/components/RelatedLinks";
import NextChapter from "@/components/NextChapter";
import { Arrow, Drops } from "@/components/Brand";
import { chapter, nextChapter, projects, realEstateFaqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/real-estate/",
  "Real Estate Marketing for Dubai Developers",
  "Real estate marketing for developers in Dubai and across India: project logos, brochures, launch films, social media, ads and websites from one studio.",
);

// property and interiors brands on Aakruti's own client list (CLAUDE.md 6.6), with where to see the work
const current = [
  { name: "Siesta Farm", what: "Social media case study", href: "/work/social/siesta-farm/" },
  { name: "Aadhar Housing Finance", what: "Motion explainer", href: "/work/films/" },
  { name: "Arris Concepts", what: "Showroom film", href: "/work/films/" },
  { name: "Arcedior", what: "Workspace furniture film", href: "/work/films/" },
];

export default function RealEstatePage() {
  const c = chapter("/real-estate/");
  const next = nextChapter("/real-estate/");
  return (
    <>
      <PageHead num={c.num} title={c.title} headline="Real estate branding and marketing for Dubai and India" line={c.line} />
      <LaunchJourney detail />
      <RealEstateGallery />
      <section aria-labelledby="re-now-title" className="bg-aakruti-cloud py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <p className="eyebrow">
            <Drops size={8} /> With Aakruti today
          </p>
          <h2 id="re-now-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
            Property &amp; interiors
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {current.map((b) => (
              <li key={b.name}>
                <Link
                  href={b.href}
                  className="group flex h-full items-end justify-between gap-3 rounded-[22px] rounded-br-[6px] border border-aakruti-line bg-white p-5 transition-colors hover:border-aakruti-ink"
                >
                  <span>
                    <span className="block font-display text-xl font-black uppercase italic leading-tight text-aakruti-ink">{b.name}</span>
                    <span className="mt-1 block text-sm text-aakruti-grey">{b.what}</span>
                  </span>
                  <Arrow className="h-4 w-4 shrink-0 text-aakruti-ink transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="re-concepts-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <p className="eyebrow">
            <Drops size={8} /> Dubai concept sites
          </p>
          <h2 id="re-concepts-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
            Launch websites
          </h2>
          <p className="mt-4 max-w-2xl text-aakruti-grey">
            Three fictional Dubai projects we built to show how a website can sell a launch before the first brick is laid.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {projects
              .filter((p) => p.sector === "Real estate")
              .map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/projects/${p.slug}/`}
                    className="group block overflow-hidden rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-aakruti-cloud transition-colors hover:border-aakruti-ink"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.shots[0].src} alt={p.shots[0].alt} loading="lazy" width={1440} height={900} className="aspect-[16/10] w-full object-cover object-top" />
                    <span className="flex items-end justify-between gap-3 p-5">
                      <span>
                        <span className="block font-display text-xl font-black uppercase italic leading-tight text-aakruti-ink">{p.name}</span>
                        <span className="mt-1 block text-sm text-aakruti-grey">{p.line}</span>
                      </span>
                      <Arrow className="h-4 w-4 shrink-0 text-aakruti-ink transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
      <DubaiBand />
      <FaqList faqs={realEstateFaqs} title="Developers ask" />
      <RelatedLinks title="Go deeper" paths={["/guides/what-is-real-estate-branding/", "/guides/real-estate-launch-checklist/", "/guides/dubai-off-plan-launch-checklist/", "/real-estate/off-plan-launch/", "/real-estate/brochure-design/", "/real-estate/social-media/", "/real-estate/performance-marketing/", "/real-estate/3d-renders/", "/services/video-production/", "/services/website-design/"]} />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
