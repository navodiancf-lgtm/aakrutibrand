import DesignGrid from "@/components/DesignGrid";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/work/design/", "Design", "Identity, print and packaging design by Aakruti Branding: logos and stationery, brochures, calendars, event branding and beverage packaging.");

export default function Page() {
  const w = workPages[0];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line={w.line} crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <DesignGrid />
      <NextChapter href="/work/films/" label="Next in work" title="Films & motion" line={workPages[1].line} />
    </>
  );
}
