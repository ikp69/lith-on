"use client";

import * as React from "react";
import { pathOf, type Flat } from "@/components/iso/iso-kit";
import { asksForStillness, useInView, useLoop, useReadout } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { CUT_AT, CUTOVER, GRID_LENGTH, GRID_READOUT, MODE_LABEL, MODES, OUTAGE_LENGTH, OUTAGE_STEPS, SPOKEN_GRID, SWEEP, outageStepAt, type Mode } from "./model";
import { BAND, BAND_TAG, BAR_LIFT, CABLES, CUT_INDEX, CUT_LINE, HEIGHT, ROUTES, TRACE_POINTS, WIDTH, flat, shift, type Cable } from "./view";

/** Seconds after the last touch before the tour takes over again. */
const IDLE = 6;
/** Seconds the contactor bar takes to lift. */
const BAR_TIME = 0.25;
/** Seconds a pulse takes to run the length of its cable, and pulses per cable. */
const RUN = 1.4;
const PER_CABLE = 3;

const LENGTH: Record<Mode, number> = { grid: GRID_LENGTH, outage: OUTAGE_LENGTH };
/** What a still frame of each mode shows under reduced motion: the full trace. */
const STILL_AT: Record<Mode, number> = { grid: SWEEP, outage: OUTAGE_LENGTH - 0.1 };

interface Route {
  points: Flat[];
  lengths: number[];
  total: number;
}

function routeOf(points: Flat[]): Route {
  const lengths = points.slice(1).map((point, index) => Math.hypot(point[0] - points[index][0], point[1] - points[index][1]));
  return { points, lengths, total: lengths.reduce((sum, length) => sum + length, 0) };
}

function pointOn({ points, lengths, total }: Route, u: number): Flat {
  let left = u * total;
  for (const [index, length] of lengths.entries()) {
    if (left <= length || index === lengths.length - 1) {
      const k = length ? Math.min(1, left / length) : 0;
      const [ax, ay] = points[index];
      const [bx, by] = points[index + 1];
      return [ax + (bx - ax) * k, ay + (by - ay) * k];
    }
    left -= length;
  }
  return points[0];
}

const SCREEN_ROUTES = Object.fromEntries(CABLES.map((name) => [name, routeOf(flat(ROUTES[name]))])) as Record<Cable, Route>;
const PULSES = CABLES.flatMap((name) => Array.from({ length: PER_CABLE }, (_, index) => ({ name, offset: index / PER_CABLE })));
const BAND_D = pathOf(flat(BAND), true);
const CUT_D = pathOf(flat(CUT_LINE));
const [TAG_X, TAG_Y] = flat([BAND_TAG])[0];
const LAST = TRACE_POINTS.length - 1;

const smooth = (t: number) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};

/** Which cables carry power at time t. */
function liveCables(mode: Mode, t: number): Record<Cable, boolean> {
  const islanded = mode === "outage" && t >= CUT_AT;
  return { grid: !islanded, dc: islanded, ac: true };
}

const setFlag = (node: Element | null | undefined, name: string, on: boolean) => {
  if (!(node instanceof SVGElement || node instanceof HTMLElement)) return;
  if (on) node.dataset[name] = "";
  else delete node.dataset[name];
};

