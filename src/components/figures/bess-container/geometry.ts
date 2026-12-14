import {
  corners,
  depthOf,
  haloOf,
  insetPlan,
  iso,
  lineOnTop,
  pathOf,
  planOutline,
  ring,
  segment,
  sideRing,
  sideSeam,
  slabOf,
  type Flat,
  type Plan,
  type Point3,
  type SolidPaths,
} from "@/components/iso/iso-kit";
import {
  BACK_Y,
  BCU_H,
  BOX,
  CAP_H,
  CELL_D,
  CELL_H,
  COLUMNS,
  FLOOR,
  FRONT_Y,
  LID_H,
  MODULE_H,
  MODULE_SIDE,
  P,
  PAD,
  PAD_DEPTH,
  PAD_TOP,
  POST,
  PULLED_CELL,
  PULLED_MODULE,
  PULLED_RACK,
  RACK_BASE,
  RACK_D,
  RACK_TOP,
  RACK_W,
  ROWS,
  SHELL_TOP,
  TRAY_FLOOR,
  TRAY_WALL,
  WALL,
  cellPlan,
  modulePlan,
  moduleZ,
  rackX,
} from "./view";
import { dots, join, line, solid, type Part } from "../parts";

export type { Part } from "../parts";

const box = (x: number, y: number, w: number, d: number, r = 0.4): Plan => ({ x, y, w, d, r });
const slab = (plan: Plan, z: number, h: number, steps = 2, bevel = 0) => slabOf(plan, z, h, P, steps, bevel);
const at = (point: Point3) => iso(point, P);

/** A closed rectangle on a vertical face facing +y (front faces). */
const rectY = (x0: number, x1: number, z0: number, z1: number, y: number) => pathOf([at([x0, y, z0]), at([x1, y, z0]), at([x1, y, z1]), at([x0, y, z1])], true);
/** A closed rectangle on a vertical face facing +x (end faces). */
const rectX = (y0: number, y1: number, z0: number, z1: number, x: number) => pathOf([at([x, y0, z0]), at([x, y1, z0]), at([x, y1, z1]), at([x, y0, z1])], true);
/** A closed slot (stadium) on a front face, for vents and grips. */
function slotY(x0: number, x1: number, z: number, h: number, y: number) {
  const r = h / 2;
  const points: Flat[] = [];
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI / 2 + (Math.PI * i) / 8;
    points.push(at([x0 + r + Math.cos(a) * r, y, z + Math.sin(a) * r]));
  }
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / 8;
    points.push(at([x1 - r + Math.cos(a) * r, y, z + Math.sin(a) * r]));
  }
  return pathOf(points, true);
}

/* ------------------------------------------------------------------ ground */

const CONTAINER_PLAN: Plan = { ...BOX, r: 0 };

export const GROUND: Part[] = [
  { kind: "halo", d: haloOf(PAD, PAD_TOP - PAD_DEPTH, PAD_DEPTH, P) },
  solid(slab(PAD, PAD_TOP - PAD_DEPTH, PAD_DEPTH, 3, 1.2), "lo"),
  line(planOutline(insetPlan(PAD, 5), PAD_TOP, P, 3), "faint"),
  line(join([-70, 70].map((x) => lineOnTop([x, PAD.y + 5], [x, PAD.y + PAD.d - 5], PAD_TOP, P))), "faint"),
  line(lineOnTop([PAD.x + 5, 96], [PAD.x + PAD.w - 5, 96], PAD_TOP, P), "faint"),
  // A drain grate in the service apron: a closed frame with its bars.
  line(planOutline(box(118, 112, 36, 10, 0.6), PAD_TOP, P, 2), "lo"),
  line(join(Array.from({ length: 8 }, (_, i) => lineOnTop([122 + i * 4, 112], [122 + i * 4, 122], PAD_TOP, P))), "faint"),
  dots(corners(CONTAINER_PLAN, -5).map(([x, y]) => at([x, y, PAD_TOP])), 0.55, "mid"),
  line(join(corners(CONTAINER_PLAN, -5).map(([x, y]) => ring(x, y, 1.6, PAD_TOP, P, 16))), "lo"),
  { kind: "halo", d: haloOf(CONTAINER_PLAN, PAD_TOP, 4, P) },
];

