import Clients from "@/components/Clients";
import PageHead from "@/components/PageHead";
import DubaiNote from "@/components/DubaiNote";
import NextChapter from "@/components/NextChapter";
import { chapter, nextChapter } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/clients/",
  "Clients & Industries We Work With",
  "40+ brands in India, the USA and Canada work with Aakruti Branding, from healthcare and real estate to food, energy, sports and travel.",
);

export default function ClientsPage() {
  const c = chapter("/clients/");
  const next = nextChapter("/clients/");
  return (
    <>
      <PageHead num={c.num} title={c.title} line={c.line} />
      <Clients />
      <DubaiNote
        title="Building in Dubai or the UAE?"
        text="Our clients so far are in India, the USA and Canada. We can work with developers in Dubai and the UAE the same way: remotely, with approvals over email or WhatsApp."
        href="/real-estate/off-plan-launch/"
        label="Off-plan launch"
      />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
