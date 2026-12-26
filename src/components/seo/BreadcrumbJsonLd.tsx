import { SITE_URL } from "@/lib/site";
import { JsonLd } from "./JsonLd";

interface Props {
  /** Same items as the visible breadcrumb; the last one (this page) needs no href. */
  items: readonly { label: string; href?: string }[];
}

export function BreadcrumbJsonLd({ items }: Props) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          ...(c.href ? { item: `${SITE_URL}${c.href === "/" ? "" : c.href}` } : {}),
        })),
      }}
    />
  );
}
