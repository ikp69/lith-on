import type { CSSProperties, ReactNode } from "react";

/**
 * The house in the house ladder (HomeLadder): a two-storey cutaway of a
 * typical home, not a Lith-On site. No numbers.
 *  - Night, power cut: rooms without backup go dark; rooms the system backs
 *    up glow with lamp light, and the appliances it runs turn blue. With no
 *    inverter ("Power cut" stop) the whole house is dark and the Lith-On
 *    unit is not on the wall.
 *  - Day (solar stop): sunlight, the roof panels working, grid line exporting.
 * Colours: design.md §3a (home-range illustration colours). Each room takes
 * its palette from CSS variables, so furniture darkens with the room.
 */

export type HousePart =
  | "unit"
  | "ground"
  | "u0"
  | "u1"
  | "fan0"
  | "fan1"
  | "fan3"
  | "tv"
  | "router"
  | "ro"
  | "fridge"
  | "ac0"
  | "ac3"
  | "day";

/* design.md §3a */
const P = {
  ink: "var(--color-ink)",
  ink2: "var(--color-ink-2)",
  white: "var(--color-canvas)",
  blue: "var(--color-lithon-blue)",
  red: "var(--color-lithon-red)",
  lamp: "#F2B544",
  onFill: "#DCE6FA",
  moon: "#F4EEDB",
  nightSky: "#6B7794",
  nightLawn: "#56635B",
  nightGlass: "#3A4661",
  nightTree: "#748B76",
  nightTreeDeep: "#637A66",
  daySky: "#EEF4FB",
  lawn: "#E3E8DD",
  sage: "#A9BFA6",
  sageDeep: "#8FA98C",
  roof: "#4B5563",
  roofNight: "#454D5D",
  panelOff: "#B7C0CC",
  panelNight: "#5C6679",
} as const;

type RoomState = "lit" | "dark" | "day";

/** Room palettes: wall, furniture fill and line, cloth, appliance-off fill and line, TV glass. */
const ROOM_VARS: Record<RoomState, CSSProperties> = {
  lit: { "--rf": "#FFF1D6", "--ff": "#FFFFFF", "--fs": "#646B78", "--fc": "#C9D6EE", "--af": "#FFFFFF", "--as": "#AEB5C0", "--tv": "#2A303C" } as CSSProperties,
  dark: { "--rf": "#323A4A", "--ff": "#3D4657", "--fs": "#586174", "--fc": "#4A5770", "--af": "#3D4657", "--as": "#586174", "--tv": "#262C38" } as CSSProperties,
  day: { "--rf": "#FAFAF8", "--ff": "#FFFFFF", "--fs": "#646B78", "--fc": "#C9D6EE", "--af": "#FFFFFF", "--as": "#AEB5C0", "--tv": "#2A303C" } as CSSProperties,
};

const FF = "var(--ff)";
const FS = "var(--fs)";
const FC = "var(--fc)";
const AF = "var(--af)";
const AS = "var(--as)";

const GROUND_Y = 262;
const UPPER_Y = 166;
const FLOOR = 372;
const UPPER_FLOOR = 256;

const APEX = { x: 241, y: 88 };
const EAVE = { x: 406, y: 170 };
const SLOPE_DEG = (Math.atan2(EAVE.y - APEX.y, EAVE.x - APEX.x) * 180) / Math.PI;

/* ---------- Parts ---------- */

function Room({ x, y, w, h, state, children }: { x: number; y: number; w: number; h: number; state: RoomState; children: ReactNode }) {
  return (
    <g style={ROOM_VARS[state]}>
      <rect x={x} y={y} width={w} height={h} fill="var(--rf)" />
      {children}
    </g>
  );
}

function Lamp({ x, y, floor, on }: { x: number; y: number; floor: number; on: boolean }) {
  const bulbY = y + 22;
  return (
    <g>
      <polygon points={`${x - 7},${bulbY} ${x + 7},${bulbY} ${x + 36},${floor} ${x - 36},${floor}`} fill="url(#ladder-cone)" opacity={on ? 1 : 0} />
      <line x1={x} y1={y} x2={x} y2={y + 14} stroke={FS} strokeWidth={1.25} />
      <path d={`M${x - 8} ${bulbY} L${x - 4} ${y + 14} L${x + 4} ${y + 14} L${x + 8} ${bulbY} Z`} fill={on ? P.ink2 : FS} />
      <circle cx={x} cy={bulbY + 2} r={3.4} fill={on ? P.lamp : AF} stroke={on ? P.lamp : AS} strokeWidth={1} />
    </g>
  );
}

