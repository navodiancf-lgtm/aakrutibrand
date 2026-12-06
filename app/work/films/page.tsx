import Films from "@/components/Films";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/work/films/", "Films & motion", "Brand ads, motion graphics, reels, corporate films and AI cinema by Aakruti Branding, each shown in its real format.");

export default function Page() {
  const w = workPages[1];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line={w.line} crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <Films />
      <NextChapter href="/work/social/" label="Next in work" title="Social" line={workPages[2].line} />
    </>
  );
}