/* ------------------------------------------------------- container, back */

const X0 = BOX.x;
const X1 = BOX.x + BOX.w;
const Y0 = BOX.y;
const Y1 = BOX.y + BOX.d;
const WALL_TOP = SHELL_TOP - 6;

const ribsX = (from: number, to: number, step: number, y: number, z0: number, z1: number) => {
  const list: string[] = [];
  for (let x = from; x <= to + 0.01; x += step) list.push(segment([x, y, z0], [x, y, z1], P));
  return join(list);
};
const ribsY = (from: number, to: number, step: number, x: number, z0: number, z1: number) => {
  const list: string[] = [];
  for (let y = from; y <= to + 0.01; y += step) list.push(segment([x, y, z0], [x, y, z1], P));
  return join(list);
};

export const SHELL_BACK: Part[] = [
  // Base frame and floor: the front face is the bottom side rail.
  solid(slab(CONTAINER_PLAN, 0, FLOOR, 2, 0.6), "mid", { inner: sideSeam(CONTAINER_PLAN, 2.2, P, 2), innerTone: "faint" }),
  line(join([-110, -60, -10, 40, 90].map((x) => lineOnTop([x, Y0 + WALL], [x, Y1 - 1], FLOOR, P))), "faint"),
  solid(slab(box(X0, Y0, POST, POST), 0, SHELL_TOP), "mid"),
  // Back wall: its inner face carries the corrugation.
  solid(slab(box(X0 + POST, Y0, BOX.w - 2 * POST, WALL), FLOOR, WALL_TOP - FLOOR), "mid"),
  line(ribsX(X0 + 10, X1 - 10, 7, Y0 + WALL, FLOOR, WALL_TOP), "faint"),
  // Far end wall, seen from inside.
  solid(slab(box(X0, Y0 + POST, WALL, BOX.d - POST), FLOOR, WALL_TOP - FLOOR), "mid"),
  line(ribsY(Y0 + 9, Y1 - 9, 7, X0 + WALL, FLOOR, WALL_TOP), "faint"),
];

/* ------------------------------------------------------------- cabinets */

const CAB_X = X0 + WALL;
const CAB_W = rackX(0) - 3 - CAB_X;
const CAB_TOP = 112;

function cabinet(y: number, front: boolean): Part[] {
  const plan = box(CAB_X, y, CAB_W, RACK_D, 0.6);
  const parts: Part[] = [solid(slab(plan, FLOOR, CAB_TOP - FLOOR, 2, 0.5), "mid")];
  if (!front) return parts;
  const fy = y + RACK_D;
  const mid = CAB_X + CAB_W / 2;
  parts.push(
    line(segment([mid, fy, FLOOR + 3], [mid, fy, CAB_TOP - 3], P), "lo"),
    line(rectY(CAB_X + 1.5, CAB_X + CAB_W - 1.5, FLOOR + 3, CAB_TOP - 3, fy), "faint"),
    line(join([0, 1, 2, 3].map((i) => slotY(CAB_X + 4, mid - 3, FLOOR + 10 + i * 4, 1.6, fy))), "lo"),
    line(join([0, 1, 2, 3].map((i) => slotY(mid + 3, CAB_X + CAB_W - 4, FLOOR + 10 + i * 4, 1.6, fy))), "lo"),
    solid(slab(box(mid - 2.6, fy, 1.2, 1.2), 60, 12), "mid"),
    solid(slab(box(mid + 1.4, fy, 1.2, 1.2), 60, 12), "mid"),
    // Fire alarm panel and the emergency stop on the door.
    solid(slab(box(CAB_X + 4, fy, 9, 1.4, 0.3), 84, 12, 2, 0.3), "mid"),
    line(rectY(CAB_X + 5.5, CAB_X + 11.5, 90, 94, fy + 1.4), "lo"),
    dots([at([CAB_X + 6.5, fy + 1.4, 87]), at([CAB_X + 8.5, fy + 1.4, 87])], 0.45, "mid"),
    line(sideRing([mid + 8, fy, 92], 2.2, "y", P, 24), "red"),
    line(sideRing([mid + 8, fy, 92], 1.1, "y", P, 16), "red"),
    dots([at([mid + 8, fy, 92])], 0.5, "mid"),
  );
  return parts;
}

