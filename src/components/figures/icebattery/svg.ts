import { layersDocument, type Part } from "../parts";
import { GROUND, INTERIOR, LIGHT, SHELL_BACK, SHELL_FRONT } from "./geometry";

/** Every layer of the IceBattery® figure, keyed by the slot it fills in live.tsx. Served as /figures/icebattery.svg. */
export const LAYERS: Record<string, Part[]> = {
  ground: GROUND,
  "shell-back": SHELL_BACK,
  interior: INTERIOR,
  "shell-front": SHELL_FRONT,
  light: LIGHT,
};

export const figureDocument = () => layersDocument(LAYERS);
