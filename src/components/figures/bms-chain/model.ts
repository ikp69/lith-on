/**
 * The BMS chain, as BESS.engineer describes it (bess.engineer/visuals/bms-architecture, CC BY 4.0):
 * - BMU (Battery Module Unit), one per module: measures each cell's voltage and temperature.
 * - BCU (Battery Cluster Unit), one per rack: collects BMU data, measures rack voltage and current,
 *   drives the rack contactors and pre-charge.
 * - BAU (Battery Array Unit), one per container: aggregates SOC/SOH and is the only layer that talks
 *   outward, to the EMS, PCS, HVAC and fire suppression.
 * "The BMS — not the PCS or EMS — owns cell safety."
 * Lith-On's own stack (content/technology.md §4, LITHON_DATA_VAULT.md §2): BMS, PCS, EMS and cloud SCADA,
 * all in-house. The EMS talks to SCADA over a secure cellular or Ethernet link; a BMS fault "sounds local
 * and SCADA cloud alarms" (content/faqs.md).
 * One container = 1 BAU + 12 BCUs + 48 BMUs watching 4,992 cells.
 */

export const BAUS = 1;
export const BCUS = 12;
export const BMUS = 48;
export const CELLS = 4992;

/** Left to right on the terminal strip. The EMS terminal feeds the EMS controller, which uplinks to SCADA. */
export const OUTPUTS = ["EMS", "PCS", "HVAC", "Fire"] as const;
export type Output = (typeof OUTPUTS)[number];
export const PCS_OUT = OUTPUTS.indexOf("PCS");
export const EMS_OUT = OUTPUTS.indexOf("EMS");

/** The module whose board reports the hot cell in the story. */
export const HOT_MODULE = 2;

export const MODES = ["watch", "fault"] as const;
export type Mode = (typeof MODES)[number];

export const MODE_LABEL: Record<Mode, string> = { watch: "Normal", fault: "Hot cell" };

const grouped = new Intl.NumberFormat("en-IN");
export const WATCH_READOUT = `${BMUS} BMUs · ${BCUS} BCUs · ${BAUS} BAU · ${grouped.format(CELLS)} cells`;

/** The fault story, step by step: seconds from the start of the fault. */
export const FAULT_STEPS = [
  { at: 0, readout: "BMU: cell over-temperature", spoken: "The module board measures a cell running too hot and reports it up the rack." },
  { at: 1.3, readout: "BCU opens the rack contactor", spoken: "The rack controller opens the rack contactor, so the rack stops carrying current." },
  { at: 2.6, readout: "BAU alerts EMS and PCS", spoken: "The container controller, the only layer that talks outward, tells the EMS and the PCS." },
  { at: 3.9, readout: "EMS raises a SCADA cloud alarm", spoken: "The EMS passes the alarm up to Lith-On's cloud SCADA, where engineers see it." },
] as const;

export const FAULT_LENGTH = 5.8;
export const WATCH_LENGTH = 6.5;

export const SPOKEN_WATCH = `Normal: ${BMUS} module boards (BMUs) report every cell's voltage and temperature to ${BCUS} rack controllers (BCUs), which report to one container controller (BAU) that talks to the EMS, PCS, HVAC and fire system. The EMS reports up to Lith-On's cloud SCADA.`;

export const faultStepAt = (t: number) => {
  let step = 0;
  FAULT_STEPS.forEach((s, i) => {
    if (t >= s.at) step = i;
  });
  return step;
};
