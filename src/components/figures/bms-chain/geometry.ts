import { corners, cylinder, haloOf, insetPlan, iso, pathOf, planOutline, ring, segment, slabOf, type Plan, type Point3 } from "@/components/iso/iso-kit";
import { dots, join, line, solid, type Part } from "../parts";
import { EMS_OUT } from "./model";
import {
  BAR_LIFT,
  BASE_H,
  BAU,
  BAU_FRONT,
  BAU_GLAND,
  BAU_H,
  BCU_H,
  BCU_LED,
  BCU_PORT,
  BCU_Z,
  BOARD,
  CAP_TOP,
  CAP_Z,
  CONTACTOR,
  CONTACTOR_H,
  DUCT,
  ANTENNA,
  ANTENNA_H,
  EMS_BOX,
  EMS_H,
  EMS_LED,
  FRONT_Y,
  MODULE_H,
  MW,
  MX,
  OUTPUT_COUNT,
  P,
  PLINTH,
  PLINTH_H,
  PORT_Z,
  POSTS,
  POST_H,
  RACK_D,
  RACK_GLAND,
  RACK_W,
  RACK_X,
  RACK_Y,
  ROUTES,
  SIDE,
  TERMINAL_Y,
  boardLed,
  boardPort,
  flat,
  moduleZ,
  outputLed,
  portX,
} from "./view";

export type { Part } from "../parts";
export { BAR_LIFT };

const plan = (x: number, y: number, w: number, d: number, r = 0.4): Plan => ({ x, y, w, d, r });
const slab = (p: Plan, z0: number, z1: number, bevel = 0) => slabOf(p, z0, z1 - z0, P, 8, bevel);
const path = (points: Point3[], closed = false) => pathOf(flat(points), closed);

/** A rectangle drawn on a face that looks toward +y (fronts). */
const frontRect = (y: number, x0: number, x1: number, z0: number, z1: number) =>
  path(
    [
      [x0, y, z0],
      [x1, y, z0],
      [x1, y, z1],
      [x0, y, z1],
    ],
    true,
  );
/** A rectangle drawn on a face that looks toward +x (right sides). */
const sideRect = (x: number, y0: number, y1: number, z0: number, z1: number) =>
  path(
    [
      [x, y0, z0],
      [x, y1, z0],
      [x, y1, z1],
      [x, y0, z1],
    ],
    true,
  );
const across = (y: number, x0: number, x1: number, z: number) => segment([x0, y, z], [x1, y, z], P);
const along = (x: number, y0: number, y1: number, z: number) => segment([x, y0, z], [x, y1, z], P);
const at = (points: Point3[]) => points.map((point) => iso(point, P));

/* ── Ground: a steel plinth with a groove and corner screws ──────────────── */

const RACK_PLAN = plan(RACK_X, RACK_Y, RACK_W, RACK_D, 0.6);

export const GROUND: Part[] = [
  { kind: "halo", d: haloOf(RACK_PLAN, 0, 40, P) },
  { kind: "halo", d: haloOf(BAU, 0, 30, P) },
  solid(slab(PLINTH, -PLINTH_H, 0, 0.6), "lo", { inner: planOutline(insetPlan(PLINTH, 3), 0, P) }),
  dots(at(corners(PLINTH, 1.6).map(([x, y]) => [x, y, 0] as Point3)), 0.9, "mid"),
];

/* ── The rack: frame, four modules with their BMU boards, the BCU and the cap ── */

const MODULE_PLAN = plan(MX, RACK_Y + 2, MW, RACK_D - 2, 0.3);
const BOARD_Y = FRONT_Y;

