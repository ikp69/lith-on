import { corners, cylinder, haloOf, insetPlan, iso, pathOf, planOutline, segment, sideRing, slabOf, type Plan, type Point3 } from "@/components/iso/iso-kit";
import { dots, join, line, solid, type Part } from "../parts";
import { AIR_LOOP, BOX, FAN, FLOOR, FRONT_FROM, HVAC, HVAC_Z, INLET, P, PAD, PAD_H, PANELS, PURGE, RACK, RACK_XS, ROOF_TOP, TOP, WALL, vents } from "./view";

const plan = (x: number, y: number, w: number, d: number, r = 0.3): Plan => ({ x, y, w, d, r });
const slab = (p: Plan, z0: number, z1: number, bevel = 0) => slabOf(p, z0, z1 - z0, P, 8, bevel);
const at = (points: Point3[]) => points.map((point) => iso(point, P));
const path = (points: Point3[], closed = false) => pathOf(at(points), closed);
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

const W = BOX.x1 - BOX.x0;
const D = BOX.y1 - BOX.y0;
const BOX_PLAN = plan(BOX.x0, BOX.y0, W, D, 0.5);

export const GROUND: Part[] = [
  { kind: "halo", d: haloOf(BOX_PLAN, 0, 50, P) },
  solid(slab(PAD, -PAD_H, 0, 0.6), "lo", { inner: planOutline(insetPlan(PAD, 4), 0, P) }),
  dots(at(corners(PAD, 2).map(([x, y]) => [x, y, 0] as Point3)), 0.9, "mid"),
];

const DETECTORS = [2, 18];

export const SHELL_BACK: Part[] = [
  solid(slab(BOX_PLAN, 0, FLOOR, 0.4), "mid"),
  solid(slab(plan(BOX.x0, BOX.y0, W, WALL, 0.2), FLOOR, TOP), "lo"),
  solid(slab(plan(BOX.x0, BOX.y0, WALL, D, 0.2), FLOOR, TOP), "lo"),
  // Fire and gas detectors on the far end wall, facing into the bay.
  ...DETECTORS.map((y) => solid(slab(plan(BOX.x0 + WALL, y - 2.5, 1.2, 5, 0.4), 50, 54), "hi")),
  dots(at(DETECTORS.map((y) => [BOX.x0 + WALL + 1.2, y, 52] as Point3)), 1.2, "hi", false, "led-det"),
];

const rackFront = RACK.y + RACK.d;

function rackParts(x: number): Part[] {
  const top = FLOOR + RACK.h;
  return [
    solid(slab(plan(x, RACK.y, RACK.w, RACK.d, 0), FLOOR, top), "mid", {
      inner: join([0, 1, 2, 3, 4].map((k) => frontRect(rackFront, x + 1.5, x + RACK.w - 1.5, FLOOR + 3 + k * 9.4, FLOOR + 11.4 + k * 9.4))),
    }),
    solid(slab(plan(x + 2, rackFront, 1.4, 1.4, 0.4), FLOOR + 20, FLOOR + 32), "mid"),
    dots(
      at([
        [x + 1, rackFront, FLOOR + 1.5],
        [x + RACK.w - 1, rackFront, FLOOR + 1.5],
        [x + 1, rackFront, top - 1.5],
        [x + RACK.w - 1, rackFront, top - 1.5],
      ]),
      0.5,
      "mid",
    ),
  ];
}

const gas: Point3[] = [
  [-38, -2, 42],
  [-34, 0, 45],
  [-40, 1, 47],
  [-36, -3, 49],
  [-31, 1, 43],
  [-42, -1, 44],
  [-33, -1, 50],
  [-37, 2, 52],
  [-29, -2, 47],
];

export const INTERIOR: Part[] = [
  ...RACK_XS.flatMap(rackParts),
  // Electrical cabinet at the near end.
  solid(slab(plan(44, -28, 26, 20, 0.4), FLOOR, 56, 0.4), "mid", { inner: frontRect(-8, 46, 68, FLOOR + 3, 53) }),
  dots(at(gas), 2, "hi", false, "gas"),
];

