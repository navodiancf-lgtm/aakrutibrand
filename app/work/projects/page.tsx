import ProjectCards from "@/components/ProjectCards";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import RelatedLinks from "@/components/RelatedLinks";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/projects/",
  "Website Design Projects",
  "Website design case studies by Aakruti Branding: travel, fire safety, restaurant, machinery and cab booking sites, plus Dubai real estate concepts.",
);

export default function Page() {
  const w = workPages[3];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} headline="Website design projects" line="Website design case studies, from first scroll to enquiry." crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <ProjectCards />
      <RelatedLinks title="Want work like this?" paths={["/services/website-design/"]} />
      <NextChapter {...nextChapter("/work/")} />
    </>
  );
}
