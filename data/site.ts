/**
 * Base URL of the site. Priority: NEXT_PUBLIC_SITE_URL env var, then the
 * production domain. Used for metadataBase, canonical, sitemap, robots and
 * JSON-LD so every absolute URL comes from a single source of truth.
 */
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://kitemprendedor.nisqakuna.com",
);

export const SITE_ORIGIN = SITE_URL.origin;
