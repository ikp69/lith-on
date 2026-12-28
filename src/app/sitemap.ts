import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { HOME_PRODUCTS, homeProductPath } from "@/data/home-products";
import { PRODUCTS_DATA } from "@/data/products";
import { SITE_URL } from "@/lib/site";

const STATIC_PATHS = [
  "",
  "/products",
  "/products/battery-energy-storage-systems",
  "/products/home",
  "/solutions",
  "/industries",
  "/technology",
  "/case-studies",
  "/case-studies/invertis-university",
  "/case-studies/residential-society-500",
  "/case-studies/ev-charging-hub",
  "/grid-services",
  "/certifications",
  "/services",
  "/financing",
  "/resources",
  "/calculator",
  "/about",
  "/capabilities",
  "/why-lith-on",
  "/distributor",
  "/warranty-and-support",
  "/sustainability",
  "/faqs",
  "/blog",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/sitemap",
];

/**
 * lastModified only on Insights posts, which carry real dates: the build time is not when a page changed, and Google
 * ignores the field once it proves unreliable. It also ignores priority and
 * changeFrequency.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...PRODUCTS_DATA.map((p) => `/products/${p.slug}`), ...HOME_PRODUCTS.map(homeProductPath)];
  return [...paths.map((path) => ({ url: `${SITE_URL}${path}` })), ...BLOG_POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.published }))];
}
