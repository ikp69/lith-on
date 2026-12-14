import { layersDocument, type Part } from "../parts";
import { BAR_PARTS, BATTERY_PARTS, BOARD_PARTS, CABLE_PARTS, CONTACTOR_PARTS, GROUND, KIOSK_PARTS, LOAD_PARTS, PCS_PARTS } from "./geometry";

/** Every layer of the cutover figure, keyed by the slot it fills in live.tsx. Served as /figures/cutover.svg. */
export const LAYERS: Record<string, Part[]> = {
  ground: GROUND,
  board: BOARD_PARTS,
  kiosk: KIOSK_PARTS,
  pcs: PCS_PARTS,
  contactor: CONTACTOR_PARTS,
  bar: BAR_PARTS,
  battery: BATTERY_PARTS,
  load: LOAD_PARTS,
  cables: CABLE_PARTS,
};

export const figureDocument = () => layersDocument(LAYERS);
