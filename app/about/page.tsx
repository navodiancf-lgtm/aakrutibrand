import About from "@/components/About";
import TextFx from "@/components/TextFx";
import Why from "@/components/Why";
import PageHead from "@/components/PageHead";
import AtAGlance from "@/components/AtAGlance";
import DubaiNote from "@/components/DubaiNote";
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
      <PageHead num={c.num} title={c.title} headline="About our Vadodara branding studio" line={c.line} />
      <About />
      <AtAGlance />
      <DubaiNote
        title="From Vadodara, for Dubai too"
        text="Our studio is in Vadodara, and we can work with real estate developers in Dubai and the UAE remotely. Our day covers 7:30am to 4:30pm Dubai time, so briefs and reviews can happen in your working hours."
        href="/real-estate/"
        label="Real estate branding"
      />
      <TextFx />
      <Why />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
