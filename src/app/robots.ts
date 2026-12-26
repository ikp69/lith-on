import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * /_next/ stays crawlable: it holds the CSS, scripts and optimised images
 * search engines need to render the pages. /design-system and /sketches are
 * kept out of search by noindex (page metadata and next.config.ts headers); a
 * Disallow here would stop crawlers from ever seeing that noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
