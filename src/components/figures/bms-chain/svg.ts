import { layersDocument, type Part } from "../parts";
import { BAR_PARTS, BAU_PARTS, CONTACTOR_PARTS, EMS_PARTS, GROUND, HARNESS, LINK_PARTS, OUTPUT_PARTS, RACK } from "./geometry";

/** Every layer of the BMS chain figure, keyed by the slot it fills in live.tsx. Served as /figures/bms-chain.svg. */
export const LAYERS: Record<string, Part[]> = {
  ground: GROUND,
  rack: RACK,
  harness: HARNESS,
  contactor: CONTACTOR_PARTS,
  bar: BAR_PARTS,
  bau: BAU_PARTS,
  outputs: OUTPUT_PARTS,
  ems: EMS_PARTS,
  link: LINK_PARTS,
};

export const figureDocument = () => layersDocument(LAYERS);
