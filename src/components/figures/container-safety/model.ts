/**
 * Container safety and thermal systems, as BESS.engineer describes them
 * (bess.engineer/visuals/container and /visuals/container-controls, CC BY 4.0):
 * - "HVAC holds cells at 15–35 °C"; the HVAC unit is side-mounted.
 * - Fire and gas detection "senses smoke, heat, or abnormal gas and triggers alarms, shutdown, ventilation, or suppression".
 * - A "forced exhaust fan and flame-arrested air inlet purge off-gas below the LEL per NFPA 69".
 * - "Deflagration panels vent overpressure per NFPA 68."
 * - Also listed: fire panel, fire alarm (visual and audio), emergency stop button.
 * The site gives no order of operation and few positions, so the figure shows three separate states
 * and places parts schematically.
 */

export const HVAC_RANGE = "15–35 °C";

export const MODES = ["normal", "gas", "vent"] as const;
export type Mode = (typeof MODES)[number];

export const MODE_LABEL: Record<Mode, string> = { normal: "Normal", gas: "Off-gas", vent: "Overpressure" };

export const READOUT: Record<Mode, string> = {
  normal: `HVAC holds cells at ${HVAC_RANGE}`,
  gas: "Gas detected: alarm, shutdown, purge below LEL (NFPA 69)",
  vent: "Deflagration panels vent overpressure (NFPA 68)",
};

export const SPOKEN: Record<Mode, string> = {
  normal: `Normal: the side-mounted HVAC unit circulates air through the battery bay and holds the cells at ${HVAC_RANGE}.`,
  gas: "Off-gas: detectors sense abnormal gas, the alarm sounds and flashes, the system shuts down, and the exhaust fan and flame-arrested inlet purge the gas to keep it below the lower explosive limit, per NFPA 69.",
  vent: "Overpressure: if gas ignites, the deflagration panels in the roof open and vent the pressure to atmosphere, per NFPA 68.",
};

/** Seconds the idle tour rests on each state. */
export const DWELL = 4.5;
