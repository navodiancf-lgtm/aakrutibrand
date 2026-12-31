import CardLinks from "@/components/CardLinks";
import Social from "@/components/Social";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import RelatedLinks from "@/components/RelatedLinks";
import NextChapter from "@/components/NextChapter";
import { caseStudies } from "@/lib/caseStudies";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/social/",
  "Social Media Marketing Work",
  "Instagram posts designed by the Aakruti Branding team for healthcare, food, energy and retail brands in India, the USA and Canada.",
);

export default function Page() {
  const w = workPages[2];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} headline="Social media marketing work" line="Social media posts our team has designed." crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <Social />
      <section aria-labelledby="cases-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <h2 id="cases-title" className="h-section text-[clamp(32px,4vw,56px)]">
            Case studies
          </h2>
          <CardLinks cards={caseStudies.map((c) => ({ href: c.path, title: c.title, line: c.line, img: c.posts[0].src, alt: c.posts[0].alt }))} />
        </div>
      </section>
      <RelatedLinks title="Want work like this?" paths={["/services/social-media-marketing/", "/real-estate/social-media/"]} />
      <NextChapter href="/work/apps/" label="Next in work" title="Web & apps" line={workPages[3].line} />
    </>
  );
}
