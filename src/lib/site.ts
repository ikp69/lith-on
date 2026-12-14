const TRAILING_SLASHES = /\/+$/;

/**
 * The site's public origin, used for canonical links, Open Graph URLs, the
 * sitemap, robots.txt and JSON-LD. One setting per deploy (SITE_URL):
 *   staging    https://new.lith-onbharat.com
 *   production https://lith-on.com (the default)
 * Pages are prerendered, so this is read at build time: in Coolify the
 * variable must be available at buildtime (the Dockerfile declares the ARG).
 */
export const SITE_URL = (process.env.SITE_URL || "https://lith-on.com").replace(
  TRAILING_SLASHES,
  ""
);