function Fan({ x, y, on }: { x: number; y: number; on: boolean }) {
  const s = on ? P.blue : AS;
  const f = on ? P.blue : AF;
  return (
    <g stroke={s} strokeWidth={2} strokeLinecap="round">
      <line x1={x} y1={y} x2={x} y2={y + 9} />
      <ellipse cx={x - 13} cy={y + 11} rx={12} ry={2.2} fill={f} />
      <ellipse cx={x + 13} cy={y + 11} rx={12} ry={2.2} fill={f} />
      <ellipse cx={x} cy={y + 10.5} rx={4} ry={2.6} fill={on ? P.onFill : AF} />
    </g>
  );
}

function Ac({ x, y, on }: { x: number; y: number; on: boolean }) {
  const s = on ? P.blue : AS;
  return (
    <g>
      <rect x={x} y={y} width={54} height={16} rx={5} fill={on ? P.onFill : AF} stroke={s} strokeWidth={1.75} />
      <line x1={x + 6} y1={y + 12} x2={x + 48} y2={y + 12} stroke={s} strokeWidth={1.25} />
      <circle cx={x + 47} cy={y + 5.5} r={1.8} fill={on ? P.blue : AS} />
      <g stroke={P.blue} strokeWidth={1.4} strokeLinecap="round" fill="none" opacity={on ? 0.75 : 0}>
        <path d={`M${x + 12} ${y + 21} q 3 4 0 8 q -3 4 0 8`} />
        <path d={`M${x + 27} ${y + 21} q 3 4 0 8 q -3 4 0 8`} />
        <path d={`M${x + 42} ${y + 21} q 3 4 0 8 q -3 4 0 8`} />
      </g>
    </g>
  );
}

function Window({ x, y, w, h, day }: { x: number; y: number; w: number; h: number; day: boolean }) {
  return (
    <g stroke={FS}>
      <rect x={x} y={y} width={w} height={h} rx={2} fill={day ? P.daySky : P.nightGlass} strokeWidth={1.75} />
      <circle cx={x + w - 9} cy={y + 8} r={3} fill={P.moon} stroke="none" opacity={day ? 0 : 0.9} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} strokeWidth={1.25} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} strokeWidth={1.25} />
      <line x1={x - 3} y1={y + h + 1.5} x2={x + w + 3} y2={y + h + 1.5} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

