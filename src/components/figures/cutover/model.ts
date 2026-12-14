/**
 * Grid-to-battery cutover, from LITHON_DATA_VAULT.md §2 and content/technology.md §2
 * (also on /technology#waveform):
 * - The PCS samples grid voltage and frequency continuously; when the grid fails it disconnects
 *   and moves to islanded voltage-source mode in under 20 ms.
 * - Lifts, servers and pumps keep running through the transfer.
 * One 50 Hz mains cycle lasts 20 ms (India's grid frequency), so the transfer fits inside one cycle.
 * The trace on the display board is slowed down to show that; it is not a measurement.
 */

export const CUTOVER = "< 20 ms";

export const MODES = ["grid", "outage"] as const;
export type Mode = (typeof MODES)[number];

export const MODE_LABEL: Record<Mode, string> = { grid: "Grid on", outage: "Grid fails" };

export const GRID_READOUT = "Grid feeds the load · battery stands ready";
export const SPOKEN_GRID = "Grid on: power runs from the grid supply through the PCS to the server rack. The battery stands ready.";

/** Seconds the trace takes to cross the display board once. */
export const SWEEP = 3;
/** Where along the board, from 0 to 1, the grid fails in the outage story. */
export const CUT_U = 0.4;
/** Seconds from the start of the outage story to the moment the grid fails. */
export const CUT_AT = SWEEP * CUT_U;

/** The outage story, step by step: seconds from the start of the sweep. */
export const OUTAGE_STEPS = [
  { at: 0, readout: GRID_READOUT, spoken: "The grid feeds the server rack through the PCS." },
  { at: CUT_AT, readout: `Grid fails · PCS islands in ${CUTOVER}`, spoken: `The grid fails. The PCS opens its grid contactor and switches to battery in under 20 milliseconds, within one 50 hertz cycle.` },
  { at: CUT_AT + 1, readout: "Battery carries the load · servers keep running", spoken: "The battery now carries the load. Lifts, servers and pumps keep running." },
] as const;

export const GRID_LENGTH = 4.2;
export const OUTAGE_LENGTH = 6.5;

export const outageStepAt = (t: number) => {
  let step = 0;
  for (const [index, item] of OUTAGE_STEPS.entries()) {
    if (t >= item.at) step = index;
  }
  return step;
};
