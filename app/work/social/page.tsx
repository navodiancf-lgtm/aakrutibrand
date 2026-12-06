import Social from "@/components/Social";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/work/social/", "Social", "Instagram feeds Aakruti Branding plans, designs and runs for brands in India, the USA and Canada.");

export default function Page() {
  const w = workPages[2];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line={w.line} crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <Social />
      <NextChapter href="/work/apps/" label="Next in work" title="Web & apps" line={workPages[3].line} />
    </>
  );
}
