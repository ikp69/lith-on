import { corners, cylinder, haloOf, insetPlan, iso, pathOf, planOutline, segment, slabOf, type Flat, type Plan, type Point3 } from "@/components/iso/iso-kit";
import { dots, join, line, solid, type Part } from "../parts";
import { BASE_H, CAB, COAT, COAT_TOP, EMITTERS, LANDINGS, P, PAD, PAD_H, ROOF_TOP, SUN, TOP, WALL, WAVE_TOP, rayIn, rayOut } from "./view";

const plan = (x: number, y: number, w: number, d: number, r = 0.3): Plan => ({ x, y, w, d, r });
const slab = (p: Plan, z0: number, z1: number, bevel = 0) => slabOf(p, z0, z1 - z0, P, 8, bevel);
const path = (points: Point3[], closed = false) => pathOf(points.map((point) => iso(point, P)), closed);
const at = (points: Point3[]) => points.map((point) => iso(point, P));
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

const W = CAB.x1 - CAB.x0;
const D = CAB.y1 - CAB.y0;
const CAB_PLAN = plan(CAB.x0, CAB.y0, W, D, 0.4);
const ROOF = plan(CAB.x0 - 1, CAB.y0 - 1, W + 2, D + 2, 0.5);
const OUTER_X = CAB.x1 + COAT;

/* ── Pad and base ───────────────────────────────────────────────────────── */

export const GROUND: Part[] = [
  { kind: "halo", d: haloOf(CAB_PLAN, 0, 50, P) },
  solid(slab(PAD, -PAD_H, 0, 0.6), "lo", { inner: planOutline(insetPlan(PAD, 3), 0, P) }),
  dots(at(corners(PAD, 1.6).map(([x, y]) => [x, y, 0] as Point3)), 0.9, "mid"),
  solid(slab(CAB_PLAN, 0, BASE_H, 0.3), "mid", {
    inner: join([frontRect(CAB.y1, CAB.x0 + 6, CAB.x0 + 18, 0.6, BASE_H - 0.6), frontRect(CAB.y1, CAB.x1 - 18, CAB.x1 - 6, 0.6, BASE_H - 0.6)]),
  }),
];

/* ── Shell: back and left walls behind the interior (the front is cut away) ── */

export const SHELL_BACK: Part[] = [
  solid(slab(plan(CAB.x0 - COAT, CAB.y0, COAT, D, 0.2), BASE_H, TOP), "faint", { part: "coating" }),
  solid(slab(plan(CAB.x0, CAB.y0, W, WALL, 0.2), BASE_H, TOP), "mid", { part: "hot" }),
  solid(slab(plan(CAB.x0, CAB.y0, WALL, D, 0.2), BASE_H, TOP), "mid", { part: "hot" }),
  // Cooling unit on the left inner wall, its grille facing into the cabinet.
  solid(slab(plan(CAB.x0 + WALL, -10, 4.5, 20, 0.4), 44, 62, 0.3), "mid", {
    inner: join([47, 49.5, 52, 54.5, 57, 59.5].map((z) => sideRect(CAB.x0 + WALL + 4.5, -7, 7, z - 0.4, z + 0.4))),
  }),
];

/* ── Interior: a rack of battery modules and the controller on top ──────── */

const SHELVES = [6, 22, 38, 54];
const POSTS: [number, number][] = [
  [-21.5, -16.5],
  [20, -16.5],
  [-21.5, 10.5],
  [20, 10.5],
];
const post = ([x, y]: [number, number]) => solid(slab(plan(x, y, 1.5, 1.5, 0.2), BASE_H, SHELVES[3] + 1), "lo");

function moduleParts(x: number, z0: number): Part[] {
  const p = plan(x, -15, 18.5, 25.5, 0.3);
  const front = p.y + p.d;
  const z1 = z0 + 12;
  return [
    solid(slab(p, z0, z1, 0.4), "mid", {
      inner: join([3.5, 5.5, 7.5].map((dz) => frontRect(front, x + 5, x + 12, z0 + dz - 0.35, z0 + dz + 0.35))),
      part: "hot",
    }),
    solid(slab(plan(x + 1.6, front, 1.6, 1.4, 0.4), z0 + 2.5, z1 - 2.5), "mid"),
    dots(
      at([
        [x + 0.9, front, z0 + 1],
        [x + 0.9, front, z1 - 1],
        [x + 17.6, front, z0 + 1],
        [x + 17.6, front, z1 - 1],
      ]),
      0.5,
      "mid",
    ),
    line(join([0, 1].map((row) => segment([x + 13.5, front, z0 + 8 - row * 2], [x + 16.5 - row, front, z0 + 8 - row * 2], P))), "lo", { free: true }),
  ];
}

