"use client";

import * as React from "react";
import type { Flat } from "@/components/iso/iso-kit";
import { asksForStillness, useInView, useLoop, useReadout } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { EMS_OUT, FAULT_LENGTH, FAULT_STEPS, HOT_MODULE, MODE_LABEL, MODES, PCS_OUT, SPOKEN_WATCH, WATCH_LENGTH, WATCH_READOUT, faultStepAt, type Mode } from "./model";
import { ANTENNA_TIP, BAR_LIFT, HEIGHT, OUTPUT_COUNT, ROUTES, WIDTH, flat, shift } from "./view";

/** Seconds after the last touch before the tour takes over again. */
const IDLE = 6;
/** Seconds the contactor bar takes to lift. */
const BAR_TIME = 0.35;
const MODULES = [0, 1, 2, 3];
const OUTPUTS = Array.from({ length: OUTPUT_COUNT }, (_, index) => index);

/** A pulse: a dot that runs along a screen route between two times. */
interface Track {
  route: Flat[];
  lengths: number[];
  total: number;
  from: number;
  span: number;
  fault: boolean;
}

function track(points: Flat[], from: number, span: number, fault = false): Track {
  const lengths = points.slice(1).map((point, index) => Math.hypot(point[0] - points[index][0], point[1] - points[index][1]));
  return { route: points, lengths, total: lengths.reduce((sum, length) => sum + length, 0), from, span, fault };
}

function pointOn({ route, lengths, total }: Track, u: number): Flat {
  let left = u * total;
  for (const [index, length] of lengths.entries()) {
    if (left <= length || index === lengths.length - 1) {
      const k = length ? Math.min(1, left / length) : 0;
      const [ax, ay] = route[index];
      const [bx, by] = route[index + 1];
      return [ax + (bx - ax) * k, ay + (by - ay) * k];
    }
    left -= length;
  }
  return route[0];
}

const upRack = (index: number) => flat([...ROUTES.drop(index), ...ROUTES.duct(index), ...ROUTES.intoBcu]);
const LINK = flat(ROUTES.link);
const TO_EMS = flat(ROUTES.ems(EMS_OUT));
const UPLINK = flat(ROUTES.uplink);
/** When the uplink waves leave the antenna, in each mode. */
const UPLINK_AT: Record<Mode, number> = { watch: 4.85, fault: 4.05 };
const [TIP_X, TIP_Y] = flat([ANTENNA_TIP])[0];
/** Three arcs opening upward from the antenna tip, in screen space. */
const WAVES = [5, 9, 13].map((r) => {
  const a0 = (-140 * Math.PI) / 180;
  const a1 = (-40 * Math.PI) / 180;
  const p = (a: number) => `${(TIP_X + r * Math.cos(a)).toFixed(1)} ${(TIP_Y + r * Math.sin(a)).toFixed(1)}`;
  return `M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}`;
});

const TRACKS: Record<Mode, Track[]> = {
  watch: [
    ...MODULES.map((index) => track(upRack(index), 0.2 + index * 0.18, 1.3)),
    track(LINK, 1.9, 1),
    ...OUTPUTS.map((index) => track(flat(ROUTES.output(index)), 3 + index * 0.1, 0.9)),
    track(TO_EMS, 4.2, 0.3),
    track(UPLINK, 4.5, 0.35),
  ],
  fault: [
    track(upRack(HOT_MODULE), 0.15, 1.05, true),
    track(LINK, 1.6, 0.95, true),
    ...[PCS_OUT, EMS_OUT].map((index) => track(flat(ROUTES.output(index)), 2.6, 0.9, true)),
    track(TO_EMS, 3.5, 0.3, true),
    track(UPLINK, 3.8, 0.3, true),
  ],
};
const POOL = Math.max(...MODES.map((mode) => TRACKS[mode].length));
const LENGTH: Record<Mode, number> = { watch: WATCH_LENGTH, fault: FAULT_LENGTH };
/** What a still frame of each mode shows under reduced motion: the fault after it has played out. */
const STILL_AT: Record<Mode, number> = { watch: 0, fault: 4.2 };

const smooth = (t: number) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};

