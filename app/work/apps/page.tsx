import Apps from "@/components/Apps";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import RelatedLinks from "@/components/RelatedLinks";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/apps/",
  "Websites, Web Apps & Software",
  "Websites, web apps and Windows software designed and built by Aakruti Branding in Vadodara: invites, printing, PDF tools, team chat and more, all live.",
);

export default function Page() {
  const w = workPages[3];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line="Websites, web apps and custom software, live." crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <Apps />
      <RelatedLinks title="Want work like this?" paths={["/services/website-design/"]} />
      <NextChapter href="/work/projects/" label="Next in work" title="Projects" line={workPages[4].line} />
    </>
  );
}
