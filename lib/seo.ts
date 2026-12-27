import type { Metadata } from "next";
import { caseStudies } from "./caseStudies";
import { founder } from "./content";
import { guides } from "./guides";
import { realEstatePages, servicePages } from "./servicePages";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aakrutibranding.com";
export const businessId = `${siteUrl}/#business`;

const ogImage = { url: "/og.png", width: 1200, height: 630, alt: "Aakruti Branding: We don't create Brands, We build Legacies" };

// Per-page title, description, canonical and Open Graph (CLAUDE.md rule 7).
// Keep title + " | Aakruti Branding" within 65 characters and the description within 160: Google cuts longer ones.
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Aakruti Branding",
      title: `${title} | Aakruti Branding`,
      description,
      locale: "en_IN",
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: `${title} | Aakruti Branding`, description, images: ["/og.png"] },
  };
}

// Article schema for guides; written by the director, published by the studio
export const articleLd = (a: { path: string; headline: string; description: string; published: string; updated: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.headline,
  description: a.description,
  datePublished: a.published,
  dateModified: a.updated,
  mainEntityOfPage: `${siteUrl}${a.path}`,
  image: `${siteUrl}${ogImage.url}`,
  author: { "@type": "Person", name: founder.name, jobTitle: founder.role, url: `${siteUrl}/about/`, worksFor: { "@id": businessId } },
  publisher: { "@id": businessId },
});

export const routes: string[] = [
  "/",
  "/real-estate/",
  ...realEstatePages.map((p) => p.path),
  "/about/",
  "/services/",
  ...servicePages.map((p) => p.path),
  "/guides/",
  ...guides.map((g) => g.path),
  "/work/",
  "/work/design/",
  "/work/films/",
  "/work/social/",
  ...caseStudies.map((c) => c.path),
  "/work/apps/",
  "/work/projects/",
  "/work/projects/truevalue-holidays/",
  "/work/projects/gujarat-fire/",
  "/work/projects/pizza-bell/",
  "/work/projects/justnature/",
  "/work/projects/sahrova/",
  "/work/projects/lumarah/",
  "/work/projects/verandor/",
  "/work/projects/onewaycab/",
  "/work/projects/psm100au/",
  "/clients/",
  "/contact/",
];