/** Which LEDs show a fault at time t of the fault story. */
function faultsAt(t: number) {
  return {
    [`led-bmu-${HOT_MODULE}`]: t >= 0.1,
    "led-bcu": t >= 1.15,
    "led-bau-0": t >= 2.5,
    [`led-out-${PCS_OUT}`]: t >= 2.6,
    [`led-out-${EMS_OUT}`]: t >= 2.6,
    "led-ems": t >= 3.8,
  } as Record<string, boolean>;
}

export function ChainLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const svg = React.useRef<SVGSVGElement>(null);
  const bar = React.useRef<SVGGElement>(null);
  const pulses = React.useRef<SVGGElement>(null);
  const waves = React.useRef<SVGGElement>(null);
  const [chosen, setChosen] = React.useState<Mode>("watch");
  const ready = useDrawing("/figures/bms-chain.svg", anchor, svg);
  const motion = React.useRef({ mode: "watch" as Mode, t: 0, tour: true, idle: 0 });

  const draw = React.useCallback(
    (mode: Mode, t: number, still: boolean) => {
      const root = svg.current;
      if (!root) return;
      const fault = mode === "fault";
      const faults = fault ? faultsAt(t) : {};
      for (const node of root.querySelectorAll<SVGGElement>("[data-part^='led-']")) {
        const on = faults[node.dataset.part ?? ""] === true;
        if (on) node.dataset.state = "fault";
        else delete node.dataset.state;
      }
      const open = fault ? smooth((t - 1.3) / BAR_TIME) : 0;
      bar.current?.setAttribute("transform", shift([0, 0, BAR_LIFT * open]));
      const lit = bar.current?.querySelector<SVGGElement>(".iso-solid");
      if (lit) {
        if (open > 0.5) lit.dataset.lit = "";
        else delete lit.dataset.lit;
      }
      const dots = pulses.current?.children ?? [];
      const list = TRACKS[mode];
      for (let index = 0; index < dots.length; index++) {
        const dot = dots[index] as SVGCircleElement;
        const item = list[index];
        const u = item ? (t - item.from) / item.span : -1;
        if (still || !item || u < 0 || u > 1) {
          dot.style.opacity = "0";
          continue;
        }
        const [x, y] = pointOn(item, u);
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));
        if (item.fault) dot.dataset.fault = "";
        else delete dot.dataset.fault;
        dot.style.opacity = `${Math.min(1, u * 8, (1 - u) * 8)}`;
      }
      // Uplink waves to cloud SCADA: they ripple out from the antenna tip after the EMS has the data.
      const since = t - UPLINK_AT[mode];
      const arcs = waves.current?.children ?? [];
      for (let index = 0; index < arcs.length; index++) {
        const arc = arcs[index] as SVGPathElement;
        const u = (since - index * 0.18) / 0.9;
        arc.style.opacity = still || u < 0 || u > 1 ? "0" : `${Math.sin(u * Math.PI).toFixed(2)}`;
        if (fault) arc.dataset.fault = "";
        else delete arc.dataset.fault;
      }
      say(fault ? FAULT_STEPS[faultStepAt(t)].readout : WATCH_READOUT);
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
        m.mode = m.mode === "watch" ? "fault" : "watch";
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
        <g data-slot="rack" />
        <g data-slot="harness" />
        <g data-slot="contactor" />
        <g ref={bar} data-slot="bar" />
        <g data-slot="bau" />
        <g data-slot="ems" />
        <g data-slot="outputs" />
        <g data-slot="link" />
        <g ref={waves} className="bc-waves">
          {WAVES.map((d) => (
            <path key={d} d={d} style={{ opacity: 0 }} />
          ))}
        </g>
        <g ref={pulses} className="bc-pulses">
          {Array.from({ length: POOL }, (_, index) => (
            <circle key={`pulse-${index + 1}`} r="2.6" style={{ opacity: 0 }} />
          ))}
        </g>
      </svg>
      <div className="bx-levels" role="group" aria-label="Show the BMS in a state">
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
        {chosen === "watch" ? SPOKEN_WATCH : FAULT_STEPS.map((step) => step.spoken).join(" ")}
      </p>
    </div>
  );
}
