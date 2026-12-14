import { layersDocument, type Part } from "../parts";
import { CIRCUIT, GROUND, STACK } from "./geometry";

/** Every layer of the LFP cell figure, keyed by the slot it fills in live.tsx. Served as /figures/lfp-cell.svg. */
export const LAYERS: Record<string, Part[]> = { ground: GROUND, stack: STACK, circuit: CIRCUIT };

export const figureDocument = () => layersDocument(LAYERS);
