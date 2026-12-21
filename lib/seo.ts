import type { Metadata } from "next";

const ogImage = { url: "/og.png", width: 1200, height: 630, alt: "Aakruti Branding: We don't create Brands, We build Legacies" };

// Per-page title, description, canonical and Open Graph (CLAUDE.md rule 7)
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

export const routes = [
  "/",
  "/real-estate/",
  "/about/",
  "/services/",
  "/work/",
  "/work/design/",
  "/work/films/",
  "/work/social/",
  "/work/apps/",
  "/work/projects/",
  "/work/projects/truevalue-holidays/",
  "/work/projects/justnature/",
  "/work/projects/sahrova/",
  "/work/projects/lumarah/",
  "/work/projects/verandor/",
  "/work/projects/onewaycab/",
  "/work/projects/psm100au/",
  "/clients/",
  "/contact/",
] as const;
