import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const baseUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, "") : undefined;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(baseUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
