import { corners, dotGrid, haloOf, insetPlan, iso, pathOf, planOutline, segment, slabOf, type Plan, type Point3 } from "@/components/iso/iso-kit";
import { dots, join, line, solid, type Part } from "../parts";
import { ANODE, BASE, BASE_H, BOX, BOX_Z, CATHODE, GLANDS, ELECTROLYTE_HIGH, ELECTROLYTE_LOW, LAYER, P, SEPARATOR, TAPS, WIRE_LOW, WIRE_TOP, flat } from "./view";

const slab = (p: Plan, [z0, z1]: readonly [number, number], bevel = 0) => slabOf(p, z0, z1 - z0, P, 8, bevel);
const at = (points: Point3[]) => points.map((point) => iso(point, P));
const front = LAYER.y + LAYER.d;

/** Fine hatching across a layer's top, edge to edge: the stacked sheets of graphite. */
const hatch = (z: number) => join(Array.from({ length: 19 }, (_, index) => segment([LAYER.x + 3 * (index + 1), LAYER.y, z], [LAYER.x + 3 * (index + 1), front, z], P)));

export const GROUND: Part[] = [
  { kind: "halo", d: haloOf(LAYER, 0, 30, P) },
  solid(slabOf(BASE, -BASE_H, BASE_H, P, 8, 0.6), "lo", { inner: planOutline(insetPlan(BASE, 3), 0, P) }),
  dots(at(corners(BASE, 1.6).map(([x, y]) => [x, y, 0] as Point3)), 0.9, "mid"),
];

export const STACK: Part[] = [
  // LFP cathode (+): a coating of iron-phosphate particles.
  solid(slab(LAYER, CATHODE, 0.4), "hi", { part: "cathode" }),
  dots(dotGrid(LAYER.x + 2.5, LAYER.y + 2.5, 23, 15, 2.5, CATHODE[1], P), 0.55, "mid"),
  // Separator soaked in electrolyte on both faces.
  solid(slab(LAYER, ELECTROLYTE_LOW), "lo", { part: "electrolyte" }),
  solid(slab(insetPlan(LAYER, -0.6), SEPARATOR), "mid", { part: "separator" }),
  solid(slab(LAYER, ELECTROLYTE_HIGH), "lo", { part: "electrolyte" }),
  dots(dotGrid(LAYER.x + 4, LAYER.y + 4, 14, 9, 4, ELECTROLYTE_HIGH[1], P), 0.45, "lo"),
  // Graphite anode (−).
  solid(slab(LAYER, ANODE, 0.4), "hi", { inner: hatch(ANODE[1]), part: "anode" }),
];

/** The outside circuit and its box: a charger while charging, the load while discharging. */
export const CIRCUIT: Part[] = [
  line(pathOf(flat(WIRE_TOP)), "mid", { className: "lc-cable" }),
  line(pathOf(flat(WIRE_LOW)), "mid", { className: "lc-cable" }),
  dots(at(TAPS), 1.3, "hi"),
  solid(slab(BOX, BOX_Z, 0.5), "mid", {
    inner: pathOf(
      at([
        [BOX.x + 1.5, BOX.y + BOX.d, BOX_Z[0] + 5],
        [BOX.x + BOX.w - 1.5, BOX.y + BOX.d, BOX_Z[0] + 5],
        [BOX.x + BOX.w - 1.5, BOX.y + BOX.d, BOX_Z[1] - 2],
        [BOX.x + 1.5, BOX.y + BOX.d, BOX_Z[1] - 2],
      ]),
      true,
    ),
  }),
  dots(at([[BOX.x + BOX.w / 2, BOX.y + BOX.d, BOX_Z[0] + 2.5]]), 1, "hi", false, "box-led"),
  dots(at(GLANDS), 1.3, "hi"),
];