/* ---------------------------------------------------------------- racks */

const RACK_Y = FRONT_Y - RACK_D;

/** The front details of a module whose front face sits at y = fy. */
function moduleFront(x0: number, z0: number, fy: number) {
  const w = RACK_W - 2 * MODULE_SIDE;
  const mx = x0 + MODULE_SIDE;
  return {
    handles: [mx + 3, mx + w - 4.4].map((hx) => solid(slab(box(hx, fy, 1.4, 1.3, 0.3), z0 + 3.5, 8, 2), "mid")),
    lines: join([
      rectY(mx + 9, mx + 19, z0 + 8.5, z0 + 12, fy),
      sideRing([mx + 23, fy, z0 + 5], 1.1, "y", P, 16),
      sideRing([mx + 27, fy, z0 + 5], 1.1, "y", P, 16),
      slotY(mx + 22, mx + w - 7, z0 + 11, 1.4, fy),
    ]),
    rules: join([lineOnRule(mx + 10.2, mx + 17.6, z0 + 10.8, fy), lineOnRule(mx + 10.2, mx + 15.4, z0 + 9.6, fy)]),
    dots: [at([mx + 23, fy, z0 + 5]), at([mx + 27, fy, z0 + 5])],
    led: at([mx + 9.8, fy, z0 + 5]),
  };
}
const lineOnRule = (x0: number, x1: number, z: number, y: number) => segment([x0, y, z], [x1, y, z], P);

function rackBack(x0: number): Part[] {
  const sideL = box(x0, RACK_Y, MODULE_SIDE, RACK_D, 0.3);
  return [
    solid(slab(box(x0 + MODULE_SIDE, RACK_Y, RACK_W - 2 * MODULE_SIDE, RACK_D - 2), FLOOR, RACK_BASE), "lo"),
    solid(slab(box(x0, RACK_Y, RACK_W, 1.4), FLOOR, RACK_TOP - FLOOR), "mid"),
    solid(slab(sideL, FLOOR, RACK_TOP - FLOOR), "mid"),
  ];
}

function moduleBlock(x0: number, index: number): Part[] {
  const z0 = moduleZ(index);
  const plan = modulePlan(x0);
  const front = moduleFront(x0, z0, FRONT_Y);
  return [
    solid(slab(plan, z0, MODULE_H - 0.4, 2, 0.4), "mid"),
    line(front.lines, "lo"),
    line(front.rules, "lo", { free: true }),
    dots([...front.dots, front.led], 0.45, "mid"),
    ...front.handles,
  ];
}

function bcu(x0: number, live: boolean): Part[] {
  const z0 = moduleZ(4);
  const plan = box(x0 + MODULE_SIDE, RACK_Y + 1.4, RACK_W - 2 * MODULE_SIDE, RACK_D - 1.4, 0.4);
  const fy = FRONT_Y;
  const mx = plan.x;
  return [
    solid(slab(plan, z0, BCU_H - 0.6, 2, 0.4), "mid"),
    line(join([rectY(mx + 3, mx + 13, z0 + 2.5, z0 + 6.5, fy), sideRing([mx + 26, fy, z0 + 4.2], 1.2, "y", P, 16), sideRing([mx + 31, fy, z0 + 4.2], 1.2, "y", P, 16)]), "lo"),
    line(join([lineOnRule(mx + 4.2, mx + 10.5, z0 + 5.2, fy + 0.01), lineOnRule(mx + 4.2, mx + 8.6, z0 + 3.9, fy + 0.01)]), "faint", { free: true }),
    dots([at([mx + 16, fy, z0 + 5.6]), at([mx + 18.4, fy, z0 + 5.6])], 0.45, "mid"),
    dots([at([mx + 20.8, fy, z0 + 5.6])], 0.5, "mid", live),
    dots([at([mx + 26, fy, z0 + 4.2]), at([mx + 31, fy, z0 + 4.2])], 0.45, "mid"),
  ];
}

