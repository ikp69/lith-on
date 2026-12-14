import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";

/** An exploded layer stack, schematic and not to scale. */
export const WIDTH = 640;
export const HEIGHT = 420;
export const AZIMUTH = 40;

export const BASE: Plan = { x: -40, y: -27, w: 80, d: 54, r: 2 };
export const BASE_H = 3;

export const LAYER: Plan = { x: -30, y: -20, w: 60, d: 40, r: 0.8 };
export const CATHODE = [0, 6] as const;
export const ELECTROLYTE_LOW = [19, 21] as const;
export const SEPARATOR = [21, 22] as const;
export const ELECTROLYTE_HIGH = [22, 24] as const;
export const ANODE = [37, 43] as const;

/** Where ions cross: points along the front of the stack, between the cathode top and the anode bottom. */
export const ION_LANES: [number, number][] = [-24, -16, -8, 0, 8, 16, 24].map((x, index) => [x, 12 + (index % 2) * 4]);
export const ionPath = ([x, y]: [number, number], mode: "charge" | "discharge"): Point3[] =>
  mode === "charge"
    ? [
        [x, y, CATHODE[1] + 1],
        [x, y, ANODE[0] - 1.5],
      ]
    : [
        [x, y, ANODE[0] - 1.5],
        [x, y, CATHODE[1] + 1],
      ];

/** The outside circuit: from the anode's right edge round to the cathode's right edge through a box (charger or load). */
export const WIRE_X = LAYER.x + LAYER.w + 12;
export const BOX: Plan = { x: WIRE_X - 3.5, y: -5, w: 7, d: 10, r: 0.8 };
export const BOX_Z = [15, 28] as const;
const ANODE_TAP: Point3 = [LAYER.x + LAYER.w, 0, (ANODE[0] + ANODE[1]) / 2];
const CATHODE_TAP: Point3 = [LAYER.x + LAYER.w, 0, (CATHODE[0] + CATHODE[1]) / 2];
export const WIRE_TOP: Point3[] = [ANODE_TAP, [WIRE_X, 0, ANODE_TAP[2]], [WIRE_X, 0, BOX_Z[1]]];
export const WIRE_LOW: Point3[] = [[WIRE_X, 0, BOX_Z[0]], [WIRE_X, 0, CATHODE_TAP[2]], CATHODE_TAP];
export const TAPS = [ANODE_TAP, CATHODE_TAP];
export const GLANDS: Point3[] = [
  [WIRE_X, 0, BOX_Z[1]],
  [WIRE_X, 0, BOX_Z[0]],
];

const extreme: Point3[] = [...boxCorners(BASE, -BASE_H, 0), ...boxCorners(LAYER, 0, ANODE[1]), [WIRE_X + 4, 0, ANODE[1]]];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 22, azimuth: AZIMUTH });
export const flat = (points: Point3[]): Flat[] => points.map((point) => iso(point, P));
