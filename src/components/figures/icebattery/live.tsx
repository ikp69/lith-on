"use client";

import * as React from "react";
import { useInView, useReadout, useStillness } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { MODE_LABEL, MODES, READOUT, SPOKEN, type Mode } from "./model";
import { HEIGHT, WIDTH } from "./view";

/** Seconds the idle tour rests on each state. */
const DWELL = 4.5;
/** Seconds after a level button is used before the tour takes over again. Hovering never pauses it. */
const IDLE = 6;

export function ShieldLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const still = useStillness();
  const svg = React.useRef<SVGSVGElement>(null);
  const ready = useDrawing("/figures/icebattery.svg", anchor, svg);
  const [mode, setMode] = React.useState<Mode>("bare");
  const [held, setHeld] = React.useState(false);

  React.useEffect(() => {
    say(READOUT[mode]);
  }, [mode, say]);

  // Idle tour: alternate the two states while the figure is on screen and nobody is using it.
  React.useEffect(() => {
    if (!(inView && ready) || held || still) return;
    const timer = window.setInterval(() => setMode((current) => (current === "bare" ? "coated" : "bare")), DWELL * 1000);
    return () => window.clearInterval(timer);
  }, [inView, ready, held, still]);

  // Hand control back to the tour a while after the last touch.
  React.useEffect(() => {
    if (!held) return;
    const timer = window.setTimeout(() => setHeld(false), IDLE * 1000);
    return () => window.clearTimeout(timer);
  }, [held]);

  const hold = () => setHeld(true);

  const pick = (next: Mode) => {
    setMode(next);
    hold();
  };

  const onKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const index = MODES.indexOf(mode);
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
    <div ref={anchor} className="bx-stage ib-stage" data-mode={mode} data-running={inView ? "" : undefined}>
      <svg ref={svg} className="iso-svg" data-ready={ready ? "" : undefined} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label} focusable="false">
        <g data-slot="ground" />
        <g data-slot="shell-back" />
        <g data-slot="interior" />
        <g data-slot="shell-front" />
        <g data-slot="light" />
      </svg>
      <div className="bx-levels" role="group" aria-label="Show the cabinet with or without the coating">
        {MODES.map((item, index) => (
          <button
            key={item}
            type="button"
            className="bx-level"
            aria-pressed={mode === item}
            tabIndex={mode === item ? 0 : -1}
            onClick={() => pick(item)}
            onKeyDown={onKey}
            onFocus={hold}
          >
            <span className="bx-level-index">{`0${index + 1}`}</span>
            {MODE_LABEL[item]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {SPOKEN[mode]}
      </p>
    </div>
  );
}
