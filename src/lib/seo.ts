import type { Metadata } from "next";
import { OG_IMAGES } from "@/data/og-images";
import { SITE_URL } from "@/lib/site";

export const SITE_NAME = "Lith-On Bharat Energy";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const BRAND_SUFFIX = / \| Lith-On( Bharat Energy)?$/;
const DEFAULT_OG = "home";
/** Raise this when the cards are regenerated: /images is cached for a year. */
const OG_VERSION = 1;

/** "/" → "home", "/products/ci-261" → "products-ci-261" (also used by scripts/og-images.mjs). */
const ogSlug = (path: string) => path.slice(1).replaceAll("/", "-") || DEFAULT_OG;

/** The page's 1200 × 630 share card, or the homepage card when it has none. */
export function ogImageFor(path: string): string {
  const slug = ogSlug(path);
  return `/images/og/${OG_IMAGES.includes(slug) ? slug : DEFAULT_OG}.jpg?v=${OG_VERSION}`;
}

interface PageSeo {
  /** Route path, e.g. "/about". Sets the canonical link and og:url. */
  path: string;
  /** Aim for 60 characters or fewer, brand included. */
  title: string;
  /** Aim for 160 characters or fewer. */
  description: string;
  type?: "website" | "article";
  /** Byline and ISO date, for Insights posts. */
  article?: { author: string; published: string };
}

/**
 * Full metadata for one page. Next.js replaces `openGraph` and `twitter`
 * whole rather than merging them, so every page must set all of it: use this
 * helper on each new page.
 */
export function pageMetadata({ path, title, description, type = "website", article }: PageSeo): Metadata {
  const shareTitle = title.replace(BRAND_SUFFIX, "");
  const image = { url: ogImageFor(path), width: 1200, height: 630, alt: `${shareTitle}, ${SITE_NAME}` };
  const shared = { title: shareTitle, description, url: path, siteName: SITE_NAME, locale: "en_IN", images: [image] };
  return {
    title,
    description,
    ...(article ? { authors: [{ name: article.author }] } : {}),
    alternates: { canonical: path },
    openGraph: type === "article" ? { ...shared, type, publishedTime: article?.published, authors: article?.author } : { ...shared, type },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}
