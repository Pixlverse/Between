import type { MetadataRoute } from "next";
import { pages, site } from "@/lib/site";

const updated = "2026-12-17";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${pages.what}`, lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${pages.build}`, lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}${pages.team}`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}${pages.work}`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}${pages.collective}`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}${pages.beyond}`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
  ];
}
