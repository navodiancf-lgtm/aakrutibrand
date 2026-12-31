import WorkHub from "@/components/WorkHub";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/",
  "Our Work: Branding, Films & Websites",
  "See Aakruti Branding's work: logo and packaging design, brand films and motion graphics, Instagram feeds, and websites and apps that are live.",
);

export default function WorkPage() {
  const c = chapter("/work/");
  const next = nextChapter("/work/");
  return (
    <>
      <PageHead num={c.num} title={c.title} headline="Our work: branding, films and websites" line="Branding, packaging, films, social media and websites we have shipped." />
      <WorkNav />
      <WorkHub />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
