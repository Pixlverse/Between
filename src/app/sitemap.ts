import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add the Team, What we do, Work and Build your room pages here as they are built.
  return [{ url: site.url, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 1 }];
}