export function CutoverLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const svg = React.useRef<SVGSVGElement>(null);
  const bar = React.useRef<SVGGElement>(null);
  const pulses = React.useRef<SVGGElement>(null);
  const scope = React.useRef<SVGGElement>(null);
  const gridTrace = React.useRef<SVGPathElement>(null);
  const batteryTrace = React.useRef<SVGPathElement>(null);
  const pen = React.useRef<SVGCircleElement>(null);
  const [chosen, setChosen] = React.useState<Mode>("grid");
  const ready = useDrawing("/figures/cutover.svg", anchor, svg);
  const motion = React.useRef({ mode: "grid" as Mode, t: 0, tour: true, idle: 0 });

  const draw = React.useCallback(
    (mode: Mode, t: number, still: boolean) => {
      const root = svg.current;
      if (!root) return;
      const outage = mode === "outage";
      const islanded = outage && t >= CUT_AT;

      // The trace: grey while the grid supplies the load, Lith-On blue once the battery does.
      const head = Math.round(Math.min(1, t / SWEEP) * LAST);
      const greyEnd = outage ? Math.min(head, CUT_INDEX) : head;
      gridTrace.current?.setAttribute("d", greyEnd > 0 ? pathOf(TRACE_POINTS.slice(0, greyEnd + 1)) : "");
      batteryTrace.current?.setAttribute("d", outage && head > CUT_INDEX ? pathOf(TRACE_POINTS.slice(CUT_INDEX, head + 1)) : "");
      const [px, py] = TRACE_POINTS[head];
      pen.current?.setAttribute("cx", px.toFixed(1));
      pen.current?.setAttribute("cy", py.toFixed(1));
      setFlag(pen.current, "battery", islanded);
      setFlag(pen.current, "hidden", still || head >= LAST);
      setFlag(scope.current, "cut", islanded);

      // The grid lamp and feed go dark, the contactor opens, the battery and PCS take over.
      for (const node of root.querySelectorAll<SVGGElement>("[data-part='led-grid']")) setFlag(node, "fault", islanded);
      for (const node of root.querySelectorAll<SVGGElement>("[data-part='cable-grid'], [data-part='feed']")) setFlag(node, "dead", islanded);
      for (const node of root.querySelectorAll<SVGGElement>("[data-part='led-battery'], [data-part='led-pcs-1']")) setFlag(node, "active", islanded);
      const open = outage ? smooth((t - CUT_AT) / BAR_TIME) : 0;
      bar.current?.setAttribute("transform", shift([0, 0, BAR_LIFT * open]));

      // Power pulses along the cables that carry it.
      const carrying = liveCables(mode, t);
      const dots = pulses.current?.children ?? [];
      for (const [index, item] of PULSES.entries()) {
        const dot = dots[index] as SVGCircleElement | undefined;
        if (!dot) continue;
        if (still || !carrying[item.name]) {
          dot.style.opacity = "0";
          continue;
        }
        const u = (t / RUN + item.offset) % 1;
        const [x, y] = pointOn(SCREEN_ROUTES[item.name], u);
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));
        setFlag(dot, "battery", item.name === "dc" || (item.name === "ac" && islanded));
        dot.style.opacity = `${Math.min(1, u * 8, (1 - u) * 8)}`;
      }

      say(outage ? OUTAGE_STEPS[outageStepAt(t)].readout : GRID_READOUT);
    },
    [say],
  );

  const kick = useLoop((dt, calm) => {
    const m = motion.current;
    if (calm) {
      draw(m.mode, STILL_AT[m.mode], true);
      return false;
    }
    m.t += dt;
    if (!m.tour) {
      m.idle += dt;
      if (m.idle > IDLE) m.tour = true;
    }
    if (m.t > LENGTH[m.mode]) {
      m.t = 0;
      if (m.tour) {
        m.mode = m.mode === "grid" ? "outage" : "grid";
        setChosen(m.mode);
      }
    }
    draw(m.mode, m.t, false);
    return true;
  }, inView && ready);

  const pick = (mode: Mode) => {
    const m = motion.current;
    m.mode = mode;
    m.t = 0;
    m.tour = false;
    m.idle = 0;
    setChosen(mode);
    if (asksForStillness()) draw(mode, STILL_AT[mode], true);
    kick();
  };

  const onKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const index = MODES.indexOf(chosen);
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(MODES.length - 1, index + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, index - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = MODES.length - 1;
    if (next < 0) return;
    event.preventDefault();
    pick(MODES[next]);
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  };

  const hold = () => {
    motion.current.tour = false;
    motion.current.idle = 0;
  };

  return (
    <div ref={anchor} className="bx-stage" onPointerEnter={hold} onPointerMove={hold}>
      <svg ref={svg} className="iso-svg" data-ready={ready ? "" : undefined} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label} focusable="false">
        <g data-slot="ground" />
        <g data-slot="board" />
        <g ref={scope} className="co-scope">
          <path className="co-band" d={BAND_D} />
          <path className="co-cut" d={CUT_D} />
          <path ref={gridTrace} className="co-trace" />
          <path ref={batteryTrace} className="co-trace" data-battery="" />
          <text className="co-tag" x={TAG_X} y={TAG_Y}>
            {CUTOVER}
          </text>
          <circle ref={pen} className="co-pen" r="2.4" />
        </g>
        <g data-slot="kiosk" />
        <g data-slot="pcs" />
        <g data-slot="contactor" />
        <g ref={bar} data-slot="bar" />
        <g data-slot="battery" />
        <g data-slot="load" />
        <g data-slot="cables" />
        <g ref={pulses} className="co-pulses">
          {PULSES.map((item) => (
            <circle key={`${item.name}-${item.offset}`} r="2.4" style={{ opacity: 0 }} />
          ))}
        </g>
      </svg>
      <div className="bx-levels" role="group" aria-label="Show the site with the grid on or failing">
        {MODES.map((mode, index) => (
          <button
            key={mode}
            type="button"
            className="bx-level"
            aria-pressed={chosen === mode}
            tabIndex={chosen === mode ? 0 : -1}
            onClick={() => pick(mode)}
            onKeyDown={onKey}
            onFocus={hold}
          >
            <span className="bx-level-index">{`0${index + 1}`}</span>
            {MODE_LABEL[mode]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {chosen === "grid" ? SPOKEN_GRID : OUTAGE_STEPS.map((step) => step.spoken).join(" ")}
      </p>
    </div>
  );
}
