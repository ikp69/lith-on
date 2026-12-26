import type { Comparison } from "@/data/comparisons";
import type { ProductDetail } from "@/data/products";
import { splitCapacity } from "@/lib/capacity";
import { ASSUMPTIONS } from "@/lib/savings";

/**
 * One Lith-On product against one typical diesel generator of similar power.
 * Fuel, price, depth of discharge and efficiency come from the savings
 * calculator (src/lib/savings.ts), so the two always agree.
 */

/** Generator power factor on Cummins India spec sheets (0.8 lagging at 415 V, 50 Hz). */
const DG_POWER_FACTOR = 0.8;

/**
 * Standard generator sizes sold in India, kVA. The need is rounded up to the
 * next one (owner decision, 26 Dec 2026). Sources: Kirloskar Oil Engines CPCB
 * IV+ range pages (58.5, 82.5–160, 200–250, 320–750) and Cummins India spec
 * sheets (62.5, 180, 225). No maker is named on the page.
 */
const STANDARD_KVA = [58.5, 62.5, 82.5, 100, 125, 160, 180, 200, 225, 250, 320, 400, 500, 625, 750] as const;

/** Small generators burn more per kWh than the calculator's figure, so they are not compared. */
const MIN_KW = 40;

/** Records that list more than one power figure: the rating of the unit's own PCS. */
const PCS_KW: Record<string, number> = {
  "resi-shield-120": 75,
  "solar-hybrid-500": 250,
};

const PLAIN_POWER = /^(?:Up to )?([\d,.]+) kW$/;
const PLAIN_ENERGY = /^([\d,.]+) (kWh|MWh)$/;

const toNumber = (s: string) => Number(s.replaceAll(",", ""));

export interface DieselEquivalent {
  kw: number;
  /** Next standard generator size at or above the product's power. */
  dgKva: number;
  /** That generator's own power, kW. */
  dgKw: number;
  /** Minutes of backup at full rated power on one full charge. */
  backupMinutes: number;
  /** The next three are for one hour at the product's full rated power. */
  litresPerHour: number;
  dieselCostPerHour: number;
  chargingCostPerHour: number;
  /** DC cabinets need a separate power conversion system to feed a building. */
  dcOnly: boolean;
}

/** Null for utility systems, very small units, and anything beyond the largest standard size. */
export function dieselEquivalent(product: ProductDetail): DieselEquivalent | null {
  const power = PLAIN_POWER.exec(product.powerRating);
  const kw = PCS_KW[product.slug] ?? (power ? toNumber(power[1]) : 0);
  const energy = PLAIN_ENERGY.exec(splitCapacity(product.capacity).main);
  const dgKva = STANDARD_KVA.find((size) => size >= kw / DG_POWER_FACTOR);
  if (!energy || !dgKva || kw < MIN_KW || product.category === "Utility") {
    return null;
  }
  const kwh = toNumber(energy[1]) * (energy[2] === "MWh" ? 1000 : 1);
  const a = ASSUMPTIONS;
  const litresPerHour = kw * a.litresPerKwh;
  return {
    kw,
    dgKva,
    dgKw: Math.round(dgKva * DG_POWER_FACTOR),
    backupMinutes: ((kwh * a.depthOfDischarge * a.roundTrip) / kw) * 60,
    litresPerHour,
    dieselCostPerHour: litresPerHour * a.dieselPrice,
    chargingCostPerHour: (kw / a.roundTrip) * a.gridRate,
    dcOnly: product.formFactor.startsWith("DC "),
  };
}

/** "1 h 50 min", to the nearest 5 minutes. */
export function formatBackup(minutes: number): string {
  const total = Math.round(minutes / 5) * 5;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return [h > 0 && `${h} h`, m > 0 && `${m} min`].filter(Boolean).join(" ");
}

/** Rupees to the nearest ten: "₹2,670". */
export const formatHourlyCost = (amount: number) => `₹${(Math.round(amount / 10) * 10).toLocaleString("en-IN")}`;

const NOTE = `Estimates at full rated power, for a typical generator of the next standard size up at ${DG_POWER_FACTOR} power factor. Diesel: ${ASSUMPTIONS.litresPerKwh} litres per kWh at ₹${ASSUMPTIONS.dieselPrice} a litre. Battery: charged from the grid at ₹${ASSUMPTIONS.gridRate} per kWh, ${ASSUMPTIONS.depthOfDischarge * 100}% depth of discharge and ${ASSUMPTIONS.roundTrip * 100}% round-trip efficiency. Energy cost leaves out purchase price and maintenance.`;

/** The two-column table shared by the popup and the product page section. */
export function dieselComparison(product: ProductDetail, e: DieselEquivalent): Comparison {
  return {
    id: `diesel-${product.slug}`,
    title: `${product.name} compared with a typical ${e.dgKva} kVA diesel generator`,
    lead: "",
    oursLabel: product.name,
    theirsLabel: `${e.dgKva} kVA generator`,
    groups: [
      {
        title: "Backup",
        rows: [
          { parameter: "Power", ours: `${e.kw} kW`, theirs: `About ${e.dgKw} kW` },
          { parameter: "Running time at full power", ours: `About ${formatBackup(e.backupMinutes)} on a full charge; longer at lower loads`, theirs: "As long as it has fuel" },
          // Under 20 ms for every product compared here: product records, and the owner for the Magna range (26 Dec 2026).
          { parameter: "Gap when the grid fails", ours: "Under 20 ms", theirs: "10–30 seconds" },
          { parameter: "Starts lifts and pumps", ours: "Yes", theirs: "Yes" },
        ],
      },
      {
        title: "Cost",
        rows: [
          { parameter: "Upfront cost", ours: "Higher", theirs: "Lower" },
          { parameter: `Energy for one hour at ${e.kw} kW`, ours: `About ${formatHourlyCost(e.chargingCostPerHour)} of grid electricity`, theirs: `About ${formatHourlyCost(e.dieselCostPerHour)} of diesel (${Math.round(e.litresPerHour)} litres)` },
          { parameter: "Maintenance", ours: "No engine to service; periodic BMS checks", theirs: "Engine servicing and filters" },
        ],
      },
      {
        title: "On site",
        rows: [
          { parameter: "Noise", ours: "Near-silent", theirs: "75–95 dB while running" },
          { parameter: "Exhaust", ours: "None on site", theirs: "Diesel exhaust; use is restricted under CAQM GRAP in Delhi-NCR" },
          ...(e.dcOnly ? [{ parameter: "Connection", ours: "DC output: needs a separate power conversion system (PCS)", theirs: "AC output" }] : []),
        ],
      },
    ],
    note: NOTE,
  };
}
