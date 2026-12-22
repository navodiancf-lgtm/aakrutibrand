import Clients from "@/components/Clients";
import PageHead from "@/components/PageHead";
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
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
