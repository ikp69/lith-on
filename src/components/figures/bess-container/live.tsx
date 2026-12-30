"use client";

import * as React from "react";
import { asksForStillness, useInView, useLoop, useReadout } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { LEVEL_INFO, LEVELS, explodeOf, levelAt, readoutOf, type Level } from "./model";
import { FRAMES, HEIGHT, MODULE_OUT, OUT, RACK_D, WIDTH, shift, type Box } from "./view";

/** Stages per second while the figure moves between levels. */
const SPEED = 0.85;
/** Seconds the idle tour rests on each level. */
const DWELL = 0.8;
/** Seconds after a level button is used before the tour takes over again. Hovering never pauses it. */
const IDLE = 6;
/** The module is drawn in front of the rack once its back clears the rack front. */
const MODULE_CLEAR = RACK_D - 2;

const smooth = (t: number) => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
};
const scaled = (by: readonly [number, number, number], k: number) => [by[0] * k, by[1] * k, by[2] * k] as [number, number, number];

function frameAt(at: number): Box {
  const from = Math.min(FRAMES.length - 2, Math.floor(at));
  const t = smooth(at - from);
  const a = FRAMES[from];
  const b = FRAMES[from + 1];
  // Interpolate the zoom geometrically so the scale change reads evenly.
  const w = a[2] * (b[2] / a[2]) ** t;
  const h = (w * HEIGHT) / WIDTH;
  const cx = a[0] + a[2] / 2 + (b[0] + b[2] / 2 - (a[0] + a[2] / 2)) * t;
  const cy = a[1] + a[3] / 2 + (b[1] + b[3] / 2 - (a[1] + a[3] / 2)) * t;
  return [cx - w / 2, cy - h / 2, w, h];
}

export function ContainerLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const svg = React.useRef<SVGSVGElement>(null);
  const rack = React.useRef<SVGGElement>(null);
  const halo = React.useRef<SVGGElement>(null);
  const moduleNode = React.useRef<SVGGElement>(null);
  const slotIn = React.useRef<SVGGElement>(null);
  const slotOut = React.useRef<SVGGElement>(null);
  const lid = React.useRef<SVGGElement>(null);
  const cell = React.useRef<SVGGElement>(null);

  const [chosen, setChosen] = React.useState<Level>("container");
  const ready = useDrawing("/figures/bess-container.svg", anchor, svg);
  const motion = React.useRef({ at: 0, target: 0, tour: true, clock: 0, idle: 0, drawn: -1 });

  const draw = React.useCallback(
    (at: number) => {
      const e = explodeOf(at);
      rack.current?.setAttribute("transform", shift(scaled(OUT.rack, e.rack)));
      if (halo.current) {
        halo.current.style.opacity = `${e.rack}`;
        halo.current.setAttribute("transform", shift(scaled(OUT.rack, e.rack)));
      }
      moduleNode.current?.setAttribute("transform", shift(scaled(OUT.module, e.module)));
      lid.current?.setAttribute("transform", shift([OUT.lidAside[0] * e.lidAside, 0, OUT.lidUp[2] * e.lidUp]));
      cell.current?.setAttribute("transform", shift(scaled(OUT.cell, e.cell)));
      const out = e.module * MODULE_OUT > MODULE_CLEAR ? slotOut.current : slotIn.current;
      if (moduleNode.current && out && moduleNode.current.parentNode !== out) out.appendChild(moduleNode.current);
      const [x, y, w, h] = frameAt(at);
      svg.current?.setAttribute("viewBox", `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
      const level = levelAt(at);
      say(readoutOf(level));
      for (const name of ["rack", "module", "cell"] as const) {
        for (const node of svg.current?.querySelectorAll<SVGGElement>(`[data-part="${name}"] > .iso-solid`) ?? []) {
          if (name === level) node.dataset.lit = "";
          else delete node.dataset.lit;
        }
      }
    },
    [say],
  );

  const kick = useLoop((dt, calm) => {
    const m = motion.current;
    if (m.tour && !calm) {
      // Count the rest only once the parts have arrived.
      if (m.at === m.target) m.clock += dt;
      if (m.clock > DWELL) {
        m.clock = 0;
        m.target = (m.target + 1) % LEVELS.length;
        setChosen(LEVELS[m.target]);
      }
    } else if (!m.tour) {
      m.idle += dt;
      if (m.idle > IDLE && !calm) {
        m.tour = true;
        m.clock = 0;
      }
    }
    if (calm) m.at = m.target;
    else {
      const step = SPEED * dt * (m.target === 0 && m.at > 1 ? 2 : 1);
      m.at = m.at < m.target ? Math.min(m.target, m.at + step) : Math.max(m.target, m.at - step);
    }
    if (m.at !== m.drawn) {
      m.drawn = m.at;
      draw(m.at);
    }
    return !calm || m.at !== m.target;
  }, inView && ready);

  // Put the module back where React rendered it before React lets go of it.
  React.useEffect(() => {
    const node = moduleNode.current;
    const home = slotIn.current;
    return () => {
      if (node && home && node.parentNode !== home) home.appendChild(node);
    };
  }, []);

  const pick = (level: Level) => {
    const m = motion.current;
    m.target = LEVELS.indexOf(level);
    m.tour = false;
    m.idle = 0;
    setChosen(level);
    if (asksForStillness()) {
      m.at = m.target;
      m.drawn = m.at;
      draw(m.at);
    }
    kick();
  };

  const onKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const index = LEVELS.indexOf(chosen);
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(LEVELS.length - 1, index + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, index - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = LEVELS.length - 1;
    if (next < 0) return;
    event.preventDefault();
    pick(LEVELS[next]);
    const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
    buttons?.[next]?.focus();
  };

  const hold = () => {
    motion.current.tour = false;
    motion.current.idle = 0;
  };

  return (
    <div ref={anchor} className="bx-stage">
      <svg
        ref={svg}
        className="iso-svg"
        data-ready={ready ? "" : undefined}
        viewBox={FRAMES[0].map((v) => v.toFixed(2)).join(" ")}
        role="img"
        aria-label={label}
        focusable="false"
      >
        <g data-slot="ground" />
        <g data-slot="shell-back" />
        <g data-slot="interior-back" />
        <g data-slot="racks-before" />
        <g ref={halo} data-slot="halo" style={{ opacity: 0 }} />
        <g ref={rack}>
          <g data-slot="rack-below" />
          <g ref={slotIn}>
            <g ref={moduleNode}>
              <g data-slot="module-back" />
              <g data-slot="cells-behind" />
              <g ref={cell} data-slot="cell" />
              <g data-slot="cells-front" />
              <g data-slot="module-front" />
              <g ref={lid} data-slot="lid" />
            </g>
          </g>
          <g data-slot="rack-above" />
          <g ref={slotOut} />
        </g>
        <g data-slot="racks-after" />
        <g data-slot="shell-front" />
      </svg>
      <div className="bx-levels" role="group" aria-label="Show a level of the container">
        {LEVELS.map((level, index) => (
          <button
            key={level}
            type="button"
            className="bx-level"
            aria-pressed={chosen === level}
            tabIndex={chosen === level ? 0 : -1}
            onClick={() => pick(level)}
            onKeyDown={onKey}
            onFocus={hold}
          >
            <span className="bx-level-index">{`0${index + 1}`}</span>
            {LEVEL_INFO[level].name}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {LEVEL_INFO[chosen].spoken}
      </p>
    </div>
  );
}
