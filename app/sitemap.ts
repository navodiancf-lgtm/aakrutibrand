import type { MetadataRoute } from "next";
import { designWork, projects, realEstateWork, reImg } from "@/lib/content";
import { caseStudies } from "@/lib/caseStudies";
import { routes, siteUrl } from "@/lib/seo";
import { realEstatePages, servicePages } from "@/lib/servicePages";

export const dynamic = "force-static";

// Portfolio pictures per page, so image search can find them
const images: Record<string, string[]> = {
  "/work/design/": designWork.map((w) => w.src),
  "/real-estate/": realEstateWork.flatMap((p) => p.creatives.map((c) => reImg(c.id))),
  ...Object.fromEntries([...servicePages, ...realEstatePages].map((p) => [p.path, p.work.map((w) => w.src)])),
  ...Object.fromEntries(caseStudies.map((c) => [c.path, c.posts.map((p) => p.src)])),
  ...Object.fromEntries(projects.map((p) => [`/work/projects/${p.slug}/`, p.shots.map((s) => s.src)])),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((r) => ({ url: `${siteUrl}${r}`, images: images[r]?.map((src) => `${siteUrl}${src}`) })),
    // Client site served from public/gujaratfire/, not a page of ours
    { url: `${siteUrl}/gujaratfire/` },
  ];
}
