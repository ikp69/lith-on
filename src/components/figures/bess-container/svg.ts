import { layersDocument, type Part } from "../parts";
import {
  CELLS_BEHIND,
  CELLS_FRONT,
  GROUND,
  INTERIOR_BACK,
  LID_PARTS,
  MODULE_BACK_PARTS,
  MODULE_FRONT_PARTS,
  PULLED_CELL_PARTS,
  PULLED_HALO,
  RACK_ABOVE,
  RACK_BELOW,
  RACKS_AFTER,
  RACKS_BEFORE,
  SHELL_BACK,
  SHELL_FRONT,
} from "./geometry";

/**
 * Every layer of the figure, keyed by the slot it fills in live.tsx. The drawing
 * never changes shape: only the groups around these layers move. So the whole
 * drawing is served once as a static, cacheable SVG file
 * (src/app/figures/bess-container.svg) instead of being inlined into every page.
 */
export const LAYERS: Record<string, Part[]> = {
  ground: GROUND,
  "shell-back": SHELL_BACK,
  "interior-back": INTERIOR_BACK,
  "racks-before": RACKS_BEFORE,
  halo: [{ kind: "halo", d: PULLED_HALO }],
  "rack-below": RACK_BELOW,
  "module-back": MODULE_BACK_PARTS,
  "cells-behind": CELLS_BEHIND,
  cell: PULLED_CELL_PARTS,
  "cells-front": CELLS_FRONT,
  "module-front": MODULE_FRONT_PARTS,
  lid: LID_PARTS,
  "rack-above": RACK_ABOVE,
  "racks-after": RACKS_AFTER,
  "shell-front": SHELL_FRONT,
};

/** The whole drawing as one SVG document, one `<g data-layer>` per slot. */
export const figureDocument = () => layersDocument(LAYERS);
