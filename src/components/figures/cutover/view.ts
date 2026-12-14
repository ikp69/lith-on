import { boxCorners, fitProjection, iso, type Flat, type Plan, type Point3, type Projection } from "@/components/iso/iso-kit";
import { CUT_U } from "./model";

/**
 * A grid supply kiosk, the PCS, a battery cabinet and a server rack on one plinth, with a display
 * board behind them that traces the supply voltage at the load. x runs left to right, y toward the
 * viewer, z up. Schematic, not to scale.
 */
export const WIDTH = 640;
export const HEIGHT = 420;
export const AZIMUTH = 45;

export const PLINTH: Plan = { x: -66, y: -34, w: 132, d: 72, r: 2 };
export const PLINTH_H = 5;
export const FLOOR_Z = 0.8;

/** The cabinets, left to right: grid kiosk, PCS, battery, load. */
export const KIOSK: Plan = { x: -60, y: -12, w: 14, d: 22, r: 0.6 };
export const KIOSK_H = 36;
export const PCS: Plan = { x: -38, y: -14, w: 24, d: 28, r: 0.6 };
export const PCS_H = 50;
export const BATTERY: Plan = { x: -8, y: -14, w: 24, d: 28, r: 0.6 };
export const BATTERY_H = 50;
export const LOAD: Plan = { x: 24, y: -14, w: 18, d: 28, r: 0.6 };
export const LOAD_H = 54;
export const front = (plan: Plan) => plan.y + plan.d;

/** The grid contactor on the PCS roof: a bridge bar across two posts that lifts to open. */
export const CONTACTOR: Plan = { x: PCS.x + 6, y: -6, w: 12, d: 12, r: 0.8 };
export const CONTACTOR_H = 5;
export const POSTS: [number, number][] = [
  [CONTACTOR.x + 3, 0],
  [CONTACTOR.x + 9, 0],
];
export const POST_H = 3;
export const BAR_LIFT = 4;

/** The display board on two legs at the back, and the trace on its screen. */
export const BOARD: Plan = { x: -44, y: -31, w: 88, d: 2.4, r: 0.4 };
export const BOARD_Z0 = 58;
export const BOARD_Z1 = 92;
export const BOARD_FACE = BOARD.y + BOARD.d;
export const SCREEN = { x0: -40, x1: 40, z0: 62, z1: 88 } as const;
export const TRACE = { x0: -35, x1: 35, z: 75, amp: 8 } as const;
/** One 50 Hz cycle (20 ms) on the board, in drawing units. */
export const PERIOD = (TRACE.x1 - TRACE.x0) / 4;
export const CUT_X = TRACE.x0 + (TRACE.x1 - TRACE.x0) * CUT_U;
const TRACE_Y = BOARD_FACE + 0.1;

/** Ports on the cabinet fronts, and the floor lane each cable runs in. */
export const PORT_Z = 6;
const LANES = { grid: 20, dc: 24, ac: 28 } as const;
const PORTS = {
  grid: [
    [-53, front(KIOSK)],
    [-32, front(PCS)],
  ],
  dc: [
    [BATTERY.x + 10, front(BATTERY)],
    [-20, front(PCS)],
  ],
  ac: [
    [-26, front(PCS)],
    [LOAD.x + 9, front(LOAD)],
  ],
} as const;
export type Cable = keyof typeof LANES;
export const CABLES: Cable[] = ["grid", "dc", "ac"];
export const portOf = (cable: Cable, end: 0 | 1): Point3 => {
  const [x, y] = PORTS[cable][end];
  return [x, y, PORT_Z];
};

/** The grid feed: up from the kiosk roof and away off the plinth. */
export const FEED_Z = KIOSK_H + 10;
export const FEED: Point3[] = [
  [-88, -1, FEED_Z],
  [-53, -1, FEED_Z],
  [-53, -1, KIOSK_H],
];

/** 3D routes, in the direction power flows; the drawing draws the same routes as cables. */
export const ROUTES: Record<Cable, Point3[]> = Object.fromEntries(
  CABLES.map((cable) => {
    const [ax, ay] = PORTS[cable][0];
    const [bx, by] = PORTS[cable][1];
    const lane = LANES[cable];
    return [
      cable,
      [
        [ax, ay + 1.5, PORT_Z],
        [ax, ay + 3, PORT_Z],
        [ax, ay + 3, FLOOR_Z],
        [ax, lane, FLOOR_Z],
        [bx, lane, FLOOR_Z],
        [bx, by + 3, FLOOR_Z],
        [bx, by + 3, PORT_Z],
        [bx, by + 1.5, PORT_Z],
      ],
    ];
  }),
) as Record<Cable, Point3[]>;

/** Status LEDs: the kiosk's grid lamp, and the server rack's, which never go out. */
export const KIOSK_LED: Point3 = [KIOSK.x + 7, front(KIOSK), 28];
export const SERVER_SLOTS = [8, 15, 22, 29, 36, 43];
export const serverLed = (z: number): Point3 => [LOAD.x + 14, front(LOAD), z + 2.5];
export const PCS_LEDS: Point3[] = [0, 1].map((index) => [PCS.x + 5 + index * 4, front(PCS), 36]);

const extreme: Point3[] = [
  ...boxCorners(PLINTH, -PLINTH_H, 0),
  ...boxCorners(BOARD, 0, BOARD_Z1),
  ...boxCorners(LOAD, 0, LOAD_H),
  [FEED[0][0] + 8, FEED[0][1], FEED[0][2]],
];

export const P: Projection = fitProjection(extreme, WIDTH, HEIGHT, { pad: 18, azimuth: AZIMUTH });

export const flat = (points: Point3[]): Flat[] => points.map((point) => iso(point, P));

export const shift = (by: Point3) => {
  const [x0, y0] = iso([0, 0, 0], P);
  const [x1, y1] = iso(by, P);
  return `translate(${(x1 - x0).toFixed(2)} ${(y1 - y0).toFixed(2)})`;
};

/** The supply voltage as a 50 Hz sine on the board face, sampled from x0 to x1. */
const STEP = 0.5;
const SAMPLES = Math.round((TRACE.x1 - TRACE.x0) / STEP);

/** The whole trace, sampled once; the live component reveals it from left to right. */
export const TRACE_POINTS: Flat[] = flat(
  Array.from({ length: SAMPLES + 1 }, (_, index): Point3 => {
    const x = TRACE.x0 + index * STEP;
    return [x, TRACE_Y, TRACE.z + TRACE.amp * Math.sin(((x - TRACE.x0) / PERIOD) * 2 * Math.PI)];
  }),
);
/** Index of the sample at the cut. */
export const CUT_INDEX = Math.round((CUT_X - TRACE.x0) / STEP);

/** The one-cycle band after the cut, on the board face. */
export const BAND: Point3[] = [
  [CUT_X, TRACE_Y, SCREEN.z0 + 1.5],
  [CUT_X + PERIOD, TRACE_Y, SCREEN.z0 + 1.5],
  [CUT_X + PERIOD, TRACE_Y, SCREEN.z1 - 1.5],
  [CUT_X, TRACE_Y, SCREEN.z1 - 1.5],
];
export const CUT_LINE: Point3[] = [
  [CUT_X, TRACE_Y, SCREEN.z0 + 1.5],
  [CUT_X, TRACE_Y, SCREEN.z1 - 1.5],
];
/** Where the "< 20 ms" tag starts: just right of the cut line, above the wave's peaks. */
export const BAND_TAG: Point3 = [CUT_X + 1.5, TRACE_Y, TRACE.z + TRACE.amp + 3];
