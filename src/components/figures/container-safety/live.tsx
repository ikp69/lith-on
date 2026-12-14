"use client";

import * as React from "react";
import { useInView, useReadout, useStillness } from "@/components/iso/react/live";
import { useDrawing } from "../use-drawing";
import { DWELL, MODE_LABEL, MODES, READOUT, SPOKEN, type Mode } from "./model";
import { HEIGHT, PANEL_LIFT, WIDTH, shift } from "./view";

/** Seconds after the last touch before the tour takes over again. */
const IDLE = 6;
const [LIFT_X, LIFT_Y] = shift([0, 0, PANEL_LIFT]);
const LIFT = { "--cs-lift-x": `${LIFT_X.toFixed(1)}px`, "--cs-lift-y": `${LIFT_Y.toFixed(1)}px` } as React.CSSProperties;

export function SafetyLive({ label }: { label: string }) {
  const { anchor, say } = useReadout<HTMLDivElement>();
  const inView = useInView(anchor);
  const still = useStillness();
  const svg = React.useRef<SVGSVGElement>(null);
  const ready = useDrawing("/figures/container-safety.svg", anchor, svg);
  const [mode, setMode] = React.useState<Mode>("normal");
  const [held, setHeld] = React.useState(false);

  React.useEffect(() => {
    say(READOUT[mode]);
  }, [mode, say]);

  React.useEffect(() => {
    if (!(inView && ready) || held || still) return;
    const timer = window.setInterval(() => setMode((current) => MODES[(MODES.indexOf(current) + 1) % MODES.length]), DWELL * 1000);
    return () => window.clearInterval(timer);
  }, [inView, ready, held, still]);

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
    <div ref={anchor} className="bx-stage cs-stage" data-mode={mode} data-running={inView ? "" : undefined} style={LIFT} onPointerEnter={hold}>
      <svg ref={svg} className="iso-svg" data-ready={ready ? "" : undefined} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label} focusable="false">
        <g data-slot="ground" />
        <g data-slot="shell-back" />
        <g data-slot="interior" />
        <g data-slot="flows" />
        <g data-slot="shell-front" />
        <g data-slot="panels" className="cs-panels" />
        <g data-slot="top" />
      </svg>
      <div className="bx-levels" role="group" aria-label="Show a state of the container's safety systems">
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
