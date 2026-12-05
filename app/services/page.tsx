import Services from "@/components/Services";
import Process from "@/components/Process";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapters } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services/",
  "Services",
  "Brand identity, print, packaging, illustration, social media, films, photography, websites and software, plus a six-step process from discovery to growth.",
);

export default function ServicesPage() {
  const c = chapters[1];
  const next = chapters[2];
  return (
    <>
      <PageHead num={c.num} title={c.title} line={c.line} />
      <Services />
      <Process />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
