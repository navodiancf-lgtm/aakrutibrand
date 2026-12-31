import Services from "@/components/Services";
import Process from "@/components/Process";
import PageHead from "@/components/PageHead";
import NextChapter from "@/components/NextChapter";
import JsonLd from "@/components/JsonLd";
import { chapter, nextChapter, services } from "@/lib/content";
import { businessId, pageMeta, siteUrl } from "@/lib/seo";
import { servicePageFor } from "@/lib/servicePages";

export const metadata = pageMeta(
  "/services/",
  "Branding Agency in Vadodara: Services",
  "Logo design, brochures, packaging, social media marketing, films, photography, websites, software and SEO from one studio in Vadodara. See how we work.",
);

const servicesLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Aakruti Branding services",
  itemListElement: services.map((s, i) => {
    const page = servicePageFor(s.title);
    return {
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.items.join(", "),
        provider: { "@id": businessId },
        ...(page ? { url: `${siteUrl}/services/${page.slug}/` } : {}),
      },
    };
  }),
};

export default function ServicesPage() {
  const c = chapter("/services/");
  const next = nextChapter("/services/");
  return (
    <>
      <PageHead num={c.num} title={c.title} headline="Branding agency services in Vadodara" line="Branding, design, film, social media and web services from one studio in Vadodara: nine crafts, step by step." />
      <JsonLd data={servicesLd} />
      <Services />
      <Process />
      <NextChapter href={next.href} num={next.num} title={next.title} line={next.line} />
    </>
  );
}
