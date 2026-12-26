import { ORGANIZATION_ID, SITE_NAME, ogImageFor } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "./JsonLd";

interface Props {
  path: string;
  headline: string;
  description: string;
  section: string;
  /** Person who wrote it; the company when left out. */
  author?: string;
  /** ISO publication date. */
  published?: string;
}

/**
 * Article structured data for Insights posts and case studies.
 * Case studies carry no date or author: none has been set, and neither may be
 * invented.
 */
export function ArticleJsonLd({ path, headline, description, section, author, published }: Props) {
  const org = { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL };
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline,
        description,
        articleSection: section,
        image: `${SITE_URL}${ogImageFor(path)}`,
        inLanguage: "en-IN",
        url: `${SITE_URL}${path}`,
        mainEntityOfPage: `${SITE_URL}${path}`,
        author: author ? { "@type": "Person", name: author } : org,
        ...(published ? { datePublished: published, dateModified: published } : {}),
        publisher: org,
      }}
    />
  );
}
