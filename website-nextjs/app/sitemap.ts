import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/whitepaper`, lastModified: now, priority: 0.8 },
    { url: `${site.url}/app`, lastModified: now, priority: 0.6 },
  ];
}
