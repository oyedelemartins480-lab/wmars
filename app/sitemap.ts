import type { MetadataRoute } from "next";
import { SITE, PROJECTS } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/team`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/updates`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...PROJECTS.map((p) => ({ url: `${SITE.url}/projects/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
