/**
 * Technology comparisons from the Lith-On BESS products catalogue
 * (data-sources/Lith-On Catalogue, pages 29–30). Wording lightly edited for
 * grammar only. These are general technology comparisons; where they differ
 * from Lith-On's own product figures (LITHON_DATA_VAULT.md §2) the table note
 * says so. See CLAIMS_REVIEW item 15.
 */

export interface ComparisonRow {
  parameter: string;
  ours: string;
  theirs: string;
}

export interface ComparisonGroup {
  title?: string;
  rows: ComparisonRow[];
}

export interface Comparison {
  id: string;
  title: string;
  lead: string;
  oursLabel: string;
  theirsLabel: string;
  groups: ComparisonGroup[];
  note: string;
}

export const DG_VS_BESS: Comparison = {
  id: "dg-vs-bess",
  title: "Battery storage or a diesel generator?",
  lead: "How a lithium battery energy storage system compares with a DG set on cost, upkeep and efficiency.",
  oursLabel: "Lithium battery ESS",
  theirsLabel: "Diesel generator set",
  groups: [
    {
      title: "Capital investment",
      rows: [
        { parameter: "Initial cost", ours: "Higher upfront cost, due to battery technology and inverter systems", theirs: "Lower initial cost" },
        { parameter: "Installation cost", ours: "Lower: modular systems, simple installation", theirs: "Higher: fuel lines, venting and similar works" },
      ],
    },
    {
      title: "Operating costs",
      rows: [
        { parameter: "Fuel cost", ours: "None: charged from solar or grid electricity", theirs: "High: diesel consumption" },
        { parameter: "Maintenance cost", ours: "Minimal: no moving parts, periodic BMS checks", theirs: "High: engine servicing, filters and similar" },
        { parameter: "Lifespan", ours: "10–15 years (8,000+ cycles)", theirs: "5–10 years, depending on usage" },
      ],
    },
    {
      title: "Efficiency",
      rows: [
        { parameter: "Efficiency", ours: "90–95% (charge and discharge)", theirs: "30–40% (diesel energy converted to power)" },
        { parameter: "Energy use", ours: "Higher, with further savings when paired with renewables", theirs: "Lower, due to higher losses" },
      ],
    },
    {
      title: "Site",
      rows: [
        /* Housing Society deck p.3–4 (src/data/deck-content: sol-footprint). */
        { parameter: "Space", ours: "Up to 50% less space than generators and their fuel tanks", theirs: "Generator rooms and fuel storage take space that could hold EV charging or parking" },
        { parameter: "Noise", ours: "Near-silent, so it can be installed close to buildings", theirs: "75–90 dB while running" },
      ],
    },
  ],
  note: "General comparison. Lith-On systems are specified for round-trip efficiency above 95%, 8,000+ cycles (C&I) / 6,000+ (residential) and a 15–20 year design life.",
};

export const LEAD_ACID_VS_LITHIUM: Comparison = {
  id: "lead-acid-vs-lithium",
  title: "Lithium or lead-acid?",
  lead: "Typical differences between the two battery technologies.",
  oursLabel: "Lithium-ion",
  theirsLabel: "Lead-acid",
  groups: [
    {
      rows: [
        { parameter: "Size and weight", ours: "Around 6 kg per kWh, with higher energy density and a smaller footprint", theirs: "Around 30 kg per kWh, about five times heavier" },
        { parameter: "Voltage", ours: "Stable output for consistent power", theirs: "Fluctuates with the output load" },
        { parameter: "Cycle life", ours: "6,000+ cycles (residential) to 8,000+ (C&I); 10-year Lith-On manufacturer warranty", theirs: "500–1,000 cycles; manufacturer warranty typically 2–3 years" },
        { parameter: "Depth of discharge", ours: "Up to 99% of capacity", theirs: "Around 50–60%" },
        { parameter: "Charging time", ours: "Full charge in 5–6 hours", theirs: "8–12 hours for a full charge" },
        /* LITHON_DATA_VAULT.md §2, efficiency and loss profile. */
        { parameter: "Self-discharge", ours: "Under 2.5% a month", theirs: "10–15% a month" },
        { parameter: "Operating temperature", ours: "−20 °C to +75 °C", theirs: "−20 °C to +55 °C" },
      ],
    },
  ],
  note: "Typical values for each technology. Lith-On LFP systems are specified for 8,000+ cycles (C&I) / 6,000+ (residential) at 88–90% depth of discharge, with a 10-year manufacturer warranty.",
};

/**
 * Home-range version (Product-Catalogue, lithium vs lead-acid page): figures
 * for a home inverter battery, and the home range's 5-year warranty rather
 * than the C&I 10-year warranty. Used on /products/home.
 */
export const HOME_LEAD_ACID_VS_LITHIUM: Comparison = {
  id: "home-lead-acid-vs-lithium",
  title: "One lithium battery outlasts four lead-acid batteries",
  lead: "Lead-acid batteries usually need replacing every 2–3 years. A Lith-On LiFePO4 battery lasts 10+ years.",
  oursLabel: "Lith-On LiFePO4",
  theirsLabel: "Lead-acid",
  groups: [
    {
      rows: [
        { parameter: "Cycle life", ours: "6,000+ cycles (≈10–12 years)", theirs: "500–600 cycles (≈2–3 years)" },
        { parameter: "Usable energy (DoD)", ours: "95–97%", theirs: "50–55%" },
        { parameter: "Weight, ~1 kWh", ours: "14–15 kg (12.8 V 100 Ah)", theirs: "36–48 kg (12 V 150 Ah)" },
        { parameter: "Maintenance", ours: "None, no water top-up", theirs: "Water top-up every 4–5 months" },
        { parameter: "Charging time", ours: "2–3 hours", theirs: "8–10 hours" },
        { parameter: "Energy efficiency", ours: "≥95%", theirs: "≈70–80%" },
        { parameter: "Safety", ours: "Stable, no acid or fumes", theirs: "Acid leakage, corrosion, fumes" },
      ],
    },
  ],
  note: "Typical values for a home inverter battery, from the Lith-On product catalogue (data-sources/lith-on-reco). Home-range batteries carry a 5-year standard warranty.",
};

/** Headline figures shown above the home comparison (same source). */
export const HOME_LITHIUM_STATS = [
  { value: "10+", label: "years battery life" },
  { value: "2–3 h", label: "charging time" },
  { value: "≈3×", label: "lighter than lead-acid" },
] as const;
