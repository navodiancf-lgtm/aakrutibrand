import Contact from "@/components/Contact";
import { Faq, Ways } from "@/components/Why";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import { chapter } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact/",
  "Contact",
  "Start a project with Aakruti Branding on WhatsApp, call +91 97148 46982 or email info@aakrutibranding.com. Studio on Waghodia Road, Vadodara, open Mon to Fri, 9am to 6pm.",
);

export default function ContactPage() {
  const c = chapter("/contact/");
  return (
    <>
      <PageHead num={c.num} title={c.title} line="Tell us a little about your business and we'll get back with ideas today." />
      <Contact />
      <Ways />
      <Faq />
      <NextChapter href="/work/" label="Before you go" title="See the work" line="Design, films, social and software we have shipped." />
    </>
  );
}
