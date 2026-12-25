import CardLinks from "@/components/CardLinks";
import NextChapter from "@/components/NextChapter";
import PageHead from "@/components/PageHead";
import RelatedLinks from "@/components/RelatedLinks";
import { chapter } from "@/lib/content";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/guides/",
  "Branding Guides for Business Owners",
  "Free, practical guides from a Vadodara branding studio: real estate launch checklists for India and Dubai, a logo checklist and how to choose an agency.",
);

export default function Page() {
  const next = chapter("/work/");
  return (
    <>
      <PageHead num={chapter("/services/").num} title="Guides" line="What we would tell a friend before they spend money on design." />
      <section aria-labelledby="guides-title" className="bg-aakruti-cloud py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <h2 id="guides-title" className="h-section text-[clamp(32px,4vw,56px)]">
            Read before you print
          </h2>
          <CardLinks cards={guides.map((g) => ({ href: g.path, title: g.title, line: g.line }))} />
        </div>
      </section>
      <RelatedLinks title="Need a hand?" paths={["/services/logo-design/", "/real-estate/brochure-design/", "/services/social-media-marketing/"]} />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
