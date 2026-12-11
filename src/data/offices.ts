/**
 * Lith-On sites (owner, 8 Dec 2026). One source for the footer, contact page,
 * SitesSplit and the JSON-LD in layout.tsx. The plant is the manufacturing
 * unit; the registered office is a separate Ghaziabad address.
 */
export interface Office {
  id: "manufacturing" | "registered" | "corporate";
  title: string;
  city: string;
  /** Two display lines. */
  lines: readonly [string, string];
  /** JSON-LD PostalAddress parts. */
  street: string;
  locality: string;
  postalCode: string;
}

export const MANUFACTURING_UNIT: Office = {
  id: "manufacturing",
  title: "Manufacturing unit",
  city: "Ghaziabad",
  lines: ["Khasra No. 65, Khata No. 285, Pargana Jalalabad", "Village Morta, Ghaziabad 201001, Uttar Pradesh, India"],
  street: "Khasra No. 65, Khata No. 285, Pargana Jalalabad, Village Morta",
  locality: "Ghaziabad",
  postalCode: "201001",
};

export const REGISTERED_OFFICE: Office = {
  id: "registered",
  title: "Registered office",
  city: "Ghaziabad",
  lines: ["Khasra No. 1204, Delhi Meerut Road, Morta", "Ghaziabad 201003, Uttar Pradesh, India"],
  street: "Khasra No. 1204, Delhi Meerut Road, Morta",
  locality: "Ghaziabad",
  postalCode: "201003",
};

export const CORPORATE_OFFICE: Office = {
  id: "corporate",
  title: "Corporate office",
  city: "Noida",
  lines: ["A-162, Arihant Business Centre, 7th Floor", "Sector 136, Noida 201304, Uttar Pradesh, India"],
  street: "A-162, Arihant Business Centre, 7th Floor, Sector 136",
  locality: "Noida",
  postalCode: "201304",
};

/** Footer order: corporate, registered, manufacturing. */
export const OFFICES: readonly Office[] = [CORPORATE_OFFICE, REGISTERED_OFFICE, MANUFACTURING_UNIT];

export const oneLine = (o: Office) => o.lines.join(", ");

export const mapsLink = (o: Office) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(oneLine(o))}`;

/** Plant facts: LITHON_DATA_VAULT.md §1. */
export const PLANT_FACT = "20,000 sq. ft. assembly and testing plant, 250 MWh annual capacity.";
