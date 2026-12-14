/**
 * The one model behind the container figure. Every number the card shows is
 * computed here from the reference layout published by BESS.engineer
 * (bess.engineer/visuals/bms-architecture and /visuals/container, CC BY 4.0):
 * one 20 ft LFP container = 12 racks × 4 modules × 104 cells, 314 Ah cells.
 */

export const RACKS = 12;
export const MODULES_PER_RACK = 4;
export const CELLS_PER_MODULE = 104;
/** LFP nominal cell voltage, as the BESS.engineer cell widget labels it ("≈ 3.2 V"). */
export const CELL_VOLTS = 3.2;
export const CELL_AMP_HOURS = 314;

export const CELLS = RACKS * MODULES_PER_RACK * CELLS_PER_MODULE;
export const CELL_KWH = (CELL_VOLTS * CELL_AMP_HOURS) / 1000;
export const MODULE_KWH = CELL_KWH * CELLS_PER_MODULE;
export const RACK_KWH = MODULE_KWH * MODULES_PER_RACK;
export const CONTAINER_KWH = RACK_KWH * RACKS;

export const LEVELS = ["container", "rack", "module", "cell"] as const;
export type Level = (typeof LEVELS)[number];

const grouped = new Intl.NumberFormat("en-IN");

export interface LevelInfo {
  level: Level;
  name: string;
  /** What this level is made of, for the readout. */
  holds: string;
  energy: string;
  /** One plain sentence for screen readers and the caption. */
  spoken: string;
}

export const LEVEL_INFO: Record<Level, LevelInfo> = {
  container: {
    level: "container",
    name: "Container",
    holds: `${RACKS} racks`,
    energy: `${(CONTAINER_KWH / 1000).toFixed(2)} MWh`,
    spoken: `A 20 ft container holds ${RACKS} racks and ${grouped.format(CELLS)} cells, about ${(CONTAINER_KWH / 1000).toFixed(2)} MWh.`,
  },
  rack: {
    level: "rack",
    name: "Rack",
    holds: `${MODULES_PER_RACK} modules`,
    energy: `${Math.round(RACK_KWH)} kWh`,
    spoken: `One rack slides out: ${MODULES_PER_RACK} modules and a rack controller (BCU), about ${Math.round(RACK_KWH)} kWh.`,
  },
  module: {
    level: "module",
    name: "Module",
    holds: `${CELLS_PER_MODULE} cells`,
    energy: `${MODULE_KWH.toFixed(1)} kWh`,
    spoken: `One module slides out of the rack: ${CELLS_PER_MODULE} cells on busbars with a module board (BMU), about ${MODULE_KWH.toFixed(1)} kWh.`,
  },
  cell: {
    level: "cell",
    name: "Cell",
    holds: `LFP ${CELL_VOLTS} V · ${CELL_AMP_HOURS} Ah`,
    energy: `${CELL_KWH.toFixed(2)} kWh`,
    spoken: `One prismatic LFP cell lifts out: ${CELL_VOLTS} V nominal, ${CELL_AMP_HOURS} Ah, about ${CELL_KWH.toFixed(2)} kWh.`,
  },
};

export const readoutOf = (level: Level) => {
  const info = LEVEL_INFO[level];
  return `${info.name} · ${info.holds} · ${info.energy}`;
};

/**
 * Explode schedule. `at` runs 0 → 3 continuously: 0 is the closed container,
 * 1 the rack out, 2 the module out, 3 the lid off and one cell lifted.
 * Each stage owns one unit of `at`, so the motion reads in order.
 */
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

export interface Explode {
  rack: number;
  module: number;
  lidUp: number;
  lidAside: number;
  cell: number;
}

export function explodeOf(at: number): Explode {
  return {
    rack: smooth(at),
    module: smooth(at - 1),
    lidUp: smooth((at - 2) / 0.45),
    lidAside: smooth((at - 2.3) / 0.45),
    cell: smooth((at - 2.55) / 0.45),
  };
}

/** The level the readout names while `at` moves between stages. */
export const levelAt = (at: number): Level => LEVELS[Math.min(LEVELS.length - 1, Math.max(0, Math.round(at)))];