function rackFront(x0: number, label: string): Part[] {
  const side = box(x0 + RACK_W - MODULE_SIDE, RACK_Y, MODULE_SIDE, RACK_D, 0.3);
  const fx = x0 + RACK_W;
  return [
    solid(slab(box(x0, RACK_Y, RACK_W, RACK_D, 0.5), RACK_TOP, CAP_H, 2, 0.5), "mid"),
    line(join(corners(box(x0, RACK_Y, RACK_W, RACK_D), 3).map(([x, y]) => ring(x, y, 0.9, RACK_TOP + CAP_H, P, 12))), "lo"),
    solid(slab(side, FLOOR, RACK_TOP - FLOOR), "mid", {
      inner: join([ribsY(RACK_Y + 12, RACK_Y + RACK_D - 12, 13, fx, FLOOR + RACK_BASE, RACK_TOP), segment([fx, RACK_Y, FLOOR + RACK_BASE], [fx, FRONT_Y, FLOOR + RACK_BASE], P)]),
      innerTone: "faint",
      part: label,
    }),
  ];
}

function rack(index: number): Part[] {
  const x0 = rackX(index);
  return [...rackBack(x0), ...[0, 1, 2, 3].flatMap((m) => moduleBlock(x0, m)), ...bcu(x0, false), ...rackFront(x0, "")];
}

function backRack(index: number): Part[] {
  const x0 = rackX(index);
  const plan = box(x0, BACK_Y, RACK_W, RACK_D, 0.5);
  const by = BACK_Y + RACK_D;
  return [
    solid(slab(plan, FLOOR, RACK_TOP - FLOOR, 2, 0.4), "mid"),
    line(join([segment([x0 + 14, by, FLOOR], [x0 + 14, by, RACK_TOP], P), segment([x0 + 28, by, FLOOR], [x0 + 28, by, RACK_TOP], P)]), "faint"),
    solid(slab(plan, RACK_TOP, CAP_H, 2, 0.4), "mid"),
  ];
}

export const INTERIOR_BACK: Part[] = [
  ...cabinet(BACK_Y, false),
  ...[0, 1, 2, 3, 4, 5].flatMap(backRack),
  // Coolant manifold in the aisle between the rows, on the floor.
  solid(slab(box(rackX(0), -2.6, 6 * RACK_W + 5 * 2, 1.8, 0.9), FLOOR, 1.8, 6), "mid", { crease: "none" }),
  solid(slab(box(rackX(0), 0.8, 6 * RACK_W + 5 * 2, 1.8, 0.9), FLOOR, 1.8, 6), "mid", { crease: "none" }),
  ...cabinet(RACK_Y, true),
];

export const RACKS_BEFORE: Part[] = Array.from({ length: PULLED_RACK }, (_, i) => rack(i)).flat();
export const RACKS_AFTER: Part[] = Array.from({ length: 5 - PULLED_RACK }, (_, i) => rack(PULLED_RACK + 1 + i)).flat();

/* ------------------------------------------------------ the pulled rack */

const PX = rackX(PULLED_RACK);

export const PULLED_HALO = haloOf(box(PX, RACK_Y, RACK_W, RACK_D, 2), PAD_TOP, 2, P);

const below = Array.from({ length: PULLED_MODULE }, (_, m) => m);
const above = Array.from({ length: 3 - PULLED_MODULE }, (_, i) => PULLED_MODULE + 1 + i);
export const RACK_BELOW: Part[] = [...rackBack(PX), ...below.flatMap((m) => moduleBlock(PX, m))];
export const RACK_ABOVE: Part[] = [...above.flatMap((m) => moduleBlock(PX, m)), ...bcu(PX, true), ...rackFront(PX, "rack")];

/* ----------------------------------------------------- the pulled module */

const M = modulePlan(PX);
const MZ = moduleZ(PULLED_MODULE);
const WALL_H = MODULE_H - LID_H - 0.4;
const FRONT_D = 2.6;
const cellTop = MZ + TRAY_FLOOR + CELL_H;

export const MODULE_BACK_PARTS: Part[] = [
  solid(slab(M, MZ, TRAY_FLOOR, 2), "lo", { part: "module" }),
  solid(slab(box(M.x, M.y, M.w, TRAY_WALL), MZ, WALL_H), "mid"),
  solid(slab(box(M.x, M.y, TRAY_WALL, M.d - FRONT_D), MZ, WALL_H), "mid"),
];

interface CellArt {
  key: string;
  body: Part;
  terminals: Flat[];
  rings: string;
  vent: string;
  bar: string;
  barFill: SolidPaths | null;
  depth: number;
}

