import WorkHub from "@/components/WorkHub";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/",
  "Work",
  "Selected work by Aakruti Branding: identity and packaging design, brand films and motion, social media feeds, and websites and apps that are live.",
);

export default function WorkPage() {
  const c = chapter("/work/");
  const next = nextChapter("/work/");
  return (
    <>
      <PageHead num={c.num} title={c.title} line={c.line} />
      <WorkNav />
      <WorkHub />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
