import { boxCorners, fitProjection, iso, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";

/**
 * World layout. One unit is about 20 mm, so the 20 ft high-cube shell is
 * 303 × 122 × 145 (6,058 × 2,438 × 2,896 mm). x runs along the container,
 * y toward the viewer (the open long side), z up. Inside dimensions of racks,
 * modules and cells are schematic: counts are true, sizes are not to scale.
 */
export const WIDTH = 640;
export const HEIGHT = 400;
export const AZIMUTH = 62;

export const BOX = { x: -151.5, y: -61, w: 303, d: 122 } as const;
export const SHELL_TOP = 145;
export const FLOOR = 6;
export const WALL = 2;
export const POST = 4;
export const RAIL_DEPTH = 4;

export const PAD: Plan = { x: -176, y: -80, w: 352, d: 236, r: 3 };
export const PAD_TOP = 0;
export const PAD_DEPTH = 6;

export const RACK_W = 42;
export const RACK_D = 50;
export const RACK_GAP = 2;
export const RACK_X0 = -116;
export const FRONT_Y = 54;
export const BACK_Y = -54;
export const RACK_BASE = 4;
export const MODULE_H = 15;
export const MODULE_GAP = 1.5;
export const MODULE_SIDE = 2.5;
export const MODULE_BACK = 2;
export const BCU_H = 9;
export const CAP_H = 1.6;

export const COLUMNS = 8;
export const ROWS = 13;
export const CELL_GAP = 0.2;
export const TRAY_WALL = 1;
export const TRAY_FLOOR = 1;
export const CELL_H = 11;
export const LID_H = 1.6;

/** Which rack, module and cell come out. */
export const PULLED_RACK = 2;
export const PULLED_MODULE = 2;
export const PULLED_CELL = { column: 5, row: 10 } as const;

export const RACK_OUT = 80;
export const MODULE_OUT = 58;
export const LID_UP = 12;
export const LID_ASIDE = 44;
export const CELL_UP = 30;

export const rackX = (index: number) => RACK_X0 + index * (RACK_W + RACK_GAP);
export const moduleZ = (index: number) => FLOOR + RACK_BASE + index * (MODULE_H + MODULE_GAP);
export const RACK_TOP = moduleZ(4) + BCU_H;

/** The module's plan inside rack `x0` (front row). */
export const modulePlan = (x0: number): Plan => ({ x: x0 + MODULE_SIDE, y: FRONT_Y - RACK_D + MODULE_BACK, w: RACK_W - 2 * MODULE_SIDE, d: RACK_D - MODULE_BACK, r: 0.6 });

export const CELL_W = (RACK_W - 2 * MODULE_SIDE - 2 * TRAY_WALL - (COLUMNS - 1) * CELL_GAP) / COLUMNS;
export const CELL_D = (RACK_D - MODULE_BACK - 2 * TRAY_WALL - 1.6 - (ROWS - 1) * CELL_GAP) / ROWS;

export function cellPlan(x0: number, column: number, row: number): Plan {
  const tray = modulePlan(x0);
  return {
    x: tray.x + TRAY_WALL + column * (CELL_W + CELL_GAP),
    y: tray.y + TRAY_WALL + row * (CELL_D + CELL_GAP),
    w: CELL_W,
    d: CELL_D,
    r: 0.3,
  };
}

const extreme: Point3[] = [
  ...boxCorners({ ...BOX, r: 0 }, 0, SHELL_TOP + 1),
  ...boxCorners({ x: rackX(PULLED_RACK), y: FRONT_Y - RACK_D + RACK_OUT, w: RACK_W, d: RACK_D, r: 0 }, FLOOR, RACK_TOP),
];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 22, azimuth: AZIMUTH });

/** A world offset as an SVG translate. */
export const shift = (by: Point3) => {
  const [x0, y0] = iso([0, 0, 0], P);
  const [x1, y1] = iso(by, P);
  return `translate(${(x1 - x0).toFixed(2)} ${(y1 - y0).toFixed(2)})`;
};

export type Box = [number, number, number, number];

function frameOf(points: Point3[], pad: number): Box {
  const flat = points.map((point) => iso(point, P));
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of flat) {
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  left -= pad;
  right += pad;
  top -= pad;
  bottom += pad;
  const want = WIDTH / HEIGHT;
  let w = right - left;
  let h = bottom - top;
  if (w / h < want) {
    const grow = h * want - w;
    left -= grow / 2;
    w += grow;
  } else {
    const grow = w / want - h;
    top -= grow / 2;
    h += grow;
  }
  return [left, top, w, h];
}

const rackOut = rackX(PULLED_RACK);
const moduleBox = modulePlan(rackOut);
const moduleOutY = moduleBox.y + RACK_OUT + MODULE_OUT;
const moduleZ0 = moduleZ(PULLED_MODULE);

/** The viewBox at each level, from the parts that level is about. */
export const FRAMES: Box[] = [
  frameOf([...boxCorners(PAD, PAD_TOP - PAD_DEPTH, PAD_TOP), ...boxCorners({ ...BOX, r: 0 }, 0, SHELL_TOP + 1)], 6),
  frameOf(
    [
      ...boxCorners({ ...BOX, r: 0 }, 0, SHELL_TOP),
      ...boxCorners({ x: rackOut, y: FRONT_Y - RACK_D + RACK_OUT, w: RACK_W, d: RACK_D, r: 0 }, FLOOR, RACK_TOP),
    ],
    14,
  ),
  frameOf(
    [
      ...boxCorners({ x: rackOut, y: FRONT_Y - RACK_D + RACK_OUT, w: RACK_W, d: RACK_D, r: 0 }, FLOOR, RACK_TOP),
      ...boxCorners({ ...moduleBox, y: moduleOutY }, moduleZ0, moduleZ0 + MODULE_H),
    ],
    12,
  ),
  frameOf(
    [
      ...boxCorners({ ...moduleBox, y: moduleOutY }, moduleZ0, moduleZ0 + MODULE_H + CELL_UP + 4),
      ...boxCorners({ ...moduleBox, x: moduleBox.x + LID_ASIDE, y: moduleOutY }, moduleZ0 + MODULE_H, moduleZ0 + MODULE_H + LID_UP + LID_H),
    ],
    8,
  ),
];

/** The pulled parts' world offsets at a given explode. */
export const OUT = {
  rack: [0, RACK_OUT, 0] as Point3,
  module: [0, MODULE_OUT, 0] as Point3,
  lidUp: [0, 0, LID_UP] as Point3,
  lidAside: [LID_ASIDE, 0, 0] as Point3,
  cell: [0, 0, CELL_UP] as Point3,
};