function moduleParts(index: number): Part[] {
  const z0 = moduleZ(index);
  const z1 = z0 + MODULE_H;
  const bx = MX + BOARD.dx;
  const vents = [4, 6, 8, 10, 12].map((dz) => frontRect(FRONT_Y, MX + 7, MX + 18, z0 + dz - 0.4, z0 + dz + 0.4));
  return [
    solid(slab(MODULE_PLAN, z0, z1, 0.4), "mid", { inner: join(vents) }),
    dots(
      at([
        [MX + 1.2, FRONT_Y, z0 + 1.4],
        [MX + 1.2, FRONT_Y, z1 - 1.4],
        [MX + MW - 1.2, FRONT_Y, z0 + 1.4],
        [MX + MW - 1.2, FRONT_Y, z1 - 1.4],
      ]),
      0.55,
      "mid",
    ),
    solid(slab(plan(MX + 2.6, FRONT_Y, 2, 2, 0.5), z0 + 3, z1 - 3), "mid"),
    // The BMU board: a small PCB on the module front with two chips and a status LED.
    solid(slab(plan(bx, BOARD_Y, BOARD.w, 1.2, 0.2), z0 + BOARD.z0, z0 + BOARD.z1), "hi", {
      inner: join([frontRect(BOARD_Y + 1.2, bx + 4, bx + 7.5, z0 + 4.5, z0 + 8), frontRect(BOARD_Y + 1.2, bx + 8.4, bx + 10.2, z0 + 4.5, z0 + 6.5)]),
      innerTone: "lo",
      part: `bmu-${index}`,
    }),
    dots(at([boardLed(index)]), 1.15, "hi", false, `led-bmu-${index}`),
  ];
}

const sideSeams = [1, 2, 3, 4].map((index) => along(RACK_X + RACK_W, RACK_Y, FRONT_Y, moduleZ(index) - 0.75));

export const RACK: Part[] = [
  solid(slab(RACK_PLAN, 0, BASE_H, 0.4), "lo"),
  solid(slab(plan(RACK_X, RACK_Y, RACK_W, 2, 0.3), BASE_H, CAP_Z), "lo"),
  solid(slab(plan(RACK_X, RACK_Y, SIDE, RACK_D, 0.3), BASE_H, CAP_Z), "lo"),
  ...[0, 1, 2, 3].flatMap(moduleParts),
  // The right side panel, with seams at each module and a rating plate.
  solid(slab(plan(RACK_X + RACK_W - SIDE, RACK_Y, SIDE, RACK_D, 0.3), BASE_H, CAP_Z), "mid", {
    inner: join([
      ...sideSeams,
      sideRect(RACK_X + RACK_W, RACK_Y + 8, RACK_Y + 22, moduleZ(2) + 4, moduleZ(2) + 11),
    ]),
  }),
  line(
    join([0, 1, 2].map((row) => along(RACK_X + RACK_W, RACK_Y + 10, RACK_Y + 20 - row * 3, moduleZ(2) + 9 - row * 2))),
    "lo",
    { free: true },
  ),
  dots(
    at(
      [RACK_Y + 3, FRONT_Y - 3].flatMap((y) =>
        [BASE_H + 3, CAP_Z - 3].map((z) => [RACK_X + RACK_W, y, z] as Point3),
      ),
    ),
    0.6,
    "mid",
  ),
  // The BCU: the rack's controller, with a display window, a status LED and the harness socket.
  solid(slab(MODULE_PLAN, BCU_Z, BCU_Z + BCU_H, 0.4), "mid", {
    inner: join([frontRect(FRONT_Y, MX + 3, MX + 13, BCU_Z + 2, BCU_Z + 7)]),
    part: "bcu",
  }),
  line(join([0, 1].map((row) => across(FRONT_Y, MX + 4.5, MX + 11 - row * 3, BCU_Z + 5 - row * 1.6))), "lo", { free: true }),
  dots(at([BCU_LED]), 1.15, "hi", false, "led-bcu"),
  solid(slab(RACK_PLAN, CAP_Z, CAP_TOP, 0.3), "lo"),
];

/* ── Rack harness: a drop wire from every BMU into the duct, and into the BCU ── */

const cable = (points: Point3[], tone: "mid" | "lo" = "mid"): Part[] => [
  line(path(points), tone, { className: "bc-cable" }),
  line(path(points), "faint", { className: "bc-cable-core" }),
];

const CLIPS = [0, 1, 2, 3, 4].map((index) => moduleZ(index) + 1.5);

