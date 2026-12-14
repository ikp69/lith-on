"use client";

import * as React from "react";
import type { Flat } from "@/components/iso/iso-kit";
import { useInView, useLoop, useReadout } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { MODE_LABEL, MODE_LENGTH, MODES, READOUT, SPOKEN, type Mode } from "./model";
import { HEIGHT, ION_LANES, WIDTH, WIRE_LOW, WIRE_TOP, flat, ionPath } from "./view";

/** Seconds an ion takes to cross from one electrode to the other. */
const CROSSING = 1.8;
/** Seconds after the last touch before the tour takes over again. */
const IDLE = 6;
const ELECTRONS = 5;
/** Seconds an electron takes to go round the outside circuit. */
const LAP = 2.6;

const lengthsOf = (route: Flat[]) => route.slice(1).map((point, index) => Math.hypot(point[0] - route[index][0], point[1] - route[index][1]));

function pointOn(route: Flat[], u: number): Flat {
  const lengths = lengthsOf(route);
  let left = u * lengths.reduce((sum, length) => sum + length, 0);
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

/** Screen routes per mode. Charging: ions cathode → anode, electrons round the circuit cathode → anode. */
const IONS: Record<Mode, Flat[][]> = {
  charge: ION_LANES.map((lane) => flat(ionPath(lane, "charge"))),
  discharge: ION_LANES.map((lane) => flat(ionPath(lane, "discharge"))),
};
const ANODE_TO_CATHODE = flat([...WIRE_TOP, ...WIRE_LOW]);
const CIRCUIT: Record<Mode, Flat[]> = { charge: [...ANODE_TO_CATHODE].reverse(), discharge: ANODE_TO_CATHODE };

const fade = (u: number) => Math.max(0, Math.min(1, u * 6, (1 - u) * 5));

export function CellLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const svg = React.useRef<SVGSVGElement>(null);
  const ions = React.useRef<SVGGElement>(null);
  const electrons = React.useRef<SVGGElement>(null);
  const ready = useDrawing("/figures/lfp-cell.svg", anchor, svg);
  const [chosen, setChosen] = React.useState<Mode>("charge");
  const motion = React.useRef({ mode: "charge" as Mode, t: 0, clock: 0, tour: true, idle: 0 });

  const draw = React.useCallback(
    (mode: Mode, t: number) => {
      const ionDots = ions.current?.children ?? [];
      for (let index = 0; index < ionDots.length; index++) {
        const dot = ionDots[index] as SVGCircleElement;
        const u = (t / CROSSING + index * 0.37) % 1;
        const [x, y] = pointOn(IONS[mode][index], u);
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));
        dot.style.opacity = `${fade(u)}`;
      }
      const electronDots = electrons.current?.children ?? [];
      for (let index = 0; index < electronDots.length; index++) {
        const dot = electronDots[index] as SVGCircleElement;
        const u = (t / LAP + index / ELECTRONS) % 1;
        const [x, y] = pointOn(CIRCUIT[mode], u);
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));
        dot.style.opacity = `${fade(u)}`;
      }
      if (svg.current) svg.current.dataset.mode = mode;
      say(READOUT[mode]);
    },
    [say],
  );

  const kick = useLoop((dt, calm) => {
    const m = motion.current;
    if (calm) {
      draw(m.mode, CROSSING * 0.45);
      return false;
    }
    m.t += dt;
    if (m.tour) {
      m.clock += dt;
      if (m.clock > MODE_LENGTH) {
        m.clock = 0;
        m.mode = m.mode === "charge" ? "discharge" : "charge";
        setChosen(m.mode);
      }
    } else {
      m.idle += dt;
      if (m.idle > IDLE) {
        m.tour = true;
        m.clock = 0;
      }
    }
    draw(m.mode, m.t);
    return true;
  }, inView && ready);

  const hold = () => {
    motion.current.tour = false;
    motion.current.idle = 0;
  };

  const pick = (mode: Mode) => {
    motion.current.mode = mode;
    hold();
    setChosen(mode);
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

  return (
    <div ref={anchor} className="bx-stage" onPointerEnter={hold} onPointerMove={hold}>
      <svg ref={svg} className="iso-svg" data-ready={ready ? "" : undefined} data-mode="charge" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label} focusable="false">
        <g data-slot="ground" />
        <g data-slot="stack" />
        <g data-slot="circuit" />
        <g ref={ions} className="lc-ions">
          {ION_LANES.map(([x, y]) => (
            <circle key={`ion-${x}-${y}`} r="3.2" style={{ opacity: 0 }} />
          ))}
        </g>
        <g ref={electrons} className="lc-electrons">
          {Array.from({ length: ELECTRONS }, (_, index) => (
            <circle key={`electron-${index + 1}`} r="2" style={{ opacity: 0 }} />
          ))}
        </g>
      </svg>
      <div className="bx-levels" role="group" aria-label="Show the cell charging or discharging">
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
        {SPOKEN[chosen]}
      </p>
    </div>
  );
}