export const FLOWS: Part[] = [
  line(path(AIR_LOOP), "blue", { flow: true, className: "cs-flow", part: "air" }),
  dots(at([AIR_LOOP[0], AIR_LOOP.at(-1) ?? AIR_LOOP[0]]), 1.2, "hi", false, "air"),
  line(path(PURGE), "blue", { flow: true, className: "cs-flow", part: "purge" }),
];

/* ── Near end wall, the piece of front wall, the roof and what sits on them ── */

const fanSpokes = [0, 1, 2, 3, 4, 5].map((k) => {
  const angle = (k / 6) * Math.PI * 2;
  return segment([BOX.x1, FAN.y, FAN.z], [BOX.x1, FAN.y + FAN.r * Math.cos(angle), FAN.z + FAN.r * Math.sin(angle)], P);
});
const inletSlots = [11, 13.5, 16].map((z) => frontRect(BOX.y1, INLET.x0 + 1.5, INLET.x1 - 1.5, z - 0.4, z + 0.4));
const ROOF = plan(BOX.x0 - 1, BOX.y0 - 1, W + 2, D + 2, 0.5);

export const SHELL_FRONT: Part[] = [
  solid(slab(plan(BOX.x1 - WALL, BOX.y0, WALL, D, 0.2), FLOOR, TOP), "mid", {
    inner: join([sideRing([BOX.x1, FAN.y, FAN.z], FAN.r, "x", P, 28), ...fanSpokes]),
  }),
  dots(at([[BOX.x1, FAN.y, FAN.z]]), 1.2, "hi"),
  solid(slab(plan(FRONT_FROM, BOX.y1 - WALL, BOX.x1 - FRONT_FROM, WALL, 0.2), FLOOR, TOP), "mid", {
    inner: join([frontRect(BOX.y1, INLET.x0, INLET.x1, INLET.z0, INLET.z1), ...inletSlots]),
  }),
  // Fire panel and the emergency stop on the front wall.
  solid(slab(plan(43, BOX.y1, 8, 1.5, 0.3), 30, 42, 0.3), "hi", { inner: frontRect(BOX.y1 + 1.5, 44.5, 49.5, 36, 40) }),
  solid(slab(plan(66, BOX.y1, 4, 1.2, 0.3), 33, 38, 0.3), "mid"),
  dots(at([[68, BOX.y1 + 1.2, 35.5]]), 1.3, "hi", false, "estop"),
  solid(slab(ROOF, TOP, ROOF_TOP, 0.4), "mid", { inner: planOutline(insetPlan(ROOF, 3), ROOF_TOP, P) }),
  // Openings under the deflagration panels.
  ...PANELS.map((panel) => solid(slab(panel, ROOF_TOP, ROOF_TOP + 0.05), "hi", { flat: true, part: "hole" })),
];

export const PANEL_PARTS: Part[] = PANELS.map((panel) =>
  solid(slab(panel, ROOF_TOP, ROOF_TOP + 1.4, 0.3), "hi", {
    inner: join([1, 2, 3, 4, 5].map((k) => segment([panel.x + (panel.w * k) / 6, panel.y, ROOF_TOP + 1.4], [panel.x + (panel.w * k) / 6, panel.y + panel.d, ROOF_TOP + 1.4], P))),
    part: "panel",
  }),
);

export const TOP_PARTS: Part[] = [
  ...PANELS.flatMap((panel) => vents(panel).map((points) => line(path(points), "red", { flow: true, free: "end", className: "cs-vent", part: "vent" }))),
  dots(at(PANELS.flatMap((panel) => vents(panel).map((points) => points[0]))), 1.2, "hi", false, "vent"),
  solid(cylinder(68, 24, 1.9, ROOF_TOP, 3.4, P, 20), "hi", { part: "beacon" }),
  // The side-mounted HVAC unit on the near end.
  solid(slab(HVAC, HVAC_Z[0], HVAC_Z[1], 0.5), "mid", {
    inner: join([16, 19, 22, 25, 28, 31, 34, 37, 40].map((z) => sideRect(HVAC.x + HVAC.w, HVAC.y + 3, HVAC.y + HVAC.d - 3, z - 0.4, z + 0.4))),
  }),
];