export const HARNESS: Part[] = [
  ...[0, 1, 2, 3].flatMap((index) => cable(ROUTES.drop(index), "lo")),
  dots(at([0, 1, 2, 3].map(boardPort)), 0.8, "hi"),
  ...cable(ROUTES.intoBcu, "lo"),
  solid(slab(plan(BCU_PORT[0] - 1.6, FRONT_Y, 3.2, 1.4, 0.3), BCU_PORT[2] - 1.6, BCU_PORT[2] + 1.6), "hi"),
  solid(slab(DUCT, BASE_H, CAP_Z), "mid", {
    inner: join(CLIPS.map((z) => across(DUCT.y + DUCT.d, DUCT.x, DUCT.x + DUCT.w, z))),
  }),
];

/* ── The rack contactor on the cap; its bridge bar lifts to open the rack ── */

const BODY_TOP = CAP_TOP + CONTACTOR_H;
const BAR = plan(POSTS[0][0] - 1.9, POSTS[0][1] - 1.6, POSTS[1][0] - POSTS[0][0] + 3.8, 3.2, 0.6);

export const CONTACTOR_PARTS: Part[] = [
  solid(slab(CONTACTOR, CAP_TOP, BODY_TOP, 0.5), "mid", {
    inner: join([frontRect(CONTACTOR.y + CONTACTOR.d, CONTACTOR.x + 2, CONTACTOR.x + 7, CAP_TOP + 1.6, CAP_TOP + 4.4)]),
  }),
  dots(at(corners(CONTACTOR, 1.4).map(([x, y]) => [x, y, BODY_TOP] as Point3)), 0.5, "mid"),
  ...POSTS.map(([x, y]) => solid(cylinder(x, y, 1.2, BODY_TOP, POST_H, P, 20), "mid")),
  solid(cylinder(RACK_GLAND[0], RACK_GLAND[1], 1.9, CAP_TOP, 1.6, P, 24), "mid", { inner: ring(RACK_GLAND[0], RACK_GLAND[1], 1, CAP_TOP + 1.6, P, 20) }),
];

export const BAR_PARTS: Part[] = [solid(slab(BAR, BODY_TOP + POST_H, BODY_TOP + POST_H + 1.4, 0.3), "hi", { part: "bar" })];

/* ── The BAU: the container controller cabinet, the only layer that talks outward ── */

const DOOR = { x0: BAU.x + 2, x1: BAU.x + BAU.w - 2, z0: 22, z1: BAU_H - 3 };
const BAU_RIGHT = BAU.x + BAU.w;

export const BAU_PARTS: Part[] = [
  solid(slab(BAU, 0, BAU_H, 0.6), "mid", {
    inner: join([
      frontRect(BAU_FRONT, DOOR.x0, DOOR.x1, DOOR.z0, DOOR.z1),
      frontRect(BAU_FRONT, BAU.x + 4, BAU_RIGHT - 4, 52, 62),
      ...[26, 28.5, 31, 33.5].map((z) => frontRect(BAU_FRONT, BAU.x + 6, BAU_RIGHT - 6, z - 0.4, z + 0.4)),
      frontRect(BAU_FRONT, BAU.x + 3, BAU_RIGHT - 3, 4, 19),
      ...[50, 52.5, 55, 57.5, 60].map((z) => sideRect(BAU_RIGHT, BAU.y + 8, BAU.y + BAU.d - 8, z - 0.4, z + 0.4)),
      planOutline(insetPlan(BAU, 2.5), BAU_H, P),
    ]),
  }),
  line(join([0, 1, 2].map((row) => across(BAU_FRONT, BAU.x + 6, BAU.x + 20 - row * 4, 59 - row * 2.4))), "lo", { free: true }),
  solid(slab(plan(BAU_RIGHT - 5, BAU_FRONT, 1.4, 1.5, 0.4), 36, 44), "hi"),
  dots(
    at([
      [DOOR.x0 + 0.8, BAU_FRONT, DOOR.z0 + 6],
      [DOOR.x0 + 0.8, BAU_FRONT, DOOR.z1 - 6],
      ...[BAU.x + 4, BAU_RIGHT - 4].flatMap((x) => [5.2, 17.8].map((z) => [x, BAU_FRONT, z] as Point3)),
    ]),
    0.6,
    "mid",
  ),
  ...[0, 1, 2, 3].map((index) => dots(at([[BAU.x + 6 + index * 4, BAU_FRONT, 47]]), 1.05, "hi", false, `led-bau-${index}`)),
  solid(cylinder(BAU_GLAND[0], BAU_GLAND[1], 1.9, BAU_H, 1.6, P, 24), "mid", { inner: ring(BAU_GLAND[0], BAU_GLAND[1], 1, BAU_H + 1.6, P, 20) }),
  // Output sockets on the gland plate, one per system the BAU talks to, each with an LED.
  ...Array.from({ length: OUTPUT_COUNT }, (_, index) => solid(slab(plan(portX(index) - 1.5, BAU_FRONT, 3, 1.5, 0.3), PORT_Z - 1.6, PORT_Z + 1.6), "hi")),
  ...Array.from({ length: OUTPUT_COUNT }, (_, index) => dots(at([outputLed(index)]), 1.05, "hi", false, `led-out-${index}`)),
];

