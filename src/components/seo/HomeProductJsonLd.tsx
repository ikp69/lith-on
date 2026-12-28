import { type HomeProduct, homeFamilyOf, homeProductPath } from "@/data/home-products";
import { ORGANIZATION_ID, SITE_NAME } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/** Product data for a home-range page. No offers, prices or ratings: none are published, and they must not be invented. */
export function HomeProductJsonLd({ p }: { p: HomeProduct }) {
  const model = p.specs.find(([label]) => label === "Model")?.[1];
  const images = [p.image, ...(p.gallery ?? []).map((g) => g.src)].filter((src) => src !== undefined).map((src) => `${SITE_URL}${src}`);
  const url = `${SITE_URL}${homeProductPath(p)}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${url}#product`,
        name: p.name,
        description: `${p.tagline}.`,
        ...(model ? { sku: model, model } : {}),
        brand: { "@type": "Brand", name: "Lith-On" },
        manufacturer: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
        category: homeFamilyOf(p)?.title,
        ...(images.length > 0 ? { image: images } : {}),
        url,
        additionalProperty: p.specs.filter(([label]) => label !== "Model").map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
      }}
    />
  );
}
