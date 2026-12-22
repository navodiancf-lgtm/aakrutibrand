import About from "@/components/About";
import TextFx from "@/components/TextFx";
import Why from "@/components/Why";
import PageHead from "@/components/PageHead";
import AtAGlance from "@/components/AtAGlance";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about/",
  "About Our Branding Studio in Vadodara",
  "Meet Aakruti Branding, a founder-led design, film and digital studio in Vadodara, Gujarat. Led by Umang Patel, with 10+ years in graphic design.",
);

export default function AboutPage() {
  const c = chapter("/about/");
  const next = nextChapter("/about/");
  return (
    <>
      <PageHead num={c.num} title={c.title} line={c.line} />
      <About />
      <AtAGlance />
      <TextFx />
      <Why />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