export const INTERIOR: Part[] = [
  post(POSTS[0]),
  post(POSTS[1]),
  ...SHELVES.flatMap((z, index) => [
    solid(slab(plan(-21.5, -16.5, 43, 28.5, 0.3), z - 1, z), "lo"),
    ...(index < 3 ? [...moduleParts(-20.5, z), ...moduleParts(0.5, z)] : []),
  ]),
  solid(slab(plan(-12, -12, 24, 18, 0.4), SHELVES[3], SHELVES[3] + 7, 0.3), "hi", {
    inner: frontRect(6, -9, 1, SHELVES[3] + 2, SHELVES[3] + 5.5),
  }),
  dots(at([[5, 6, SHELVES[3] + 4.5]]), 1, "hi"),
  post(POSTS[2]),
  post(POSTS[3]),
];

/* ── Shell front: the right wall and roof, each with its coating layer ──── */

const louvres = [42, 45, 48, 51, 54].map((z) => sideRect(OUTER_X, -15, -3, z - 0.5, z + 0.5));

export const SHELL_FRONT: Part[] = [
  solid(slab(plan(CAB.x1 - WALL, CAB.y0, WALL, D, 0.2), BASE_H, TOP), "mid", { part: "hot" }),
  solid(slab(plan(CAB.x1, CAB.y0, COAT, D, 0.2), BASE_H, TOP), "faint", { part: "coating" }),
  line(join([...louvres, sideRect(OUTER_X, 4, 16, 48, 57), segment([OUTER_X, 0, BASE_H], [OUTER_X, 0, TOP], P)]), "lo"),
  line(join([0, 1, 2].map((row) => segment([OUTER_X, 6, 55 - row * 2.4], [OUTER_X, 14 - row * 2.5, 55 - row * 2.4], P))), "lo", { free: true }),
  dots(
    at([CAB.y0 + 2, CAB.y1 - 2].flatMap((y) => [BASE_H + 3, TOP - 3].map((z) => [OUTER_X, y, z] as Point3))),
    0.6,
    "mid",
  ),
  solid(slab(ROOF, TOP, ROOF_TOP, 0.3), "mid", { part: "hot" }),
  solid(slab(ROOF, ROOF_TOP, COAT_TOP, 0.2), "faint", { part: "coating" }),
  ...corners(ROOF, 3).map(([x, y]) => solid(cylinder(x, y, 1, COAT_TOP, 1.4, P, 16), "mid")),
];

/* ── Light and heat ─────────────────────────────────────────────────────── */

function sunRing(): string {
  const [cx, cy] = iso(SUN, P);
  const ring: Flat[] = Array.from({ length: 28 }, (_, step) => {
    const angle = (step / 28) * Math.PI * 2;
    return [cx + 9 * Math.cos(angle), cy + 9 * Math.sin(angle)];
  });
  const ticks = Array.from({ length: 8 }, (_, step) => {
    const angle = (step / 8) * Math.PI * 2;
    return pathOf([
      [cx + 13 * Math.cos(angle), cy + 13 * Math.sin(angle)],
      [cx + 17 * Math.cos(angle), cy + 17 * Math.sin(angle)],
    ]);
  });
  return join([pathOf(ring, true), ...ticks]);
}

function wave([x, y]: [number, number]): string {
  const points: Point3[] = [];
  for (let z = COAT_TOP; z <= WAVE_TOP; z += 0.5) points.push([x + 1.5 * Math.sin((z - COAT_TOP) * 0.7), y, z]);
  return path(points);
}

export const LIGHT: Part[] = [
  line(sunRing(), "red", { free: true, className: "ib-sun" }),
  ...LANDINGS.map((land) => line(path(rayIn(land)), "red", { free: "start", flow: true, className: "ib-ray", part: "ray-in" })),
  ...LANDINGS.map((land) => line(path(rayOut(land)), "red", { free: "end", flow: true, className: "ib-ray", part: "ray-out" })),
  dots(at(LANDINGS.map(([x, y]) => [x, y, COAT_TOP] as Point3)), 1.6, "hi", false, "absorb"),
  ...EMITTERS.map((emitter) => line(wave(emitter), "blue", { free: "end", flow: true, className: "ib-wave", part: "fir" })),
  dots(at(EMITTERS.map(([x, y]) => [x, y, COAT_TOP] as Point3)), 1.2, "hi", false, "fir"),
];
