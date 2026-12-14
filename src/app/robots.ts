import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * On Vercel, only the production deployment may be indexed. Preview deployments
 * (every branch and pull request) tell crawlers to stay out, so they never compete
 * with betweenglobal.com in search results.
 */
export default function robots(): MetadataRoute.Robots {
  const env = process.env.VERCEL_ENV;
  if (env && env !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