/* ── Output cables along the plinth to a terminal strip ─────────────────── */

const RAIL = plan(portX(0) - 4, TERMINAL_Y + 1, portX(OUTPUT_COUNT - 1) - portX(0) + 8, 3, 0.3);

export const OUTPUT_PARTS: Part[] = [
  ...Array.from({ length: OUTPUT_COUNT }, (_, index) => cable(ROUTES.output(index), "lo")).flat(),
  solid(slab(RAIL, 0, 1), "lo"),
  ...Array.from({ length: OUTPUT_COUNT }, (_, index) => {
    const x = portX(index);
    return solid(slab(plan(x - 2.2, TERMINAL_Y, 4.4, 5, 0.5), 1, 4.6, 0.3), "mid", { inner: ring(x, TERMINAL_Y + 2.5, 1, 4.6, P, 16), part: `out-${index}` });
  }),
  dots(at(Array.from({ length: OUTPUT_COUNT }, (_, index) => [portX(index), TERMINAL_Y + 2.5, 4.6] as Point3)), 0.55, "hi"),
];

/* ── The one cable from the BCU up and over to the BAU ──────────────────── */

export const LINK_PARTS: Part[] = cable(ROUTES.link, "mid");

/* ── The EMS controller, fed from the EMS terminal, with a cellular antenna up to cloud SCADA ── */

const EMS_FRONT = EMS_BOX.y + EMS_BOX.d;
const EMS_RIGHT = EMS_BOX.x + EMS_BOX.w;

export const EMS_PARTS: Part[] = [
  { kind: "halo", d: haloOf(EMS_BOX, 0, 18, P) },
  ...cable(ROUTES.ems(EMS_OUT), "lo"),
  solid(slab(EMS_BOX, 0, EMS_H, 0.5), "mid", {
    inner: join([
      frontRect(EMS_FRONT, EMS_BOX.x + 2, EMS_RIGHT - 2, 3, EMS_H - 3),
      frontRect(EMS_FRONT, EMS_BOX.x + 3.5, EMS_RIGHT - 3.5, 10, 14),
      ...[5, 6.8].map((z) => frontRect(EMS_FRONT, EMS_BOX.x + 7, EMS_RIGHT - 4, z - 0.35, z + 0.35)),
      ...[6, 8.5, 11, 13.5].map((z) => sideRect(EMS_RIGHT, EMS_BOX.y + 4, EMS_FRONT - 4, z - 0.4, z + 0.4)),
      planOutline(insetPlan(EMS_BOX, 2), EMS_H, P),
    ]),
  }),
  dots(at([EMS_LED]), 1.05, "hi", false, "led-ems"),
  solid(cylinder(ANTENNA[0], ANTENNA[1], 1.6, EMS_H, 1.4, P, 20), "mid"),
  solid(cylinder(ANTENNA[0], ANTENNA[1], 0.55, EMS_H + 1.4, ANTENNA_H - 1.4, P, 12), "mid"),
  dots(at([[ANTENNA[0], ANTENNA[1], EMS_H + ANTENNA_H]]), 0.9, "hi"),
];
