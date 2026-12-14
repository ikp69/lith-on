import type { BlogPost } from "@/data/blog";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL;

/**
 * Article structured data for an Insights post (docs/REDESIGN_PLAN.md Phase 3).
 * No datePublished: src/data/blog.ts leaves dates out until the owner sets
 * them, and an invented date would be a false claim. Add it here when the
 * data carries one. "<" is escaped so post text can never close the script.
 */
export function ArticleJsonLd({ post }: { post: BlogPost }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    articleSection: post.topic,
    url: `${SITE}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "Lith-On Bharat Energy Private Limited", url: SITE },
    publisher: { "@type": "Organization", name: "Lith-On Bharat Energy Private Limited", url: SITE },
  };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inline; content is our own data, with "<" escaped
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
