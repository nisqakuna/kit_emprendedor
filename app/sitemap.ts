import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL.href,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
