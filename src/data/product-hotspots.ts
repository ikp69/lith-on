import type { ProductDetail } from "./products";

/**
 * Annotated-photo markers for product pages (HotspotFigure, docs/REDESIGN_PLAN.md
 * Phase 1). Each marker sits on a part that is visible in the product's own
 * catalogue photo; its note text is read from the product record, never typed
 * here, so it cannot drift from the spec sheet.
 *
 * REVIEW: marker positions were placed by eye from the photographs
 * (29 Nov 2026). Lith-On engineering should confirm each one points at the
 * part it names (e.g. that Lith-On 1 MWh's front grille is the cooling intake).
 * Products whose photo is shared with another model, or whose fields are
 * unpublished, get no markers.
 */

type Field = "coolingMethod" | "enclosureRating" | "thermalTech";

interface Marker {
  id: string;
  /** Percent of the image width and height. */
  x: number;
  y: number;
  title: string;
  field: Field;
}

interface ProductHotspots {
  /** The photo the markers were placed on. Pinned so a new catalogue image cannot move them onto the wrong part. */
  src: string;
  width: number;
  height: number;
  alt: string;
  markers: Marker[];
}

export const PRODUCT_HOTSPOTS: Record<string, ProductHotspots> = {
  // 19 Dec 2026 (owner): these two entries were swapped. Each had the size, description and
  // markers of the other cabinet's photo; they now sit on the photo they were placed on.
  "ci-261": {
    src: "/images/products/catalogue/lt215.webp",
    width: 947,
    height: 1600,
    alt: "Lith-On C&I 261 kWh outdoor cabinet, front and left side",
    markers: [
      { id: "cooling", x: 64, y: 74, title: "Cooling", field: "coolingMethod" },
      { id: "enclosure", x: 35, y: 43, title: "Enclosure", field: "enclosureRating" },
      { id: "thermal", x: 12, y: 22, title: "Thermal shield", field: "thermalTech" },
    ],
  },
  "lithon-1mwh": {
    src: "/images/products/catalogue/magna-ci-260.webp",
    width: 709,
    height: 1044,
    alt: "Lith-On 1 MWh industrial cabinet, front and right side",
    markers: [
      { id: "cooling", x: 10, y: 29, title: "Cooling", field: "coolingMethod" },
      { id: "enclosure", x: 19, y: 46, title: "Enclosure", field: "enclosureRating" },
      { id: "thermal", x: 89, y: 42, title: "Thermal shield", field: "thermalTech" },
    ],
  },
  "max-20hc": {
    src: "/images/products/catalogue/max-20hc-5000.webp",
    width: 1048,
    height: 672,
    alt: "Max-20HC-5000 20-foot high-cube container, side doors and end panel",
    markers: [
      { id: "thermal", x: 45, y: 12, title: "Thermal shield", field: "thermalTech" },
      { id: "enclosure", x: 63, y: 40, title: "Enclosure", field: "enclosureRating" },
      { id: "cooling", x: 84, y: 45, title: "Cooling", field: "coolingMethod" },
    ],
  },
};

const UNPUBLISHED = ["Contact us for details", "—", ""];

/** Markers for a product with their note text from its record; unpublished fields are dropped. */
export function hotspotsFor(product: ProductDetail) {
  const entry = PRODUCT_HOTSPOTS[product.slug];
  if (!(entry && product.image)) {
    return null;
  }
  const points = entry.markers
    .map((m) => ({ id: m.id, x: m.x, y: m.y, title: m.title, text: product[m.field] }))
    .filter((p) => !UNPUBLISHED.includes(p.text.trim()));
  return points.length >= 2 ? { image: { src: entry.src, alt: entry.alt, width: entry.width, height: entry.height }, points } : null;
}
