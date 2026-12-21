import type { MetadataRoute } from "next";
import { routes } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aakrutibranding.com";
  return routes.map((r) => ({ url: `${site}${r}`, changeFrequency: "monthly", priority: r === "/" ? 1 : 0.7 }));
}
