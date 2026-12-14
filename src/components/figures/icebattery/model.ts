/**
 * IceBattery® thermal shield, from LITHON_DATA_VAULT.md §2 (also on /technology#icebattery):
 * - 300–400 µm inorganic ceramic coating film on the enclosure.
 * - High solar reflectance in the near-infrared; emissivity above 0.92 in the 8–13 µm atmospheric window.
 * - Internal cabinet temperature 15–30 °C lower.
 * - Full power at ambient heat up to 60 °C without HVAC thermal throttling.
 * - HVAC cooling energy cut by more than 20%.
 */

export const COATING_UM = "300–400 µm";
export const EMISSIVITY = "> 0.92";
export const WINDOW_UM = "8–13 µm";
export const COOLER = "15–30 °C";
export const AMBIENT_LIMIT = "60 °C";
export const COOLING_SAVING = "> 20%";

export const MODES = ["bare", "coated"] as const;
export type Mode = (typeof MODES)[number];

export const MODE_LABEL: Record<Mode, string> = { bare: "Bare steel", coated: "IceBattery®" };

export const READOUT: Record<Mode, string> = {
  bare: "Bare steel: sunlight heats the cells",
  coated: `${COATING_UM} coating · ${COOLER} cooler inside`,
};

export const SPOKEN: Record<Mode, string> = {
  bare: "Bare steel: the cabinet absorbs sunlight and the heat reaches the battery modules inside.",
  coated: `IceBattery®: a ${COATING_UM} ceramic coating reflects near-infrared sunlight and radiates heat out through the ${WINDOW_UM} atmospheric window, so the cabinet runs ${COOLER} cooler inside.`,
};
