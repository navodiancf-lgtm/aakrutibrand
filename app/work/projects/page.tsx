import ProjectCards from "@/components/ProjectCards";
import WorkNav from "@/components/WorkNav";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter, workPages } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work/projects/",
  "Website projects",
  "Website projects by Aakruti Branding: TrueValue Holidays, PSM100, a cab booking website, a store redesign concept for Just Nature and three Dubai real estate concept sites.",
);

export default function Page() {
  const w = workPages[4];
  return (
    <>
      <PageHead num={chapter("/work/").num} title={w.label} line={w.line} crumbs={[{ href: "/work/", label: "Work" }]} />
      <WorkNav />
      <ProjectCards />
      <NextChapter {...nextChapter("/work/")} />
    </>
  );
}
