/**
 * Inside a typical LFP cell: an interactive cross-section adapted from BESS.engineer's
 * "Lithium-ion cell" visual (bess.engineer/visuals/lithium-ion-cell, © Sergey Syrvachev / BESS.engineer,
 * CC BY 4.0). The resting-voltage curve, the overpotential rules, the plating odds, the timings and
 * the part stories below are BESS.engineer's; the drawing, colours and wording are adapted for Lith-On.
 * Nothing here is Lith-On cell data: it shows a typical LFP cell (AGENTS.md, Asset Authenticity).
 */

export type Mode = "discharge" | "paused" | "charge";

/** Docking sites per electrode. Docked lithium in the anode / SITES = state of charge. */
export const SITES = 20;
/** At reset: 15 of 20 sites full in the anode (75% charged), 5 of 20 in the cathode. */
export const START_ANODE = 15;
export const START_CATHODE = 5;

/** Seconds one ion takes from its site to the other electrode. */
export const CROSSING = 2.4;
/** Seconds between departures at 1 C; charging departs faster at higher rates. */
export const DEPARTURE = 0.62;
/** Most ions in flight at once. */
export const IN_FLIGHT = 7;
/** Animation slows to this while one ion is being followed. */
export const HERO_SLOW = 0.42;
/** Plating stops once this many atoms have plated, so the cell never empties to nothing. */
export const PLATE_LIMIT = 16;
/** Voltage-over-time window, seconds. */
export const WINDOW = 45;

/** Resting (open-circuit) voltage of an LFP cell against state of charge, 0–1 (BESS.engineer's curve). */
export const restingVolts = (soc: number) =>
  3.31 + 0.06 * (soc - 0.5) + 0.12 / (1 + Math.exp(-(soc - 0.93) * 40)) - 0.55 / (1 + Math.exp((soc - 0.07) * 45));

/** Terminal voltage the cell is heading for: resting curve, minus a sag when discharging, plus a push when charging. */
export function targetVolts(soc: number, mode: Mode, stalled: boolean, speed: number, rate: number) {
  const rest = restingVolts(soc);
  if (stalled || mode === "paused") return rest;
  if (mode === "discharge") return rest - (0.04 + 0.05 * speed) * (1 + 1.4 * Math.exp(-soc * 10));
  return rest + 0.05 + 0.045 * rate;
}

export const VOLTS_FLOOR = 2.4;
export const VOLTS_CEILING = 3.85;

/** Odds that an ion plates instead of docking, while charging at `rate` C (none at 2 C and below). */
export const plateOdds = (rate: number) => Math.max(0, Math.min(0.85, (rate - 2) / 2.2));

/** Rates above this count as charging hard. */
export const HARD_RATE = 2;

export type PartKey =
  | "anode"
  | "cathode"
  | "separator"
  | "electrolyte"
  | "collector"
  | "circuit"
  | "charger"
  | "dock"
  | "plate"
  | "vcurve"
  | "vtrace";