const isPulled = (column: number, row: number) => column === PULLED_CELL.column && row === PULLED_CELL.row;

function cellArt(column: number, row: number): CellArt {
  const plan = cellPlan(PX, column, row);
  const cx = plan.x + plan.w / 2;
  const cy = plan.y + plan.d / 2;
  const tz = cellTop;
  const pulled = isPulled(column, row);
  const terminals: Plan[] = [-1, 1].map((side) => box(cx + side * 1.25 - 0.55, cy - 0.55, 1.1, 1.1, 0.5));
  // Busbar from this cell back to the one before it in the row, on alternating sides.
  const side = row % 2 === 0 ? 1 : -1;
  const joinsPulled = isPulled(column, row - 1) || pulled;
  const bar = row > 0 && !joinsPulled ? box(cx + side * 1.25 - 0.7, cy - CELL_D - 0.4, 1.4, CELL_D + 0.8, 0.3) : null;
  return {
    key: `${column}-${row}`,
    body: solid(slab({ ...plan, r: 0.3 }, MZ + TRAY_FLOOR, CELL_H, 2, 0.3), pulled ? "hi" : "mid", pulled ? { part: "cell", crease: "lo" } : {}),
    terminals: terminals.map((t) => at([t.x + 0.55, t.y + 0.55, tz])),
    rings: join(terminals.map((t) => ring(t.x + 0.55, t.y + 0.55, 0.7, tz, P, 12))),
    vent: planOutline(box(cx - 0.5, cy - 0.35, 1, 0.7, 0.35), tz, P, 3),
    bar: bar ? planOutline(bar, tz + 0.35, P, 2) : "",
    barFill: bar ? slab(bar, tz, 0.35, 2) : null,
    depth: depthOf([cx, cy, tz], P),
  };
}

const CELL_LIST: CellArt[] = [];
for (let column = 0; column < COLUMNS; column++) for (let row = 0; row < ROWS; row++) CELL_LIST.push(cellArt(column, row));
CELL_LIST.sort((a, b) => a.depth - b.depth);

const pulledIndex = CELL_LIST.findIndex((cell) => cell.key === `${PULLED_CELL.column}-${PULLED_CELL.row}`);

function cellLayer(list: CellArt[]): Part[] {
  const bars = list.filter((cell) => cell.barFill);
  return [
    ...list.map((cell) => cell.body),
    ...bars.map((cell) => solid(cell.barFill as SolidPaths, "lo", { crease: "none" })),
    line(join(list.map((cell) => cell.vent)), "faint"),
    line(join(list.map((cell) => cell.rings)), "lo"),
    dots(list.flatMap((cell) => cell.terminals), 0.42, "mid"),
  ];
}

export const CELLS_BEHIND: Part[] = cellLayer(CELL_LIST.slice(0, pulledIndex));
export const CELLS_FRONT: Part[] = cellLayer(CELL_LIST.slice(pulledIndex + 1));

const PULLED = CELL_LIST[pulledIndex];
export const PULLED_CELL_PARTS: Part[] = [
  PULLED.body,
  line(PULLED.vent, "lo"),
  line(PULLED.rings, "mid"),
  dots(PULLED.terminals, 0.5, "hi"),
];

const moduleFrontArt = moduleFront(PX, MZ, FRONT_Y);
export const MODULE_FRONT_PARTS: Part[] = [
  solid(slab(box(M.x + M.w - TRAY_WALL, M.y, TRAY_WALL, M.d - FRONT_D), MZ, WALL_H), "mid"),
  // The front plate, flush with the rack front and level with the lid top.
  solid(slab(box(M.x, FRONT_Y - FRONT_D, M.w, FRONT_D, 0.3), MZ, MODULE_H - 0.4, 2, 0.4), "mid"),
  line(moduleFrontArt.lines, "lo"),
  line(moduleFrontArt.rules, "lo", { free: true }),
  dots([...moduleFrontArt.dots, moduleFrontArt.led], 0.45, "mid"),
  ...moduleFrontArt.handles,
];

