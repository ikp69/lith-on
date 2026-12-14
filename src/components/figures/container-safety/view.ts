import { boxCorners, fitProjection, iso, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";

/** One container, schematic: about 150 × 60 × 72 units for a 20 ft high-cube. Front long wall cut away. */
export const WIDTH = 640;
export const HEIGHT = 400;
export const AZIMUTH = 58;
/** A little lower than the kit default, so the bay shows under the roof edge. */
export const ELEVATION = 25;

export const PAD: Plan = { x: -92, y: -44, w: 196, d: 92, r: 3 };
export const PAD_H = 5;

export const BOX = { x0: -75, x1: 75, y0: -30, y1: 30 } as const;
export const FLOOR = 4;
export const WALL = 1.5;
export const TOP = 70;
export const ROOF_H = 2.5;
export const ROOF_TOP = TOP + ROOF_H;

/** The short piece of front wall that stays: it carries the inlet, fire panel and E-stop. */
export const FRONT_FROM = 40;

export const RACK_XS = [-68, -46, -24, -2, 20];
export const RACK = { w: 18, y: -28, d: 22, h: 50 } as const;

/** Deflagration panels in the roof. */
export const PANELS: Plan[] = [
  { x: -52, y: -14, w: 24, d: 28, r: 0.8 },
  { x: -10, y: -14, w: 24, d: 28, r: 0.8 },
];
export const PANEL_LIFT = 12;

export const HVAC: Plan = { x: BOX.x1, y: 2, w: 10, d: 22, r: 0.8 };
export const HVAC_Z = [12, 46] as const;
export const FAN = { y: -14, z: 59, r: 7 } as const;
export const INLET = { x0: 52, x1: 64, z0: 9, z1: 19 } as const;

const AISLE_Y = 12;
/** HVAC loop: out along the ceiling, down the far end, back along the floor. */
export const AIR_LOOP: Point3[] = [
  [BOX.x1 - 2, AISLE_Y, 40],
  [BOX.x1 - 6, AISLE_Y, 58],
  [BOX.x0 + 6, AISLE_Y, 58],
  [BOX.x0 + 6, AISLE_Y, 10],
  [BOX.x1 - 8, AISLE_Y, 10],
  [BOX.x1 - 2, AISLE_Y, 20],
];
/** Purge: in at the inlet, along the floor, up the far end and out through the exhaust fan. */
export const PURGE: Point3[] = [
  [(INLET.x0 + INLET.x1) / 2, BOX.y1 - 2, 14],
  [(INLET.x0 + INLET.x1) / 2, AISLE_Y, 10],
  [BOX.x0 + 8, AISLE_Y, 10],
  [BOX.x0 + 8, AISLE_Y, 58],
  [BOX.x1 - 8, AISLE_Y, 58],
  [BOX.x1 - 2, FAN.y, FAN.z],
];

export const vents = (panel: Plan): Point3[][] =>
  [0.3, 0.7].map((k) => [
    [panel.x + panel.w * k, panel.y + panel.d / 2, ROOF_TOP],
    [panel.x + panel.w * k, panel.y + panel.d / 2, ROOF_TOP + 26],
  ]);

const extreme: Point3[] = [...boxCorners(PAD, -PAD_H, 0), ...boxCorners({ x: BOX.x0, y: BOX.y0, w: 160, d: 60, r: 0 }, 0, ROOF_TOP + PANEL_LIFT + 6)];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 16, azimuth: AZIMUTH, elevation: ELEVATION });

export const shift = (by: Point3) => {
  const [x0, y0] = iso([0, 0, 0], P);
  const [x1, y1] = iso(by, P);
  return [x1 - x0, y1 - y0] as const;
};
