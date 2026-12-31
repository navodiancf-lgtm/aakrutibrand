import DesignGrid from "@/components/DesignGrid";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import RelatedLinks from "@/components/RelatedLinks";
import NextChapter from "@/components/NextChapter";
import { chapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/design/",
  "Logo, Brochure & Packaging Design Work",
  "Logo and stationery design, brochures, calendars, event branding and beverage packaging designed by Aakruti Branding, Vadodara.",
);

export default function Page() {
  const w = workPages[0];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} headline="Logo, brochure and packaging design work" line="Logos, stationery, brochures, event branding and packaging." crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <DesignGrid />
      <RelatedLinks title="Want work like this?" paths={["/services/logo-design/", "/services/brochure-design/", "/services/packaging-design/", "/services/graphic-design/"]} />
      <NextChapter href="/work/films/" label="Next in work" title="Films & motion" line={workPages[1].line} />
    </>
  );
}
