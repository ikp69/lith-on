/**
 * Inside an LFP cell: the four layers BESS.engineer labels (bess.engineer/visuals/lithium-ion-cell, CC BY 4.0):
 * graphite anode (−), LFP cathode (+), separator and electrolyte; an LFP cell sits near 3.2 V, and its
 * thermal-runaway onset near 270 °C is well above the 150–210 °C of NMC.
 * Lith-On facts (LITHON_DATA_VAULT.md §2): LiFePO4 chemistry, no cobalt or nickel, 8,000+ cycles for C&I and utility.
 * Charging moves lithium ions from the cathode through the separator into the anode, while electrons go the
 * same way round the outside circuit; discharging reverses both.
 */

export const NOMINAL_V = "≈ 3.2 V";
export const RUNAWAY_LFP = "≈ 270 °C";
export const RUNAWAY_NMC = "150–210 °C";
export const CYCLES = "8,000+";

export const MODES = ["charge", "discharge"] as const;
export type Mode = (typeof MODES)[number];

export const MODE_LABEL: Record<Mode, string> = { charge: "Charge", discharge: "Discharge" };

export const READOUT: Record<Mode, string> = {
  charge: "Charging: Li⁺ moves into the graphite anode",
  discharge: `Discharging: Li⁺ returns to the LFP cathode · ${NOMINAL_V}`,
};

export const SPOKEN: Record<Mode, string> = {
  charge: "Charging: lithium ions leave the LFP cathode, cross the electrolyte-soaked separator and settle in the graphite anode, while electrons travel the same way through the outside circuit.",
  discharge: `Discharging: lithium ions travel back from the graphite anode to the LFP cathode, and electrons flow back through the outside circuit to power the load, at about ${NOMINAL_V.replace("≈ ", "")} per cell.`,
};

/** Seconds per cycle of the idle tour. */
export const MODE_LENGTH = 5;
