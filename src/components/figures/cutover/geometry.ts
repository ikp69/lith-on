import { corners, cylinder, haloOf, insetPlan, iso, pathOf, planOutline, ring, slabOf, type Plan, type Point3 } from "@/components/iso/iso-kit";
import { dots, join, line, solid, type Part } from "../parts";
import {
  BATTERY,
  BATTERY_H,
  BOARD,
  BOARD_FACE,
  BOARD_Z0,
  BOARD_Z1,
  CABLES,
  CONTACTOR,
  CONTACTOR_H,
  FEED,
  KIOSK,
  KIOSK_H,
  KIOSK_LED,
  LOAD,
  LOAD_H,
  P,
  PCS,
  PCS_H,
  PCS_LEDS,
  PLINTH,
  PLINTH_H,
  POSTS,
  POST_H,
  ROUTES,
  SCREEN,
  SERVER_SLOTS,
  TRACE,
  flat,
  front,
  portOf,
  serverLed,
  type Cable,
} from "./view";

export type { Part } from "../parts";

const plan = (x: number, y: number, w: number, d: number, r = 0.4): Plan => ({ x, y, w, d, r });
const slab = (p: Plan, z0: number, z1: number, bevel = 0) => slabOf(p, z0, z1 - z0, P, 8, bevel);
const path = (points: Point3[], closed = false) => pathOf(flat(points), closed);
const at = (points: Point3[]) => points.map((point) => iso(point, P));

/** A rectangle on a face that looks toward +y (fronts). */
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
/** A rectangle on a face that looks toward +x (right sides). */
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
const right = (p: Plan) => p.x + p.w;
const louvres = (p: Plan, zs: number[]) => zs.map((z) => sideRect(right(p), p.y + 6, front(p) - 6, z - 0.4, z + 0.4));

const cable = (points: Point3[], part?: string): Part[] => [
  line(path(points), "lo", { className: "co-cable", part }),
  line(path(points), "faint", { className: "co-cable-core", part }),
];

/** A cable socket on a cabinet front. */
const socket = ([x, y, z]: Point3) => solid(slab(plan(x - 1.5, y, 3, 1.5, 0.3), z - 1.6, z + 1.6), "hi");

/* ── Ground: the plinth, soft shadows and the grid feed arriving from off the plinth ── */

export const GROUND: Part[] = [
  ...[KIOSK, PCS, BATTERY, LOAD].map((p) => ({ kind: "halo", d: haloOf(p, 0, 30, P) }) as Part),
  solid(slab(PLINTH, -PLINTH_H, 0, 0.6), "lo", { inner: planOutline(insetPlan(PLINTH, 3), 0, P) }),
  dots(at(corners(PLINTH, 1.6).map(([x, y]) => [x, y, 0] as Point3)), 0.9, "mid"),
];

/* ── The display board on two legs, with a screen and a faint graticule ─── */

const SCREEN_Y = BOARD_FACE;
const graticule = [
  ...[-1, 0, 1].map((k) => path([
    [SCREEN.x0 + 2, SCREEN_Y, TRACE.z + k * TRACE.amp],
    [SCREEN.x1 - 2, SCREEN_Y, TRACE.z + k * TRACE.amp],
  ])),
];

export const BOARD_PARTS: Part[] = [
  ...[BOARD.x + 6, right(BOARD) - 6].map((x) => solid(cylinder(x, BOARD.y + BOARD.d / 2, 1.1, 0, BOARD_Z0, P, 18), "mid")),
  ...[BOARD.x + 6, right(BOARD) - 6].map((x) => solid(slab(plan(x - 4, BOARD.y - 3, 8, 8.4, 0.6), 0, 1.2, 0.3), "mid")),
  solid(slab(BOARD, BOARD_Z0, BOARD_Z1, 0.4), "mid", {
    inner: join([frontRect(SCREEN_Y, SCREEN.x0, SCREEN.x1, SCREEN.z0, SCREEN.z1)]),
    innerTone: "lo",
  }),
  line(join(graticule), "faint", { free: true }),
  dots(at([[SCREEN.x1 - 2, SCREEN_Y, BOARD_Z0 + 1.8]]), 0.9, "hi", false, "led-board"),
];

/* ── Grid supply kiosk, fed from above ──────────────────────────────────── */

const KIOSK_FRONT = front(KIOSK);

export const KIOSK_PARTS: Part[] = [
  ...cable(FEED, "feed"),
  solid(slab(KIOSK, 0, KIOSK_H, 0.5), "mid", {
    inner: join([
      frontRect(KIOSK_FRONT, KIOSK.x + 2, right(KIOSK) - 2, 3, KIOSK_H - 3),
      frontRect(KIOSK_FRONT, KIOSK.x + 4, right(KIOSK) - 4, 18, 24),
      ...louvres(KIOSK, [8, 10, 12]),
      planOutline(insetPlan(KIOSK, 2), KIOSK_H, P),
    ]),
  }),
  solid(cylinder(-53, -1, 1.8, KIOSK_H, 1.4, P, 24), "mid", { inner: ring(-53, -1, 1, KIOSK_H + 1.4, P, 20) }),
  dots(at([KIOSK_LED]), 1.2, "hi", false, "led-grid"),
  socket(portOf("grid", 0)),
];

