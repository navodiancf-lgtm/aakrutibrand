import About from "@/components/About";
import TextFx from "@/components/TextFx";
import Why from "@/components/Why";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about/",
  "About",
  "Aakruti Branding gives ideas a form: a founder-led branding, design, film and digital studio in Vadodara, Gujarat, led by Umang Patel.",
);

export default function AboutPage() {
  const c = chapter("/about/");
  const next = nextChapter("/about/");
  return (
    <>
      <PageHead num={c.num} title={c.title} line={c.line} />
      <About />
      <TextFx />
      <Why />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
