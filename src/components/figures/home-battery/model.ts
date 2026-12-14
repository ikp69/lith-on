/**
 * A typical wall-mounted LFP home battery, opened in three steps. Typical layout from general industry
 * practice (AGENTS.md, "typical" figures): not a specific Lith-On product, and no assumed numbers.
 * The only figure shown is Lith-On's own: 6,000+ cycles for residential units at 88–90% depth of
 * discharge, LFP chemistry (LITHON_DATA_VAULT.md §2).
 */

export const RESIDENTIAL_CYCLES = "6,000+";

export const LEVELS = ["closed", "open", "modules"] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_INFO: Record<Level, { name: string; readout: string; spoken: string }> = {
  closed: {
    name: "Assembled",
    readout: "Wall-mounted, one sealed enclosure",
    spoken: "Assembled: a typical home battery hangs on a wall bracket, with its cables entering from below.",
  },
  open: {
    name: "Cover off",
    readout: "Battery management board, breaker and terminals",
    spoken: "Cover off: beside the cell modules sit the battery management board, a DC breaker and the cable terminals.",
  },
  modules: {
    name: "Cell modules",
    readout: `LFP cell modules · ${RESIDENTIAL_CYCLES} cycles (Lith-On residential)`,
    spoken: `Cell modules out: the stacked LFP cell modules hold the energy. Lith-On rates its residential units for ${RESIDENTIAL_CYCLES} cycles at 88 to 90 percent depth of discharge.`,
  },
};

const smooth = (t: number) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};

/** How far each part has moved at tour position `at` (0 assembled … 2 modules out). */
export const explodeOf = (at: number) => ({ cover: smooth(at), modules: smooth(at - 1) });

export const levelAt = (at: number): Level => LEVELS[Math.min(LEVELS.length - 1, Math.round(at))];
