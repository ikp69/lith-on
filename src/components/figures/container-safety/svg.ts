import { layersDocument, type Part } from "../parts";
import { FLOWS, GROUND, INTERIOR, PANEL_PARTS, SHELL_BACK, SHELL_FRONT, TOP_PARTS } from "./geometry";

/** Every layer of the container safety figure, keyed by the slot it fills in live.tsx. Served as /figures/container-safety.svg. */
export const LAYERS: Record<string, Part[]> = {
  ground: GROUND,
  "shell-back": SHELL_BACK,
  interior: INTERIOR,
  flows: FLOWS,
  "shell-front": SHELL_FRONT,
  panels: PANEL_PARTS,
  top: TOP_PARTS,
};

export const figureDocument = () => layersDocument(LAYERS);
