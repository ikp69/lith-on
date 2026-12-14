import { layersDocument, type Part } from "../parts";
import { COVER_PARTS, GROUND, MODULE_PARTS, SHELL_FRONT, SHELL_PARTS } from "./geometry";

/** Every layer of the home battery figure, keyed by the slot it fills in live.tsx. Served as /figures/home-battery.svg. */
export const LAYERS: Record<string, Part[]> = { ground: GROUND, shell: SHELL_PARTS, modules: MODULE_PARTS, "shell-front": SHELL_FRONT, cover: COVER_PARTS };

export const figureDocument = () => layersDocument(LAYERS);
