import type { MetadataRoute } from "next";
import { designWork, projects } from "@/lib/content";
import { guides } from "@/lib/guides";
import { routes, siteUrl } from "@/lib/seo";
import { realEstatePages, servicePages } from "@/lib/servicePages";

export const dynamic = "force-static";

// Portfolio pictures per page, so image search can find them
const images: Record<string, string[]> = {
  "/work/design/": designWork.map((w) => w.src),
  ...Object.fromEntries([...servicePages, ...realEstatePages].map((p) => [p.path, (p.work ?? []).map((w) => w.src)])),
  ...Object.fromEntries(projects.map((p) => [`/work/projects/${p.slug}/`, p.shots.map((s) => s.src)])),
};

// The day each page's content last changed, for <lastmod>. Update it only when the text or pictures change:
// Google ignores the dates of a site that moves them on every build. Guides carry their own `updated` date.
const changed: Record<string, string> = {
  "/": "2027-01-01",
  "/real-estate/": "2027-01-01",
  "/real-estate/brochure-design/": "2027-01-01",
  "/real-estate/social-media/": "2027-01-01",
  "/real-estate/performance-marketing/": "2027-01-01",
  "/real-estate/off-plan-launch/": "2027-01-01",
  "/real-estate/3d-renders/": "2027-01-01",
  "/about/": "2026-12-31",
  "/services/": "2026-12-31",
  "/services/logo-design/": "2027-01-01",
  "/services/brochure-design/": "2027-01-01",
  "/services/packaging-design/": "2027-01-01",
  "/services/social-media-marketing/": "2027-01-01",
  "/services/video-production/": "2027-01-01",
  "/services/website-design/": "2027-01-01",
  "/services/graphic-design/": "2027-01-01",
  "/guides/": "2026-12-27",
  "/work/": "2027-01-01",
  "/work/design/": "2027-01-01",
  "/work/films/": "2027-01-01",
  "/work/apps/": "2027-01-01",
  "/work/projects/": "2027-01-01",
  "/work/projects/truevalue-holidays/": "2027-01-01",
  "/work/projects/gujarat-fire/": "2027-01-01",
  "/work/projects/pizza-bell/": "2027-01-01",
  "/work/projects/justnature/": "2027-01-01",
  "/work/projects/psm100au/": "2027-01-01",
  "/work/projects/sahrova/": "2026-12-22",
  "/work/projects/lumarah/": "2026-12-22",
  "/work/projects/verandor/": "2026-12-22",
  "/work/projects/onewaycab/": "2026-12-22",
  "/clients/": "2027-01-01",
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
