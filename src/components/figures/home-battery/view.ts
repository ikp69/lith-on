import { boxCorners, fitProjection, iso, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";

/** Schematic proportions only (about 10 mm a unit); no real dimensions are claimed. */
export const WIDTH = 640;
export const HEIGHT = 420;
export const AZIMUTH = 54;

export const WALL: Plan = { x: -62, y: -16, w: 124, d: 3, r: 0 };
export const WALL_TOP = 128;
export const FLOOR: Plan = { x: -62, y: -16, w: 124, d: 64, r: 1 };

export const SHELL = { x0: -30, x1: 30, y0: -9, y1: 10, z0: 20, z1: 110 } as const;
export const SKIN = 1.8;
export const COVER: Plan = { x: SHELL.x0 - 0.6, y: SHELL.y1, w: SHELL.x1 - SHELL.x0 + 1.2, d: 2.6, r: 1.2 };

export const MODULE_ZS = [24, 46, 68];
export const MODULE_H = 19;
export const MODULE: Plan = { x: -9, y: -7, w: 36, d: 15.5, r: 0.6 };

/** Where the cover and the module stack go when the unit is opened. */
export const COVER_OUT: Point3 = [-66, 30, 0];
export const MODULES_OUT: Point3 = [0, 40, 0];

const extreme: Point3[] = [
  ...boxCorners(FLOOR, -3, 0),
  ...boxCorners(WALL, 0, WALL_TOP),
  ...boxCorners({ ...COVER, x: COVER.x + COVER_OUT[0], y: COVER.y + COVER_OUT[1] }, SHELL.z0, SHELL.z1),
];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 18, azimuth: AZIMUTH });

export const shift = ([x, y, z]: Point3, k: number) => {
  const [x0, y0] = iso([0, 0, 0], P);
  const [x1, y1] = iso([x * k, y * k, z * k], P);
  return `translate(${(x1 - x0).toFixed(2)} ${(y1 - y0).toFixed(2)})`;
};