/* ── The PCS: inverter cabinet with a display, status LEDs and three sockets ── */

const PCS_FRONT = front(PCS);

export const PCS_PARTS: Part[] = [
  solid(slab(PCS, 0, PCS_H, 0.5), "mid", {
    inner: join([
      frontRect(PCS_FRONT, PCS.x + 2, right(PCS) - 2, 12, PCS_H - 3),
      frontRect(PCS_FRONT, PCS.x + 4, right(PCS) - 8, 40, 46),
      ...[24, 26.5, 29, 31.5].map((z) => frontRect(PCS_FRONT, PCS.x + 6, right(PCS) - 6, z - 0.4, z + 0.4)),
      ...louvres(PCS, [14, 16.5, 19, 21.5, 24, 26.5]),
      planOutline(insetPlan(PCS, 2.5), PCS_H, P),
    ]),
  }),
  line(join([0, 1].map((row) => path([
    [PCS.x + 6, PCS_FRONT, 44 - row * 2],
    [PCS.x + 15 - row * 4, PCS_FRONT, 44 - row * 2],
  ]))), "lo", { free: true }),
  solid(slab(plan(right(PCS) - 5, PCS_FRONT, 1.4, 1.5, 0.4), 30, 38), "hi"),
  ...PCS_LEDS.map((point, index) => dots(at([point]), 1.05, "hi", false, `led-pcs-${index}`)),
  ...[portOf("grid", 1), portOf("dc", 1), portOf("ac", 0)].map(socket),
];

/* ── The grid contactor on the PCS roof; its bridge bar lifts when the PCS islands ── */

const BODY_TOP = PCS_H + CONTACTOR_H;
const BAR = plan(POSTS[0][0] - 1.9, POSTS[0][1] - 1.6, POSTS[1][0] - POSTS[0][0] + 3.8, 3.2, 0.6);

export const CONTACTOR_PARTS: Part[] = [
  solid(slab(CONTACTOR, PCS_H, BODY_TOP, 0.5), "mid", {
    inner: join([frontRect(CONTACTOR.y + CONTACTOR.d, CONTACTOR.x + 2, CONTACTOR.x + 6, PCS_H + 1.4, PCS_H + 3.6)]),
  }),
  dots(at(corners(CONTACTOR, 1.3).map(([x, y]) => [x, y, BODY_TOP] as Point3)), 0.5, "mid"),
  ...POSTS.map(([x, y]) => solid(cylinder(x, y, 1.1, BODY_TOP, POST_H, P, 20), "mid")),
];

export const BAR_PARTS: Part[] = [solid(slab(BAR, BODY_TOP + POST_H, BODY_TOP + POST_H + 1.3, 0.3), "hi", { part: "bar" })];

/* ── Battery cabinet: five module bays behind a front with seams ────────── */

const BAT_FRONT = front(BATTERY);
const BAYS = [4, 13, 22, 31, 40];

export const BATTERY_PARTS: Part[] = [
  solid(slab(BATTERY, 0, BATTERY_H, 0.5), "mid", {
    inner: join([
      ...BAYS.map((z) => frontRect(BAT_FRONT, BATTERY.x + 2, right(BATTERY) - 2, z, z + 8)),
      ...louvres(BATTERY, [10, 12.5, 15, 33, 35.5, 38]),
      planOutline(insetPlan(BATTERY, 2.5), BATTERY_H, P),
    ]),
    part: "battery",
  }),
  dots(at(BAYS.map((z) => [BATTERY.x + 5, BAT_FRONT, z + 5.5] as Point3)), 0.9, "hi", false, "led-battery"),
  socket(portOf("dc", 0)),
];

/* ── The load: a server rack with six units, each with a status LED ─────── */

const LOAD_FRONT = front(LOAD);

export const LOAD_PARTS: Part[] = [
  solid(slab(LOAD, 0, LOAD_H, 0.5), "mid", {
    inner: join([
      frontRect(LOAD_FRONT, LOAD.x + 1.8, right(LOAD) - 1.8, 4, LOAD_H - 3),
      ...louvres(LOAD, [12, 14.5, 17, 19.5, 22, 24.5, 27, 29.5, 32, 34.5, 37, 39.5]),
      planOutline(insetPlan(LOAD, 2), LOAD_H, P),
    ]),
  }),
  ...SERVER_SLOTS.map((z) =>
    solid(slab(plan(LOAD.x + 3, LOAD_FRONT, LOAD.w - 6, 1, 0.2), z, z + 5), "hi", {
      inner: join([0, 1, 2].map((k) => path([
        [LOAD.x + 5, LOAD_FRONT + 1, z + 1.5 + k * 1.2],
        [LOAD.x + 10, LOAD_FRONT + 1, z + 1.5 + k * 1.2],
      ]))),
      innerTone: "lo",
    }),
  ),
  ...SERVER_SLOTS.map((z, index) => dots(at([serverLed(z)]), 0.95, "hi", false, `led-server-${index}`)),
  socket(portOf("ac", 1)),
];

/* ── Floor cables: grid to PCS, battery to PCS, PCS to load ─────────────── */

export const CABLE_PARTS: Part[] = CABLES.flatMap((name: Cable) => cable(ROUTES[name], `cable-${name}`));