const LID: Plan = box(M.x, M.y, M.w, M.d - FRONT_D, 0.4);
const LID_Z = MZ + WALL_H;
export const LID_PARTS: Part[] = [
  solid(slab(LID, LID_Z, LID_H, 2, 0.4), "mid"),
  line(planOutline(insetPlan(LID, 2.4), LID_Z + LID_H, P, 2), "faint"),
  line(join([1, 2, 3].map((i) => lineOnTop([LID.x + 2.4, LID.y + (LID.d * i) / 4], [LID.x + LID.w - 2.4, LID.y + (LID.d * i) / 4], LID_Z + LID_H, P))), "faint"),
  dots(corners(LID, 1.2).map(([x, y]) => at([x, y, LID_Z + LID_H])), 0.42, "mid"),
];

/* ------------------------------------------------------ container, front */

const HVAC_PLAN = box(X1, -36, 8, 56, 0.6);

export const SHELL_FRONT: Part[] = [
  // Near end wall, outside face, with the HVAC unit and exhaust fan on it.
  solid(slab(box(X1 - WALL, Y0 + POST, WALL, BOX.d - 2 * POST), FLOOR, WALL_TOP - FLOOR), "mid"),
  line(ribsY(Y0 + 8, Y1 - 8, 6, X1, FLOOR, WALL_TOP), "faint"),
  solid(slab(HVAC_PLAN, 34, 78, 2, 0.6), "mid"),
  line(join([-8, 8].map((dy) => sideRing([X1 + 8, -8 + dy * 1.6, 92], 9, "x", P, 40)).concat([-8, 8].map((dy) => sideRing([X1 + 8, -8 + dy * 1.6, 92], 7.2, "x", P, 36)))), "lo"),
  line(join([-8, 8].map((dy) => sideRing([X1 + 8, -8 + dy * 1.6, 92], 2, "x", P, 16))), "mid"),
  line(join(Array.from({ length: 7 }, (_, i) => segment([X1 + 8, -33, 40 + i * 4.4], [X1 + 8, 17, 40 + i * 4.4], P))), "faint"),
  line(rectX(-33, 17, 38, 70, X1 + 8), "lo"),
  // Exhaust fan (NFPA 69 purge) high on the wall, near the door side.
  line(join([sideRing([X1, 40, 118], 5, "x", P, 32), sideRing([X1, 40, 118], 3.4, "x", P, 28)]), "lo"),
  dots([at([X1, 40, 118])], 0.5, "mid"),
  // Corner posts at the near side and far end.
  solid(slab(box(X1 - POST, Y0, POST, POST), 0, SHELL_TOP), "mid"),
  solid(slab(box(X0, Y1 - POST, POST, POST), 0, SHELL_TOP), "mid"),
  solid(slab(box(X1 - POST, Y1 - POST, POST, POST), 0, SHELL_TOP), "mid"),
  // Roof, whose front face is the top side rail.
  solid(slab(box(X0, Y0, BOX.w, BOX.d, 0), WALL_TOP, SHELL_TOP - WALL_TOP, 2, 0.8), "mid"),
  line(join([X0 + 0.8, X1 - POST + 0.8].flatMap((x) => [rectY(x, x + 2.4, 1.2, 4.6, Y1), rectY(x, x + 2.4, SHELL_TOP - 4.6, SHELL_TOP - 1.2, Y1)])), "lo"),
  line(join([-120, -95, -70, 70, 95, 120].map((x) => lineOnTop([x, Y0 + 1], [x, Y1 - 1], SHELL_TOP, P))), "faint"),
  // Deflagration vent panels (NFPA 68) on the roof.
  ...[-46, 6].flatMap((x): Part[] => {
    const plan = box(x, -36, 40, 72, 1);
    return [
      solid(slab(plan, SHELL_TOP, 0.8, 3, 0.3), "mid", { crease: "faint" }),
      line(planOutline(insetPlan(plan, 2.4), SHELL_TOP + 0.8, P, 3), "faint"),
      dots(corners(plan, 1.3).map(([cx, cy]) => at([cx, cy, SHELL_TOP + 0.8])), 0.45, "mid"),
    ];
  }),
  ...corners(box(X0, Y0, BOX.w, BOX.d), 0).map(([x, y]) => solid(slab(box(x < 0 ? x : x - 7, y < 0 ? y : y - 7, 7, 7, 0.4), SHELL_TOP, 1, 2, 0.3), "mid")),
];

