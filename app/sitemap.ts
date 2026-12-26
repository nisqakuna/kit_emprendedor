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
    {
      url: new URL("/privacidad", SITE_URL).href,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
