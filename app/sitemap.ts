import type { MetadataRoute } from "next";
import { designWork, projects, realEstateWork, reImg } from "@/lib/content";
import { caseStudies } from "@/lib/caseStudies";
import { guides } from "@/lib/guides";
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

// The day each page's content last changed, for <lastmod>. Update it only when the text or pictures change:
// Google ignores the dates of a site that moves them on every build. Guides carry their own `updated` date.
const changed: Record<string, string> = {
  "/": "2026-12-27",
  "/real-estate/": "2026-12-27",
  "/real-estate/brochure-design/": "2026-12-27",
  "/real-estate/social-media/": "2026-12-27",
  "/real-estate/performance-marketing/": "2026-12-27",
  "/real-estate/off-plan-launch/": "2026-12-27",
  "/real-estate/3d-renders/": "2026-12-27",
  "/about/": "2026-12-27",
  "/services/": "2026-12-22",
  "/services/logo-design/": "2026-12-22",
  "/services/brochure-design/": "2026-12-22",
  "/services/packaging-design/": "2026-12-22",
  "/services/social-media-marketing/": "2026-12-22",
  "/services/video-production/": "2026-12-22",
  "/services/website-design/": "2026-12-22",
  "/services/graphic-design/": "2026-12-22",
  "/guides/": "2026-12-27",
  "/work/": "2026-12-25",
  "/work/design/": "2026-12-22",
  "/work/films/": "2026-12-22",
  "/work/social/": "2026-12-25",
  "/work/social/siesta-farm/": "2026-12-22",
  "/work/social/kidney-care-hospital/": "2026-12-22",
  "/work/social/canstar-light/": "2026-12-22",
  "/work/apps/": "2026-12-22",
  "/work/projects/": "2026-12-25",
  "/work/projects/truevalue-holidays/": "2026-12-22",
  "/work/projects/gujarat-fire/": "2026-12-25",
  "/work/projects/pizza-bell/": "2026-12-25",
  "/work/projects/justnature/": "2026-12-22",
  "/work/projects/sahrova/": "2026-12-22",
  "/work/projects/lumarah/": "2026-12-22",
  "/work/projects/verandor/": "2026-12-22",
  "/work/projects/onewaycab/": "2026-12-22",
  "/work/projects/psm100au/": "2026-12-22",
  "/clients/": "2026-12-27",
  "/contact/": "2026-12-27",
  "/gujaratfire/": "2026-12-24",
  ...Object.fromEntries(guides.map((g) => [g.path, g.updated])),
};
const lastModified = (path: string) => {
  if (!changed[path]) throw new Error(`Add the date ${path} last changed to app/sitemap.ts`);
  return changed[path];
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((r) => ({ url: `${siteUrl}${r}`, lastModified: lastModified(r), images: images[r]?.map((src) => `${siteUrl}${src}`) })),
    // Client site served from public/gujaratfire/, not a page of ours
    { url: `${siteUrl}/gujaratfire/`, lastModified: lastModified("/gujaratfire/") },
  ];
}
