import Films from "@/components/Films";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import RelatedLinks from "@/components/RelatedLinks";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/films/",
  "Brand Films & Motion Graphics",
  "Watch brand ads, motion graphics, reels, corporate films and AI cinema made by Aakruti Branding in Vadodara, each shown in its real format.",
);

export default function Page() {
  const w = workPages[1];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line="Brand films, motion graphics, reels and AI cinema." crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <Films />
      <RelatedLinks title="Want work like this?" paths={["/services/video-production/", "/services/social-media-marketing/"]} />
      <NextChapter href="/work/social/" label="Next in work" title="Social" line={workPages[2].line} />
    </>
  );
}
