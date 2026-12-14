import { iso, pathOf, slabOf, type Plan, type Point3 } from "@/components/iso/iso-kit";
import { dots, join, line, solid, type Part } from "../parts";
import { COVER, FLOOR, MODULE, MODULE_H, MODULE_ZS, P, SHELL, SKIN, WALL, WALL_TOP } from "./view";

const plan = (x: number, y: number, w: number, d: number, r = 0.3): Plan => ({ x, y, w, d, r });
const slab = (p: Plan, z0: number, z1: number, bevel = 0) => slabOf(p, z0, z1 - z0, P, 8, bevel);
const at = (points: Point3[]) => points.map((point) => iso(point, P));
const frontRect = (y: number, x0: number, x1: number, z0: number, z1: number) =>
  pathOf(
    at([
      [x0, y, z0],
      [x1, y, z0],
      [x1, y, z1],
      [x0, y, z1],
    ]),
    true,
  );

const W = SHELL.x1 - SHELL.x0;
const D = SHELL.y1 - SHELL.y0;
const WALL_FACE = WALL.y + WALL.d;

/* ── Wall, floor, bracket and the cables that feed the unit ─────────────── */

const FEEDS: Point3[][] = [-23, -16].map((x) => [
  [x, 2, SHELL.z0],
  [x, 2, 0.6],
  [x, WALL_FACE, 0.6],
]);

export const GROUND: Part[] = [
  solid(slab(FLOOR, -3, 0, 0.5), "lo"),
  solid(slab(WALL, 0, WALL_TOP), "lo"),
  ...[100, 26].map((z) => solid(slab(plan(-22, WALL_FACE, 44, SHELL.y0 - WALL_FACE, 0.3), z, z + 5), "mid")),
  dots(at([-18, 18].flatMap((x) => [102.5, 28.5].map((z) => [x, WALL_FACE + 0.1, z] as Point3))), 0.6, "mid"),
  ...FEEDS.map((points) => line(pathOf(at(points)), "mid", { className: "hb-cable" })),
  dots(at(FEEDS.flatMap((points) => [points[0], points.at(-1) ?? points[0]])), 1.1, "hi"),
];

/* ── The enclosure shell and what is fixed inside it ────────────────────── */

const BMS = plan(-27, SHELL.y0 + SKIN, 15, 1.2, 0.2);
const BREAKER = plan(-26, SHELL.y0 + SKIN, 13, 8, 0.6);
const TERMINALS = plan(-27, SHELL.y0 + SKIN, 15, 6, 0.5);
const BMS_FRONT = BMS.y + BMS.d;

export const SHELL_PARTS: Part[] = [
  solid(slab(plan(SHELL.x0, SHELL.y0, W, SKIN, 0.2), SHELL.z0, SHELL.z1), "lo"),
  solid(slab(plan(SHELL.x0, SHELL.y0, SKIN, D, 0.2), SHELL.z0, SHELL.z1), "mid"),
  solid(slab(plan(SHELL.x0, SHELL.y0, W, D, 0.3), SHELL.z0, SHELL.z0 + SKIN), "mid"),
  // Battery management board: a PCB on the back plate with chips and a status light.
  solid(slab(BMS, 70, 88), "hi", {
    inner: join([frontRect(BMS_FRONT, -25, -20, 74, 79), frontRect(BMS_FRONT, -18, -14, 74, 77), frontRect(BMS_FRONT, -25, -14, 81, 85)]),
    innerTone: "lo",
    part: "bms",
  }),
  dots(at([[-14, BMS_FRONT, 72]]), 1, "hi", false, "led"),
  // DC breaker with its toggle.
  solid(slab(BREAKER, 48, 62, 0.4), "mid", { inner: frontRect(BREAKER.y + BREAKER.d, -24, -15, 50, 52.5) }),
  solid(slab(plan(-21.5, BREAKER.y + BREAKER.d, 4, 2, 0.4), 55, 58.5, 0.3), "hi"),
  // Terminal block where the house cables land.
  solid(slab(TERMINALS, SHELL.z0 + SKIN, 32, 0.4), "mid"),
  dots(
    at([
      [-23, TERMINALS.y + TERMINALS.d / 2, 32],
      [-16, TERMINALS.y + TERMINALS.d / 2, 32],
      [-16, BREAKER.y + 4, 48],
    ]),
    1.1,
    "hi",
  ),
  line(
    pathOf(
      at([
        [-16, BREAKER.y + 4, 48],
        [-16, TERMINALS.y + TERMINALS.d / 2, 32],
      ]),
    ),
    "mid",
    { className: "hb-cable" },
  ),
];

/** The right side and the top: drawn after the modules while they sit inside. */
export const SHELL_FRONT: Part[] = [
  solid(slab(plan(SHELL.x1 - SKIN, SHELL.y0, SKIN, D, 0.2), SHELL.z0, SHELL.z1), "mid"),
  solid(slab(plan(SHELL.x0, SHELL.y0, W, D, 0.3), SHELL.z1 - SKIN, SHELL.z1), "mid"),
];

/* ── Cell modules: they slide out together ──────────────────────────────── */

const MODULE_FRONT = MODULE.y + MODULE.d;

function moduleParts(z0: number): Part[] {
  const z1 = z0 + MODULE_H;
  const cells = Array.from({ length: 7 }, (_, index) => {
    const x = MODULE.x + 4.5 + index * 4.3;
    return frontRect(MODULE_FRONT, x, x + 3.4, z0 + 3, z1 - 3);
  });
  return [
    solid(slab(MODULE, z0, z1, 0.4), "mid", { inner: join(cells), part: "module" }),
    ...[MODULE.x + 1, MODULE.x + MODULE.w - 2.6].map((x) => solid(slab(plan(x, MODULE_FRONT, 1.6, 1.4, 0.4), z0 + 4, z1 - 4), "mid")),
    dots(
      at([
        [MODULE.x + 3, MODULE_FRONT, z0 + 1.2],
        [MODULE.x + MODULE.w - 3, MODULE_FRONT, z0 + 1.2],
        [MODULE.x + 3, MODULE_FRONT, z1 - 1.2],
        [MODULE.x + MODULE.w - 3, MODULE_FRONT, z1 - 1.2],
      ]),
      0.5,
      "mid",
    ),
  ];
}

export const MODULE_PARTS: Part[] = MODULE_ZS.flatMap(moduleParts);

/* ── Front cover with status lights and vents ───────────────────────────── */

const COVER_FRONT = COVER.y + COVER.d;
const coverZ0 = SHELL.z0 - 0.5;
const coverZ1 = SHELL.z1 + 0.5;

export const COVER_PARTS: Part[] = [
  solid(slab(COVER, coverZ0, coverZ1, 1), "mid", {
    inner: join([
      frontRect(COVER_FRONT, COVER.x + 6, COVER.x + COVER.w - 6, 40, 100),
      ...[25, 28, 31].map((z) => frontRect(COVER_FRONT, COVER.x + 14, COVER.x + COVER.w - 14, z - 0.5, z + 0.5)),
    ]),
    part: "cover",
  }),
  dots(at([-6, -2, 2, 6].map((x) => [x, COVER_FRONT, 94] as Point3)), 1, "hi", false, "led"),
  dots(at([COVER.x + 2.5, COVER.x + COVER.w - 2.5].flatMap((x) => [coverZ0 + 3, coverZ1 - 3].map((z) => [x, COVER_FRONT, z] as Point3))), 0.55, "mid"),
];
