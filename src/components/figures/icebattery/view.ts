import { boxCorners, fitProjection, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";

/** Schematic outdoor battery cabinet with its front cut away. Not to scale; the coating is drawn far thicker than 0.4 mm. */
export const WIDTH = 640;
export const HEIGHT = 420;
export const AZIMUTH = 45;

export const PAD: Plan = { x: -48, y: -36, w: 96, d: 78, r: 2 };
export const PAD_H = 4;

export const CAB = { x0: -30, x1: 30, y0: -22, y1: 22 } as const;
export const BASE_H = 3;
export const WALL = 1.6;
export const TOP = 70;
export const ROOF_H = 2;
export const ROOF_TOP = TOP + ROOF_H;
/** Exaggerated so the layer reads; the real film is 0.3–0.4 mm. */
export const COAT = 0.9;
export const COAT_TOP = ROOF_TOP + COAT;

/** Sunlight comes from upper left (−x, +y), heading down into the roof. */
export const SUN_DIR: Point3 = [0.5, -0.35, -1];
export const LANDINGS: [number, number][] = [
  [-16, -8],
  [0, 4],
  [16, -10],
];
export const RAY_IN = 44;
export const RAY_OUT = 34;

export const rayIn = ([x, y]: [number, number]): Point3[] => [
  [x - SUN_DIR[0] * RAY_IN, y - SUN_DIR[1] * RAY_IN, COAT_TOP - SUN_DIR[2] * RAY_IN],
  [x, y, COAT_TOP],
];
export const rayOut = ([x, y]: [number, number]): Point3[] => [
  [x, y, COAT_TOP],
  [x + SUN_DIR[0] * RAY_OUT, y + SUN_DIR[1] * RAY_OUT, COAT_TOP - SUN_DIR[2] * RAY_OUT],
];
export const SUN: Point3 = [0 - SUN_DIR[0] * 56, 4 - SUN_DIR[1] * 56, COAT_TOP - SUN_DIR[2] * 56];

/** Far-infrared radiation leaving the roof: wavy lines rising from these points. */
export const EMITTERS: [number, number][] = [
  [-22, 17],
  [-8, 18],
  [6, 19],
];
export const WAVE_TOP = COAT_TOP + 18;

const extreme: Point3[] = [
  ...boxCorners(PAD, -PAD_H, 0),
  ...boxCorners({ x: CAB.x0 - 1, y: CAB.y0 - 1, w: 62, d: 46, r: 0 }, 0, COAT_TOP),
  ...LANDINGS.flatMap((land) => [...rayIn(land), ...rayOut(land)]),
  ...EMITTERS.map(([x, y]) => [x, y, WAVE_TOP] as Point3),
  [SUN[0], SUN[1], SUN[2] + 8],
];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 20, azimuth: AZIMUTH });