function Bed({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  // y is the floor; the bed is 80 wide with the headboard on the left (or right when flipped)
  return (
    <g transform={flip ? `translate(${2 * x + 84} 0) scale(-1 1)` : undefined} stroke={FS} strokeWidth={1.5}>
      <rect x={x} y={y - 42} width={7} height={42} rx={2} fill={FF} />
      <rect x={x + 7} y={y - 24} width={74} height={14} rx={3} fill={FF} />
      <path d={`M${x + 28} ${y - 26} H${x + 81} V${y - 10} H${x + 28} Z`} fill={FC} />
      <rect x={x + 10} y={y - 30} width={16} height={7} rx={3} fill={FF} />
    </g>
  );
}

function Plant({ x, y, scale = 1, night }: { x: number; y: number; scale?: number; night: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-9 -14 Q -16 -30 -4 -36 Q 0 -24 -2 -14 Z" fill={night ? P.nightTree : P.sage} />
      <path d="M2 -14 Q 6 -34 16 -30 Q 12 -20 5 -14 Z" fill={night ? P.nightTreeDeep : P.sageDeep} />
      <path d="M-3 -14 Q -2 -40 6 -42 Q 6 -26 2 -14 Z" fill={night ? P.nightTree : P.sage} />
      <path d="M-8 -14 H8 L6 0 H-6 Z" fill={FF} stroke={FS} strokeWidth={1.25} />
    </g>
  );
}

/* ---------- Scene ---------- */

function Sky({ day }: { day: boolean }) {
  return (
    <>
      <rect width={640} height={420} fill={day ? P.daySky : P.nightSky} />
      <g opacity={day ? 1 : 0}>
        <circle cx={566} cy={66} r={46} fill="url(#ladder-sun)" />
        <circle cx={566} cy={66} r={18} fill={P.lamp} />
      </g>
      <g opacity={day ? 0 : 1} fill={P.moon}>
        <path d="M574 48 a 20 20 0 1 0 12 34 a 16 16 0 1 1 -12 -34 Z" />
        {[
          [508, 44, 1.6],
          [528, 92, 1.2],
          [610, 110, 1.4],
          [470, 70, 1.2],
          [60, 60, 1.4],
          [120, 34, 1.1],
          [330, 40, 1.3],
          [420, 30, 1],
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <rect x={0} y={FLOOR} width={640} height={48} fill={day ? P.lawn : P.nightLawn} />
      <path d="M0 372 H640" stroke={P.ink} strokeWidth={2.5} />
      {/* Tree and shrub */}
      <rect x={42} y={318} width={7} height={54} rx={2} fill={day ? "#646B78" : "#4A5262"} />
      <circle cx={45} cy={296} r={26} fill={day ? P.sage : P.nightTree} />
      <circle cx={29} cy={314} r={16} fill={day ? P.sageDeep : P.nightTreeDeep} />
      <circle cx={62} cy={312} r={17} fill={day ? P.sageDeep : P.nightTreeDeep} />
      <ellipse cx={580} cy={368} rx={22} ry={9} fill={day ? P.sageDeep : P.nightTreeDeep} />
    </>
  );
}

function Shell({ day }: { day: boolean }) {
  return (
    <>
      <rect x={96} y={GROUND_Y} width={440} height={FLOOR - GROUND_Y} fill="none" stroke={P.ink} strokeWidth={3} />
      <rect x={96} y={UPPER_Y} width={290} height={90} fill="none" stroke={P.ink} strokeWidth={3} />
      {[206, 316, 426].map((x) => (
        <line key={x} x1={x} y1={GROUND_Y} x2={x} y2={FLOOR} stroke={P.ink} strokeWidth={2} />
      ))}
      <line x1={241} y1={UPPER_Y} x2={241} y2={UPPER_FLOOR} stroke={P.ink} strokeWidth={2} />
      <rect x={88} y={255} width={456} height={8} rx={1} fill={P.ink} />
      <g stroke={day ? P.ink : "#B4BBC8"} strokeWidth={1.75}>
        <line x1={386} y1={236} x2={538} y2={236} />
        {[402, 420, 438, 456, 474, 492, 510, 528].map((x) => (
          <line key={x} x1={x} y1={236} x2={x} y2={255} strokeWidth={1.25} />
        ))}
      </g>
      <g style={ROOM_VARS[day ? "day" : "dark"]}>
        <Plant x={412} y={255} scale={0.75} night={!day} />
      </g>
      <polygon points={`76,170 ${APEX.x},${APEX.y} ${EAVE.x},${EAVE.y}`} fill={day ? P.roof : P.roofNight} stroke={P.ink} strokeWidth={2.5} strokeLinejoin="round" />
      <rect x={150} y={106} width={16} height={26} fill={day ? P.roof : P.roofNight} stroke={P.ink} strokeWidth={2} />
      <line x1={146} y1={106} x2={170} y2={106} stroke={P.ink} strokeWidth={3} strokeLinecap="round" />
      <g transform={`translate(${APEX.x} ${APEX.y}) rotate(${SLOPE_DEG})`}>
        {[18, 64, 110].map((d) => (
          <g key={d}>
            <line x1={d + 8} y1={-1} x2={d + 8} y2={-4} stroke={P.ink} strokeWidth={1.5} />
            <line x1={d + 34} y1={-1} x2={d + 34} y2={-4} stroke={P.ink} strokeWidth={1.5} />
            <rect x={d} y={-14} width={42} height={10} rx={1.5} fill={day ? P.blue : P.panelNight} stroke={P.ink} strokeWidth={1.25} />
            {[10.5, 21, 31.5].map((o) => (
              <line key={o} x1={d + o} y1={-14} x2={d + o} y2={-4} stroke={P.white} strokeWidth={0.75} opacity={day ? 0.5 : 0.2} />
            ))}
            <line x1={d} y1={-9} x2={d + 42} y2={-9} stroke={P.white} strokeWidth={0.75} opacity={day ? 0.5 : 0.2} />
          </g>
        ))}
      </g>
    </>
  );
}

function Grid({ day }: { day: boolean }) {
  const pole = day ? "#646B78" : "#B4BBC8";
  return (
    <>
      <g stroke={pole} strokeLinecap="round">
        <line x1={604} y1={214} x2={604} y2={372} strokeWidth={4} />
        <line x1={586} y1={226} x2={622} y2={226} strokeWidth={3} />
      </g>
      <circle cx={590} cy={222} r={2.4} fill={pole} />
      <circle cx={618} cy={222} r={2.4} fill={pole} />
      <path d="M590 224 Q 564 252 538 258" fill="none" stroke={day ? P.blue : pole} strokeWidth={1.75} strokeDasharray={day ? "0" : "4 4"} />
      <path d="M566 244 l8 -5 l-1 8" fill="none" stroke={P.blue} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" opacity={day ? 1 : 0} />
      <rect x={550} y={182} width={84} height={22} rx={11} fill={P.white} stroke={day ? P.blue : "none"} strokeWidth={1.25} />
      <circle cx={564} cy={193} r={3} fill={P.red} opacity={day ? 0 : 1} />
      <text x={day ? 592 : 598} y={197} textAnchor="middle" fontSize={11} fontWeight={600} fill={day ? P.blue : P.ink}>
        {day ? "Export" : "Power cut"}
      </text>
    </>
  );
}

/* ---------- House ---------- */

export function LadderHouse({ lit, caption }: { lit: ReadonlySet<HousePart>; caption: string }) {
  const day = lit.has("day");
  const on = (p: HousePart) => !day && lit.has(p);
  const state = (light: HousePart): RoomState => {
    if (day) {
      return "day";
    }
    return lit.has(light) ? "lit" : "dark";
  };
  const g = state("ground");

  return (
    <svg
      viewBox="0 0 640 420"
      className="h-auto w-full [&_*]:transition-[fill,stroke,opacity] [&_*]:duration-500 motion-reduce:[&_*]:transition-none"
      role="img"
      aria-labelledby="ladder-house-title ladder-house-desc"
    >
      <title id="ladder-house-title">{day ? "A typical home with rooftop solar, in daylight" : "A typical home at night during a power cut"}</title>
      <desc id="ladder-house-desc">{caption}</desc>
      <defs>
        <clipPath id="ladder-plate">
          <rect width={640} height={420} rx={20} />
        </clipPath>
        <linearGradient id="ladder-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.lamp} stopOpacity={0.5} />
          <stop offset="1" stopColor={P.lamp} stopOpacity={0.04} />
        </linearGradient>
        <radialGradient id="ladder-sun">
          <stop offset="0.45" stopColor={P.lamp} stopOpacity={0.35} />
          <stop offset="1" stopColor={P.lamp} stopOpacity={0} />
        </radialGradient>
      </defs>

      <g clipPath="url(#ladder-plate)">
        <Sky day={day} />

        {/* Upper floor */}
        <Room x={96} y={UPPER_Y} w={145} h={90} state={state("u0")}>
          <Window x={186} y={186} w={38} h={30} day={day} />
          <Lamp x={132} y={UPPER_Y} floor={UPPER_FLOOR} on={on("u0")} />
          <Bed x={104} y={UPPER_FLOOR} />
        </Room>
        <Room x={241} y={UPPER_Y} w={145} h={90} state={state("u1")}>
          <Window x={334} y={184} w={36} h={28} day={day} />
          <Lamp x={300} y={UPPER_Y} floor={UPPER_FLOOR} on={on("u1")} />
          <g stroke={FS} strokeWidth={1.5}>
            <rect x={250} y={196} width={34} height={60} rx={2} fill={FF} />
            <line x1={267} y1={196} x2={267} y2={256} />
          </g>
          <circle cx={262} cy={226} r={1.6} fill={FS} />
          <circle cx={272} cy={226} r={1.6} fill={FS} />
          <Bed x={297} y={UPPER_FLOOR} flip />
        </Room>

        {/* Bedroom */}
        <Room x={96} y={GROUND_Y} w={110} h={110} state={g}>
          <Lamp x={120} y={GROUND_Y} floor={FLOOR} on={on("ground")} />
          <Bed x={102} y={FLOOR - 10} />
          <g stroke={FS} strokeWidth={1.5}>
            <line x1={112} y1={362} x2={112} y2={372} />
            <line x1={180} y1={362} x2={180} y2={372} />
          </g>
          <Fan x={176} y={GROUND_Y} on={on("fan0")} />
          <Ac x={136} y={284} on={on("ac0")} />
        </Room>

        {/* Hall: sofa, TV, router, the Lith-On unit */}
        <Room x={206} y={GROUND_Y} w={110} h={110} state={g}>
          <Lamp x={250} y={GROUND_Y} floor={FLOOR} on={on("ground")} />
          <g stroke={FS} strokeWidth={1.5}>
            <rect x={214} y={334} width={52} height={16} rx={5} fill={FC} />
            <rect x={210} y={346} width={60} height={18} rx={5} fill={FC} />
            <line x1={240} y1={348} x2={240} y2={362} />
            <line x1={216} y1={364} x2={216} y2={372} />
            <line x1={264} y1={364} x2={264} y2={372} />
            <rect x={274} y={354} width={36} height={18} rx={2} fill={FF} />
          </g>
          <rect x={276} y={316} width={32} height={22} rx={2} fill={on("tv") ? P.blue : "var(--tv)"} stroke={on("tv") ? P.blue : AS} strokeWidth={1.25} />
          <path d="M281 333 L292 320" stroke={P.white} strokeWidth={1.5} strokeLinecap="round" opacity={on("tv") ? 0.45 : 0} />
          <line x1={292} y1={338} x2={292} y2={354} stroke={FS} strokeWidth={1.5} />
          <rect x={282} y={348} width={18} height={6} rx={1.5} fill={on("router") ? P.onFill : AF} stroke={on("router") ? P.blue : AS} strokeWidth={1.5} />
          <g stroke={P.blue} strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={on("router") ? 1 : 0}>
            <path d="M286 343 q 5 -4 10 0" />
            <path d="M283 340 q 8 -7 16 0" />
          </g>
          <g opacity={lit.has("unit") ? 1 : 0}>
            <rect x={214} y={290} width={20} height={32} rx={3} fill={P.white} stroke={P.ink} strokeWidth={1.5} />
            <circle cx={224} cy={299} r={2.4} fill={P.red} />
            <path d="M225 305 l-4 7 h4 l-2 6" fill="none" stroke={P.blue} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Fan x={290} y={GROUND_Y} on={on("fan1")} />
        </Room>

        {/* Kitchen */}
        <Room x={316} y={GROUND_Y} w={110} h={110} state={g}>
          <Lamp x={372} y={GROUND_Y} floor={FLOOR} on={on("ground")} />
          <rect x={322} y={298} width={32} height={74} rx={3} fill={on("fridge") ? P.onFill : AF} stroke={on("fridge") ? P.blue : AS} strokeWidth={1.75} />
          <line x1={322} y1={324} x2={354} y2={324} stroke={on("fridge") ? P.blue : AS} strokeWidth={1.25} />
          <line x1={348} y1={306} x2={348} y2={316} stroke={FS} strokeWidth={2} strokeLinecap="round" />
          <line x1={348} y1={332} x2={348} y2={346} stroke={FS} strokeWidth={2} strokeLinecap="round" />
          <circle cx={328} cy={304} r={1.6} fill={on("fridge") ? P.blue : AS} />
          <g stroke={FS} strokeWidth={1.5}>
            <rect x={360} y={342} width={62} height={30} fill={FF} />
            <line x1={358} y1={342} x2={424} y2={342} strokeWidth={3} />
            <line x1={391} y1={346} x2={391} y2={372} />
            <rect x={366} y={332} width={18} height={10} rx={2} fill={FC} />
            <line x1={364} y1={332} x2={386} y2={332} />
          </g>
          <rect x={400} y={288} width={16} height={26} rx={3} fill={on("ro") ? P.onFill : AF} stroke={on("ro") ? P.blue : AS} strokeWidth={1.75} />
          <path d="M408 314 v4 h-4" fill="none" stroke={FS} strokeWidth={1.5} />
          <path d="M404 322 q 1.6 3 0 4.6 q -1.6 -1.6 0 -4.6 Z" fill={P.blue} opacity={on("ro") ? 1 : 0} />
        </Room>

        {/* Study */}
        <Room x={426} y={GROUND_Y} w={110} h={110} state={g}>
          <Lamp x={446} y={GROUND_Y} floor={FLOOR} on={on("ground")} />
          <g stroke={FS} strokeWidth={1.5} fill="none">
            <line x1={436} y1={340} x2={494} y2={340} strokeWidth={3} />
            <line x1={440} y1={340} x2={440} y2={372} />
            <line x1={490} y1={340} x2={490} y2={372} />
            <path d="M452 340 l4 -14 h18 l-2 14" fill={FF} />
            <path d="M500 372 v-18 h14 M507 354 v-14" />
          </g>
          <Fan x={496} y={GROUND_Y} on={on("fan3")} />
          <Ac x={460} y={284} on={on("ac3")} />
          <Plant x={524} y={372} scale={0.8} night={g === "dark"} />
        </Room>

        <Shell day={day} />
        <Grid day={day} />
      </g>
    </svg>
  );
}
