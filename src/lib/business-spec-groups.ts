import type { SpecGroup } from "@/components/system/SpecSheet";
import type { ProductDetail } from "@/data/products";

/** Values that mean "not published": rows with these are hidden from the datasheet. */
const UNPUBLISHED = ["Contact us for details", "—", ""];
const known = (v: string) => !UNPUBLISHED.includes(v.trim());

/** The specification sheet of a business product; unpublished values are left out. */
export function businessSpecGroups(product: ProductDetail): SpecGroup[] {
  const all: SpecGroup[] = [
    {
      title: "Electrical",
      rows: [
        ["Capacity", product.capacity],
        ["Power", product.powerRating],
        ["AC voltage", product.acVoltage],
        ["DC voltage / configuration", product.dcVoltage],
        ["Efficiency", product.efficiency],
        ["Grid-to-battery cutover", product.switchoverTime],
      ],
    },
    {
      title: "Battery",
      rows: [
        ["Chemistry", product.chemistry],
        ["Cycle life", product.cycleLife],
        ["Scalability", product.scalability],
      ],
    },
    {
      title: "Thermal",
      rows: [
        ["Cooling", product.coolingMethod],
        ["Thermal protection", product.thermalTech],
        ["Operating temperature", product.operatingTemp],
      ],
    },
    {
      title: "Mechanical",
      rows: [
        ["Enclosure", product.enclosureRating],
        ["Format", product.formFactor],
        ["Dimensions", product.dimensions],
        ["Weight", product.weight],
      ],
    },
    {
      title: "Standards and warranty",
      rows: [
        ["Standards", product.certifications.join(", ")],
        ["Warranty", product.warranty],
      ],
    },
  ];
  return all
    .map((g) => ({ ...g, rows: g.rows.filter(([, v]) => known(v)) }))
    .filter((g) => g.rows.length > 0);
}

/** True when a specification a buyer would look for is not published yet. */
export function hasUnpublishedSpecs(product: ProductDetail): boolean {
  return [product.acVoltage, product.efficiency, product.switchoverTime, product.cycleLife, product.thermalTech].some((v) => !known(v));
}
