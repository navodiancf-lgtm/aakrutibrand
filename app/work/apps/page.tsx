import Apps from "@/components/Apps";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/work/apps/", "Web & apps", "Websites, web apps and Windows software designed and built by Aakruti Branding, all live.");

export default function Page() {
  const w = workPages[3];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line={w.line} crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <Apps />
      <NextChapter href="/work/projects/" label="Next in work" title="Projects" line={workPages[4].line} />
    </>
  );
}
