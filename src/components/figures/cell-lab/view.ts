/** Cross-section geometry, in SVG units. Schematic and not to scale; layout after BESS.engineer (CC BY 4.0). */

export const WIDTH = 720;
export const HEIGHT = 440;

/** Top and bottom of the cell body. */
export const TOP = 150;
export const BOTTOM = 370;

export const COPPER = { x: 66, w: 14 };
export const ANODE = { x: 80, w: 170 };
export const ELECTROLYTE = { x: 250, w: 220 };
export const SEPARATOR = { x: 352, w: 16 };
export const CATHODE = { x: 470, w: 170 };
export const ALUMINIUM = { x: 640, w: 14 };

/** Where ions leave and meet each electrode face. */
export const ANODE_FACE = ANODE.x + ANODE.w;
export const CATHODE_FACE = CATHODE.x;

/** Graphite sheets (and LFP lattice rows) run across each electrode; lithium docks between them. */
export const SHEETS = [160, 200, 240, 280, 320, 360];
export const SITE_ROWS = [180, 220, 260, 300, 340];
export const ANODE_COLUMNS = [110, 145, 180, 215];
export const CATHODE_COLUMNS = [505, 540, 575, 610];

/** The outside wire: up from the copper collector, across through the load or charger, down to the aluminium one. */
export const WIRE_Y = 70;
export const WIRE_LEFT = COPPER.x + COPPER.w / 2;
export const WIRE_RIGHT = ALUMINIUM.x + ALUMINIUM.w / 2;
export const WIRE: [number, number][] = [
  [WIRE_LEFT, TOP],
  [WIRE_LEFT, WIRE_Y],
  [WIRE_RIGHT, WIRE_Y],
  [WIRE_RIGHT, TOP],
];
export const BOX = { x: 300, y: 52, w: 120, h: 36 };

const legs = WIRE.slice(1).map((point, index) => Math.hypot(point[0] - WIRE[index][0], point[1] - WIRE[index][1]));
const wireLength = legs.reduce((sum, leg) => sum + leg, 0);

/** A point `u` (0–1) of the way along the wire from the anode end. */
export function onWire(u: number): [number, number] {
  let left = Math.max(0, Math.min(1, u)) * wireLength;
  for (const [index, leg] of legs.entries()) {
    if (left <= leg) {
      const k = leg ? left / leg : 0;
      return [WIRE[index][0] + (WIRE[index + 1][0] - WIRE[index][0]) * k, WIRE[index][1] + (WIRE[index + 1][1] - WIRE[index][1]) * k];
    }
    left -= leg;
  }
  return WIRE[WIRE.length - 1];
}

/** Chart geometry (both charts share it): x across 36–308, volts 2.45–3.8 V up 126–14. */
export const CHART_W = 320;
export const CHART_H = 158;
export const CHART_LEFT = 36;
export const CHART_RIGHT = 308;
export const CHART_TOP = 14;
export const CHART_BOTTOM = 126;
export const chartX = (share: number) => CHART_LEFT + share * (CHART_RIGHT - CHART_LEFT);
export const chartY = (volts: number) => CHART_BOTTOM - ((volts - 2.45) / 1.35) * (CHART_BOTTOM - CHART_TOP);
export const VOLT_TICKS: [number, string][] = [
  [3.45, "3.45"],
  [3.2, "3.2"],
  [3, "3.0"],
];
/** State-of-charge bins the overpotential shading is recorded in. */
export const BINS = 120;