/** The story behind each part, shown when it is tapped. */
export const PARTS: Record<PartKey, { title: string; body: string }> = {
  anode: {
    title: "Graphite anode (−)",
    body: "Stacked carbon sheets with gaps between them. Lithium parks in those gaps (intercalation), holding extra chemical energy. A charged cell is mostly a statement about how full this electrode is. The name follows the discharge convention: while charging the roles swap, but the label stays.",
  },
  cathode: {
    title: "LFP cathode (+)",
    body: "Lithium iron phosphate, LiFePO₄: an olivine crystal rather than a layered oxide. Iron is cheap, cobalt-free and thermally tough, which is why LFP runs cooler and lasts more cycles, trading away some energy density and about half a volt. Named for discharge: during charging lithium leaves this electrode, but the label stays.",
  },
  separator: {
    title: "Separator",
    body: "A micro-porous polymer film soaked in electrolyte. Ions thread through the pores; electrons cannot cross at all. That one-way-for-ions rule is why electrons must detour through your device.",
  },
  electrolyte: {
    title: "Electrolyte",
    body: "A lithium salt, typically LiPF₆, dissolved in organic solvents. It conducts ions but not electrons, and it reacts violently with water, which is why cells are sealed bone-dry.",
  },
  collector: {
    title: "Current collectors",
    body: "Copper foil gathers electrons on the graphite side; aluminium on the cathode side. Swap them and each metal would corrode or alloy with lithium at the wrong voltage: the chemistry picks the metals.",
  },
  circuit: {
    title: "External circuit",
    body: "Electrons leave the − terminal, do their work in the load, and return at +. The cell pushes about 3.2 V: the energy gap between lithium's two homes, a bit smaller for LFP than for nickel-cobalt chemistries.",
  },
  charger: {
    title: "Charger",
    body: "A charger is simply a stiffer voltage source that overpowers the cell, driving electrons backward and pumping lithium uphill into the graphite.",
  },
  dock: {
    title: "Docked lithium",
    body: "Each filled dot is lithium parked in a lattice. In transit it travels as a Li⁺ ion; once docked it pairs with an electron from the circuit and rests as neutral lithium.",
  },
  plate: {
    title: "Plated lithium",
    body: "Lithium that arrived faster than it could slot between the graphite sheets, freezing as metal on the surface. It is lost capacity, and as needle-like dendrites it can pierce the separator and short the cell.",
  },
  vcurve: {
    title: "Voltage vs state of charge",
    body: "The grey line is the resting LFP curve: a dip from about 3.45 V, the long flat plateau near 3.3 V where FePO₄ and LiFePO₄ coexist, then the cliff below roughly 10–15%. Shading records where the cell actually ran: blue above the curve while charging, red below while discharging. That gap is overpotential, the voltage price of pushing current, and it grows with C-rate.",
  },
  vtrace: {
    title: "Voltage over time",
    body: "The live terminal voltage. Shaded bands show when current actually flows: red while discharging, blue while charging. Unshaded stretches are rest: no current, so the voltage relaxes toward its resting value. Dashed ticks stamp the moments: mode changes and hitting empty or full.",
  },
};

/** Parts in the order the "tap a part" list shows them. */
export const PART_ORDER: PartKey[] = ["anode", "cathode", "separator", "electrolyte", "collector", "circuit", "charger", "dock", "plate", "vcurve", "vtrace"];
export const PART_SHORT: Record<PartKey, string> = {
  anode: "Anode",
  cathode: "Cathode",
  separator: "Separator",
  electrolyte: "Electrolyte",
  collector: "Current collectors",
  circuit: "External circuit",
  charger: "Charger",
  dock: "Docked lithium",
  plate: "Plated lithium",
  vcurve: "Voltage vs SOC",
  vtrace: "Voltage over time",
};

/** What the status line says. */
export const STATUS = {
  discharge: "Discharging: lithium undocks from the graphite, ions cross the electrolyte while their electrons take the wire. Watch a dot fade on one side and light up on the other.",
  charge: "Charging: the supply pushes electrons back into the graphite, and Li⁺ follows across the separator to dock between the layers.",
  chargeHard: "Charging hard: at this rate some ions arrive faster than graphite can absorb them. They plate as grey metal on the surface instead of docking. Notice the terminal voltage forced high to shove them in.",
  paused: "Paused: both flows frozen mid-commute. Watch the voltage relax back toward its resting curve while nothing moves.",
  watching: "Watching for the next departure. It will light up and slow down so you can follow the pair.",
  depart: "Departure: one lithium atom leaves its electrode, splitting into a Li⁺ ion and an electron.",
  roads: "Two roads: the ion swims the electrolyte while its electron is forced through the wire. Same departure, same arrival, because the separator blocks electrons.",
  reunion: "Reunion: the ion and its electron meet in the other lattice and dock as lithium again. One ion, one electron, every single time.",
  heroPlated: "Our ion plated out instead of docking. That is what charging too fast does.",
  plated: "Plated: that ion never made it between the layers. It froze as metallic lithium on the surface: permanent capacity loss, and dendrite risk.",
  empty: "Battery empty: the graphite has no lithium left to give, so both flows stop. Tap Charge to pump it back.",
  fade: "Charge complete, but the anode never filled: the grey plated lithium is permanently out of the game. That is capacity fade.",
  full: "Fully charged: the graphite is packed, maximum stored energy. Tap Discharge to put it to work.",
  cathodeFull: "The cathode has no empty sites left.",
  knee: "Entering the knee: below about 15% the plateau ends and voltage falls off a cliff. This is where devices start shutting down.",
} as const;

export const TAGLINE = "Ions take the electrolyte. Electrons take the long way. One of each, every time.";
