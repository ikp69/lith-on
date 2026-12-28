import type { SpecGroup } from "@/components/system/SpecSheet";
import type { HomeProduct } from "@/data/home-products";

export const HOME_SPEC_FOOTNOTE =
  "Images are representative. Models, specifications and features may change without notice. Surge protection (SPD), fuses, earthing and lightning protection must be installed for warranty claims.";

/** Which heading each specification sits under; anything not listed is "Electrical". */
const SPEC_GROUPS: { title: string; labels: string[] }[] = [
  { title: "Electrical", labels: [] },
  {
    title: "Battery",
    labels: ["Usable energy", "Cells", "Chemistry", "Cycle life", "Battery life", "Built-in battery", "Battery", "Batteries", "BMS", "Max charge / discharge", "Charge efficiency", "Self-discharge", "Charge temperature", "Discharge temperature", "Replaces"],
  },
  { title: "Solar and grid", labels: ["Solar", "Solar charging", "Max PV input", "PV voltage range", "MPPT range", "MPPT channels", "Grid export"] },
  { title: "Display and communication", labels: ["Display", "Communication"] },
  { title: "Size and installation", labels: ["Installation", "Mounting", "Enclosure", "Protection rating", "Dimensions", "Dimensions (3.6 kW)", "Weight", "Weight (3.6 kW)"] },
  { title: "Warranty", labels: ["Warranty"] },
];
const groupOf = (label: string) => SPEC_GROUPS.find((g) => g.labels.includes(label))?.title ?? "Electrical";

/** The specifications every version shares, under their headings. */
export function homeSharedSpecGroups(p: HomeProduct): SpecGroup[] {
  return SPEC_GROUPS.map(({ title }) => ({
    title,
    rows: p.specs.filter(([label]) => groupOf(label) === title).map(([k, val]): [string, string] => [k, val]),
  })).filter((g) => g.rows.length > 0);
}
