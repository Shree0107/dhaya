import type { MetadataRoute } from "next";
import { nav, seo } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: new URL(n.href, seo.siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: n.href === "/" ? 1 : 0.8,
  }));
}
