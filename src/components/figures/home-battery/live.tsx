"use client";

import * as React from "react";
import { asksForStillness, useInView, useLoop, useReadout } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { LEVEL_INFO, LEVELS, explodeOf, levelAt, type Level } from "./model";
import { COVER_OUT, HEIGHT, MODULES_OUT, SHELL, WIDTH, shift } from "./view";

/** The modules are drawn in front of the shell once their back clears its front. */
const MODULES_CLEAR = SHELL.y1 - SHELL.y0 - 2;

/** Steps per second while the unit opens or closes. */
const SPEED = 0.8;
/** Seconds the idle tour rests on each step. */
const DWELL = 2.6;
/** Seconds after the last touch before the tour takes over again. */
const IDLE = 6;

export function HomeBatteryLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const svg = React.useRef<SVGSVGElement>(null);
  const cover = React.useRef<SVGGElement>(null);
  const modules = React.useRef<SVGGElement>(null);
  const slotIn = React.useRef<SVGGElement>(null);
  const slotOut = React.useRef<SVGGElement>(null);
  const ready = useDrawing("/figures/home-battery.svg", anchor, svg);
  const [chosen, setChosen] = React.useState<Level>("closed");
  const motion = React.useRef({ at: 0, target: 0, tour: true, clock: 0, idle: 0, drawn: -1 });

  const draw = React.useCallback(
    (at: number) => {
      const e = explodeOf(at);
      cover.current?.setAttribute("transform", shift(COVER_OUT, e.cover));
      modules.current?.setAttribute("transform", shift(MODULES_OUT, e.modules));
      const home = e.modules * MODULES_OUT[1] > MODULES_CLEAR ? slotOut.current : slotIn.current;
      if (modules.current && home && modules.current.parentNode !== home) home.appendChild(modules.current);
      const level = levelAt(at);
      say(LEVEL_INFO[level].readout);
      const lit = level === "open" ? "bms" : level === "modules" ? "module" : "";
      for (const node of svg.current?.querySelectorAll<SVGGElement>("[data-part='bms'] > .iso-solid, [data-part='module'] > .iso-solid") ?? []) {
        if ((node.parentElement as HTMLElement | null)?.dataset.part === lit) node.dataset.lit = "";
        else delete node.dataset.lit;
      }
    },
    [say],
  );

  const kick = useLoop((dt, calm) => {
    const m = motion.current;
    if (m.tour && !calm) {
      m.clock += dt;
      if (m.clock > DWELL && m.at === m.target) {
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
      const step = SPEED * dt * (m.target === 0 ? 1.6 : 1);
      m.at = m.at < m.target ? Math.min(m.target, m.at + step) : Math.max(m.target, m.at - step);
    }
    if (m.at !== m.drawn) {
      m.drawn = m.at;
      draw(m.at);
    }
    return !calm || m.at !== m.target;
  }, inView && ready);

  // Put the modules back where React rendered them before React lets go of them.
  React.useEffect(() => {
    const node = modules.current;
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
        <g data-slot="shell" />
        <g ref={slotIn}>
          <g ref={modules} data-slot="modules" />
        </g>
        <g data-slot="shell-front" />
        <g ref={slotOut} />
        <g ref={cover} data-slot="cover" />
      </svg>
      <div className="bx-levels" role="group" aria-label="Open the home battery step by step">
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
