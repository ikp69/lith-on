import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";
import { OUTPUTS } from "./model";

/** One unit is about 20 mm. x runs along the plinth, y toward the viewer, z up. Schematic, not to scale. */
export const WIDTH = 640;
export const HEIGHT = 420;
export const AZIMUTH = 52;

export const PLINTH: Plan = { x: -64, y: -36, w: 122, d: 84, r: 2 };
export const PLINTH_H = 5;

export const RACK_X = -50;
export const RACK_W = 42;
export const RACK_Y = -25;
export const RACK_D = 50;
export const FRONT_Y = RACK_Y + RACK_D;
export const SIDE = 2.5;
export const BASE_H = 4;
export const MODULE_H = 15;
export const MODULE_GAP = 1.5;
export const BCU_H = 9;
export const CAP_H = 1.6;
export const moduleZ = (index: number) => BASE_H + index * (MODULE_H + MODULE_GAP);
export const BCU_Z = moduleZ(4);
export const CAP_Z = BCU_Z + BCU_H;
export const CAP_TOP = CAP_Z + CAP_H;

export const MX = RACK_X + SIDE;
export const MW = RACK_W - 2 * SIDE;

/** BMU board on each module front, and its harness connector. */
export const BOARD = { dx: 21, w: 11, z0: 3, z1: 12 } as const;
export const boardPort = (index: number): Point3 => [MX + BOARD.dx + BOARD.w, FRONT_Y + 1.2, moduleZ(index) + 7.5];
export const boardLed = (index: number): Point3 => [MX + BOARD.dx + 2, FRONT_Y + 1.2, moduleZ(index) + 9.6];

/** The harness duct up the rack's front right edge. */
export const DUCT: Plan = { x: RACK_X + RACK_W - 3, y: FRONT_Y, w: 3, d: 2.4, r: 0.4 };
export const DUCT_FACE_X = DUCT.x + DUCT.w / 2;
export const DUCT_FACE_Y = DUCT.y + DUCT.d;

/** BCU harness port on the BCU front, and its status LED. */
export const BCU_PORT: Point3 = [MX + MW - 8, FRONT_Y, BCU_Z + 4.5];
export const BCU_LED: Point3 = [MX + 17, FRONT_Y, BCU_Z + 6];

/** The rack contactor on the cap: a bridge bar across two posts that lifts to open. */
export const CONTACTOR: Plan = { x: RACK_X + 8, y: -8, w: 15, d: 12, r: 0.8 };
export const CONTACTOR_H = 6;
export const POSTS: [number, number][] = [
  [CONTACTOR.x + 4, CONTACTOR.y + 6],
  [CONTACTOR.x + 11, CONTACTOR.y + 6],
];
export const POST_H = 3;
export const BAR_LIFT = 4.5;

/** Cable glands: one on the rack cap, one on the BAU roof. */
export const RACK_GLAND: Point3 = [RACK_X + RACK_W - 9, 0, CAP_TOP];
export const CABLE_Z = CAP_TOP + 5;

export const BAU: Plan = { x: 10, y: -18, w: 30, d: 36, r: 0.8 };
export const BAU_H = 70;
export const BAU_FRONT = BAU.y + BAU.d;
export const BAU_GLAND: Point3 = [BAU.x + 15, 0, BAU_H];

/** BAU output ports, left to right in OUTPUTS order, and their terminal blocks on the plinth. */
export const portX = (index: number) => BAU.x + 6 + index * 6;
export const PORT_Z = 12;
export const TERMINAL_Y = 38;
export const outputPort = (index: number): Point3 => [portX(index), BAU_FRONT, PORT_Z];
export const outputLed = (index: number): Point3 => [portX(index), BAU_FRONT, PORT_Z + 7];

export const FLOOR_Z = 0.8;

/** The EMS controller beside the terminal strip, fed from the EMS terminal, with a cellular antenna up to cloud SCADA. */
export const EMS_BOX: Plan = { x: -6, y: 30, w: 13, d: 15, r: 0.6 };
export const EMS_H = 20;
export const EMS_LED: Point3 = [EMS_BOX.x + EMS_BOX.w - 4, EMS_BOX.y + EMS_BOX.d, 15];
export const ANTENNA: Point3 = [EMS_BOX.x + EMS_BOX.w - 3, EMS_BOX.y + 3, EMS_H];
export const ANTENNA_H = 14;
export const ANTENNA_TIP: Point3 = [ANTENNA[0], ANTENNA[1], EMS_H + ANTENNA_H];

/** 3D routes the signal pulses follow; the drawing draws the same routes as cables. */
export const ROUTES = {
  drop: (index: number): Point3[] => {
    const port = boardPort(index);
    return [port, [DUCT.x, port[1], port[2]]];
  },
  duct: (index: number): Point3[] => [
    [DUCT_FACE_X, DUCT_FACE_Y, boardPort(index)[2]],
    [DUCT_FACE_X, DUCT_FACE_Y, BCU_Z + 4.5],
  ],
  intoBcu: [
    [DUCT.x, FRONT_Y + 0.6, BCU_Z + 4.5],
    [BCU_PORT[0], FRONT_Y + 0.6, BCU_Z + 4.5],
  ] as Point3[],
  link: [RACK_GLAND, [RACK_GLAND[0], 0, CABLE_Z], [BAU_GLAND[0], 0, CABLE_Z], BAU_GLAND] as Point3[],
  output: (index: number): Point3[] => {
    const x = portX(index);
    return [
      [x, BAU_FRONT + 1.5, PORT_Z],
      [x, BAU_FRONT + 3, PORT_Z],
      [x, BAU_FRONT + 3, FLOOR_Z],
      [x, TERMINAL_Y, FLOOR_Z],
    ];
  },
  /** From the EMS terminal along the plinth into the EMS controller's right side. */
  ems: (index: number): Point3[] => [
    [portX(index) - 2.2, TERMINAL_Y + 2.5, FLOOR_Z],
    [EMS_BOX.x + EMS_BOX.w, TERMINAL_Y + 2.5, FLOOR_Z],
  ],
  uplink: [ANTENNA, ANTENNA_TIP] as Point3[],
};

const extreme: Point3[] = [
  ...boxCorners(PLINTH, -PLINTH_H, 0),
  ...boxCorners({ x: RACK_X, y: RACK_Y, w: RACK_W, d: RACK_D, r: 0 }, 0, CABLE_Z + 4),
  ...boxCorners(BAU, 0, BAU_H + 2),
  ...boxCorners(EMS_BOX, 0, EMS_H),
  [ANTENNA_TIP[0], ANTENNA_TIP[1], ANTENNA_TIP[2] + 12],
];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 18, azimuth: AZIMUTH });

export const flat = (points: Point3[]): Flat[] => points.map((point) => iso(point, P));

export const shift = (by: Point3) => {
  const [x0, y0] = iso([0, 0, 0], P);
  const [x1, y1] = iso(by, P);
  return `translate(${(x1 - x0).toFixed(2)} ${(y1 - y0).toFixed(2)})`;
};

export const OUTPUT_COUNT = OUTPUTS.length;
