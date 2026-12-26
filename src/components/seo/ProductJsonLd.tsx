import type { ProductDetail } from "@/data/products";
import { ORGANIZATION_ID, SITE_NAME } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/** Values that mean "not published" are left out of the structured data. */
const UNPUBLISHED = new Set(["Contact us for details", "—", ""]);

/** No offers, prices or ratings: none are published, and they must not be invented. */
export function ProductJsonLd({ product }: { product: ProductDetail }) {
  const specs: [name: string, value: string][] = [
    ["Storage Capacity", product.capacity],
    ["Rated Power", product.powerRating],
    ["Chemistry", product.chemistry],
    ["Cycle Life", product.cycleLife],
    ["Cooling", product.coolingMethod],
    ["Enclosure Rating", product.enclosureRating],
    ["Operating Temperature", product.operatingTemp],
    ["Round-Trip Efficiency", product.efficiency],
    ["Switchover Time", product.switchoverTime],
    ["Dimensions", product.dimensions],
    ["Weight", product.weight],
    ["Warranty", product.warranty],
  ];
  const images = [product.image, ...(product.gallery ?? [])].filter((src) => src !== null).map((src) => `${SITE_URL}${src}`);
  const url = `${SITE_URL}/products/${product.slug}`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${url}#product`,
        name: product.name,
        description: product.overview,
        sku: product.modelCode,
        model: product.modelCode,
        brand: { "@type": "Brand", name: "Lith-On" },
        manufacturer: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
        category: "Battery Energy Storage System",
        ...(images.length > 0 ? { image: images } : {}),
        url,
        additionalProperty: specs
          .filter(([, value]) => !UNPUBLISHED.has(value.trim()))
          .map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
      }}
    />
  );
}
