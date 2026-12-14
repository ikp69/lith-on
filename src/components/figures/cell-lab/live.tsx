"use client";

import { Crosshair, Pause, Play, RotateCcw, Zap } from "lucide-react";
import * as React from "react";
import { asksForStillness, useInView, useLoop } from "@/components/iso/react/live";
import { createEngine, type Engine } from "./engine";
import { type Mode, PARTS, PART_ORDER, PART_SHORT, type PartKey, SITES, START_ANODE, START_CATHODE, STATUS, restingVolts } from "./model";
import {
  ALUMINIUM,
  ANODE,
  ANODE_COLUMNS,
  BOTTOM,
  BOX,
  CATHODE,
  CATHODE_COLUMNS,
  CHART_H,
  CHART_LEFT,
  CHART_RIGHT,
  CHART_TOP,
  CHART_W,
  COPPER,
  ELECTROLYTE,
  HEIGHT,
  SEPARATOR,
  SHEETS,
  SITE_ROWS,
  TOP,
  VOLT_TICKS,
  WIDTH,
  WIRE,
  chartX,
  chartY,
} from "./view";

const RESTING_CURVE = Array.from({ length: 51 }, (_, index) => {
  const soc = index / 50;
  return `${index ? "L" : "M"}${chartX(soc).toFixed(1)} ${chartY(restingVolts(soc)).toFixed(1)}`;
}).join(" ");
const WIRE_PATH = `M${WIRE.map(([x, y]) => `${x} ${y}`).join(" L")}`;
const BODY_H = BOTTOM - TOP;

const sitesOf = (columns: number[]) => SITE_ROWS.flatMap((y) => columns.map((x) => ({ x, y })));
const ANODE_SITES = sitesOf(ANODE_COLUMNS);
const CATHODE_SITES = sitesOf(CATHODE_COLUMNS);

const MODE_BUTTONS: { mode: Mode; label: string; Icon: typeof Play }[] = [
  { mode: "discharge", label: "Discharge", Icon: Play },
  { mode: "paused", label: "Pause", Icon: Pause },
  { mode: "charge", label: "Charge", Icon: Zap },
];

/** A labelled leader from the cell body down to a caption. */
function Callout({ x, row, text, anchor = "middle", part, onPick }: { x: number; row: 1 | 2; text: string; anchor?: "start" | "middle" | "end"; part: PartKey; onPick: (part: PartKey) => void }) {
  const y = row === 1 ? 398 : 422;
  const nudge = { start: -6, middle: 0, end: 6 }[anchor];
  return (
    <g className="cl-callout" data-info={part} onClick={() => onPick(part)}>
      <line x1={x} y1={BOTTOM + 3} x2={x} y2={y - 13} />
      <circle cx={x} cy={BOTTOM + 3} r={2} />
      <text x={x + nudge} y={y} textAnchor={anchor}>
        {text}
      </text>
    </g>
  );
}

/** A region of the drawing that opens its part's story when tapped. Keyboard users get the same stories from the part list. */
function Region({ part, onPick, children }: { part: PartKey; onPick: (part: PartKey) => void; children: React.ReactNode }) {
  return (
    <g data-info={part} onClick={() => onPick(part)}>
      {children}
    </g>
  );
}

export function CellLabLive() {
  const stage = React.useRef<HTMLDivElement>(null);
  const inView = useInView(stage);
  const panelId = React.useId();

  const anodeSites = React.useRef<SVGGElement>(null);
  const cathodeSites = React.useRef<SVGGElement>(null);
  const plated = React.useRef<SVGGElement>(null);
  const ions = React.useRef<SVGGElement>(null);
  const electrons = React.useRef<SVGGElement>(null);
  const volts = React.useRef<HTMLSpanElement>(null);
  const curveDot = React.useRef<SVGCircleElement>(null);
  const chargeArea = React.useRef<SVGPathElement>(null);
  const dischargeArea = React.useRef<SVGPathElement>(null);
  const trace = React.useRef<SVGPolylineElement>(null);
  const traceDot = React.useRef<SVGCircleElement>(null);
  const bands = React.useRef<SVGGElement>(null);
  const events = React.useRef<SVGGElement>(null);

  const engine = React.useRef<Engine | null>(null);
  const [mode, setMode] = React.useState<Mode>("discharge");
  const [flow, setFlow] = React.useState<"discharge" | "charge">("discharge");
  const [speed, setSpeed] = React.useState(1);
  const [rate, setRate] = React.useState(1);
  const [docked, setDocked] = React.useState(START_ANODE);
  const [stalled, setStalled] = React.useState(false);
  const [status, setStatus] = React.useState<string>(STATUS.discharge);
  const [info, setInfo] = React.useState<PartKey | null>(null);

  React.useEffect(() => {
    const parts = [anodeSites, cathodeSites, plated, ions, electrons, volts, curveDot, chargeArea, dischargeArea, trace, traceDot, bands, events].map((ref) => ref.current);
    if (parts.some((part) => !part)) return;
    const [a, c, p, i, e, v, cd, ca, da, t, td, b, ev] = parts as [SVGGElement, SVGGElement, SVGGElement, SVGGElement, SVGGElement, HTMLSpanElement, SVGCircleElement, SVGPathElement, SVGPathElement, SVGPolylineElement, SVGCircleElement, SVGGElement, SVGGElement];
    const built = createEngine(
      { anodeSites: a, cathodeSites: c, plated: p, ions: i, electrons: e, volts: v, curveDot: cd, chargeArea: ca, dischargeArea: da, trace: t, traceDot: td, bands: b, events: ev },
      {
        status: setStatus,
        docked: setDocked,
        stalled: setStalled,
        mode: (next) => {
          setMode(next);
          if (next !== "paused") setFlow(next);
        },
      },
    );
    engine.current = built;
    // Reduced motion: start paused, as BESS.engineer's visual does; the buttons still run it.
    const first = requestAnimationFrame(() => {
      if (asksForStillness()) built.pick("paused");
    });
    return () => {
      cancelAnimationFrame(first);
      built.dispose();
      engine.current = null;
    };
  }, []);

  useLoop((dt) => {
    engine.current?.step(dt);
    return true;
  }, inView);

  const pick = (next: Mode) => engine.current?.pick(next);
  const openPart = (part: PartKey) => setInfo((open) => (open === part ? null : part));
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && info) {
      event.stopPropagation();
      setInfo(null);
    }
  };

  const discharging = flow === "discharge";
  const story = info ? PARTS[info] : null;
  const socPercent = Math.round((docked / SITES) * 100);

  return (
    <div ref={stage} className="cl-stage" onKeyDown={onKeyDown}>
      <div className="cl-bar" role="group" aria-label="Run the cell">
        {MODE_BUTTONS.map(({ mode: value, label, Icon }) => (
          <button key={value} type="button" className="bx-level" data-tone={value} aria-pressed={mode === value} onClick={() => pick(value)}>
            <Icon size={14} aria-hidden="true" />
            {label}
          </button>
        ))}
        <button type="button" className="bx-level" onClick={() => engine.current?.follow()}>
          <Crosshair size={14} aria-hidden="true" />
          Follow one ion
        </button>
        <button type="button" className="bx-level" onClick={() => engine.current?.reset()}>
          <RotateCcw size={14} aria-hidden="true" />
          Reset cell
        </button>
      </div>

      <div className="cl-readouts">
        <label className="cl-slider">
          <span className="cl-label">Speed</span>
          <input
            type="range"
            min={0.25}
            max={2}
            step={0.25}
            value={speed}
            onChange={(event) => {
              const value = Number(event.target.value);
              setSpeed(value);
              engine.current?.setSpeed(value);
            }}
          />
          <span className="cl-value">{speed}×</span>
        </label>
        <label className="cl-slider">
          <span className="cl-label">Charge rate</span>
          <input
            type="range"
            min={1}
            max={4}
            step={0.5}
            value={rate}
            onChange={(event) => {
              const value = Number(event.target.value);
              setRate(value);
              engine.current?.setRate(value);
            }}
          />
          <span className="cl-value">{rate} C</span>
        </label>
        <span className="cl-spacer" />
        <span className="cl-meter-group">
          <span className="cl-label">Voltage</span>
          <span ref={volts} className="cl-value cl-volts">
            {`${restingVolts(START_ANODE / SITES).toFixed(2)} V`}
          </span>
        </span>
        <span className="cl-meter-group">
          <span className="cl-label">State of charge</span>
          <span className="cl-meter" aria-hidden="true">
            {Array.from({ length: SITES }, (_, index) => (
              <span key={`bar-${index + 1}`} data-on={index < docked ? "" : undefined} />
            ))}
          </span>
          <span className="cl-value">{socPercent}%</span>
        </span>
      </div>

      <div className="cl-drawing">
        {story ? (
          <div id={panelId} className="cl-info" role="dialog" aria-label={story.title}>
            <button type="button" className="cl-close" aria-label="Close" onClick={() => setInfo(null)}>
              ×
            </button>
            <h3>{story.title}</h3>
            <p>{story.body}</p>
          </div>
        ) : null}
        <svg
          className="cl-svg"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label="Cross-section of a typical LFP cell: copper current collector and graphite anode on the left, electrolyte with a separator in the middle, LFP cathode and aluminium current collector on the right, and a wire over the top through the load or charger. Lithium ions cross the electrolyte while electrons take the wire."
          data-flow={flow}
        >
          <title>Inside a typical LFP cell</title>
          {/* External circuit */}
          <Region part="circuit" onPick={openPart}>
            <path d={WIRE_PATH} className="cl-wire" />
            <path d={WIRE_PATH} className="cl-hit" />
          </Region>
          <Region part={discharging ? "circuit" : "charger"} onPick={openPart}>
            <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx={6} className="cl-box" />
            <circle cx={BOX.x + 14} cy={BOX.y + BOX.h / 2} r={4} className="cl-led" />
            <text x={BOX.x + BOX.w / 2 + 6} y={BOX.y + BOX.h / 2 + 4} textAnchor="middle" className="cl-box-text">
              {discharging ? "Load" : "Charger"}
            </text>
          </Region>
          <text x={BOX.x + BOX.w / 2} y={BOX.y - 12} textAnchor="middle" className="cl-note">
            {discharging ? "Your device (the load)" : "External charger"}
          </text>
          <text x={WIRE[0][0] - 18} y={116} textAnchor="middle" className="cl-sign-text">
            −
          </text>
          <text x={WIRE[3][0] + 18} y={116} textAnchor="middle" className="cl-sign-text">
            +
          </text>
          <text x={360} y={114} textAnchor="middle" className="cl-note cl-strong">
            ≈ 3.2 V
          </text>
          <text x={360} y={130} textAnchor="middle" className="cl-tiny">
            {discharging ? "electrons: − → load → +" : "electrons: + → charger → −"}
          </text>

          {/* Half-reactions above each electrode */}
          <text x={ANODE.x + ANODE.w / 2} y={TOP - 10} textAnchor="middle" className="cl-eq">
            {discharging ? "Li → Li⁺ + e⁻ (releasing)" : "Li⁺ + e⁻ → Li (storing)"}
          </text>
          <text x={CATHODE.x + CATHODE.w / 2} y={TOP - 10} textAnchor="middle" className="cl-eq">
            {discharging ? "Li⁺ + e⁻ → Li (storing)" : "Li → Li⁺ + e⁻ (releasing)"}
          </text>

          {/* Cell body */}
          <Region part="electrolyte" onPick={openPart}>
            <rect x={ELECTROLYTE.x} y={TOP} width={ELECTROLYTE.w} height={BODY_H} className="cl-electrolyte" />
          </Region>
          <Region part="anode" onPick={openPart}>
            <rect x={ANODE.x} y={TOP} width={ANODE.w} height={BODY_H} className="cl-anode" />
            {SHEETS.map((y) => (
              <line key={`sheet-${y}`} x1={ANODE.x + 8} y1={y} x2={ANODE.x + ANODE.w - 8} y2={y} className="cl-graphite" />
            ))}
          </Region>
          <Region part="cathode" onPick={openPart}>
            <rect x={CATHODE.x} y={TOP} width={CATHODE.w} height={BODY_H} className="cl-cathode" />
            {SHEETS.map((y) => (
              <path
                key={`lattice-${y}`}
                d={`M${CATHODE.x + 8} ${y} ${Array.from({ length: 11 }, (_, index) => `L${CATHODE.x + 8 + (index + 0.5) * 14} ${y + (index % 2 ? 3 : -3)}`).join(" ")} L${CATHODE.x + CATHODE.w - 8} ${y}`}
                className="cl-lattice"
              />
            ))}
          </Region>
          <Region part="separator" onPick={openPart}>
            <rect x={SEPARATOR.x} y={TOP} width={SEPARATOR.w} height={BODY_H} className="cl-separator" />
            <line x1={SEPARATOR.x} y1={TOP + 4} x2={SEPARATOR.x} y2={BOTTOM - 4} className="cl-pores" />
            <line x1={SEPARATOR.x + SEPARATOR.w} y1={TOP + 4} x2={SEPARATOR.x + SEPARATOR.w} y2={BOTTOM - 4} className="cl-pores" />
          </Region>
          <Region part="collector" onPick={openPart}>
            <rect x={COPPER.x} y={TOP} width={COPPER.w} height={BODY_H} className="cl-copper" />
            <rect x={ALUMINIUM.x} y={TOP} width={ALUMINIUM.w} height={BODY_H} className="cl-aluminium" />
          </Region>

          {/* Docking sites: filled = docked lithium */}
          <Region part="dock" onPick={openPart}>
            <g ref={anodeSites}>
              {ANODE_SITES.map(({ x, y }, index) => (
                <circle key={`a-${x}-${y}`} cx={x} cy={y} r={6.5} className="cl-site" data-full={index < START_ANODE ? "true" : "false"} />
              ))}
            </g>
            <g ref={cathodeSites}>
              {CATHODE_SITES.map(({ x, y }, index) => (
                <circle key={`c-${x}-${y}`} cx={x} cy={y} r={6.5} className="cl-site" data-full={index < START_CATHODE ? "true" : "false"} />
              ))}
            </g>
          </Region>
          <Region part="plate" onPick={openPart}>
            <g ref={plated} />
          </Region>

          {/* Moving charges */}
          <g ref={electrons} className="cl-flows" />
          <g ref={ions} className="cl-flows" />

          {/* Labels */}
          <Callout x={ANODE.x + ANODE.w / 2} row={1} text="Graphite anode (−)" part="anode" onPick={openPart} />
          <Callout x={SEPARATOR.x + SEPARATOR.w / 2} row={1} text="Separator" part="separator" onPick={openPart} />
          <Callout x={CATHODE.x + CATHODE.w / 2} row={1} text="LFP cathode (+)" part="cathode" onPick={openPart} />
          <Callout x={COPPER.x + COPPER.w / 2} row={2} anchor="start" text="Copper current collector" part="collector" onPick={openPart} />
          <Callout x={ELECTROLYTE.x + 50} row={2} text="Electrolyte" part="electrolyte" onPick={openPart} />
          <Callout x={ALUMINIUM.x + ALUMINIUM.w / 2} row={2} anchor="end" text="Aluminium current collector" part="collector" onPick={openPart} />
        </svg>
      </div>

      <div className="cl-legend">
        <span>
          <span className="cl-key cl-key-ion" />
          Li⁺ ion
        </span>
        <span>
          <span className="cl-key cl-key-electron" />
          e⁻ electron
        </span>
        <span>
          <span className="cl-key cl-key-dock" />
          docked lithium
        </span>
        <span>
          <span className="cl-key cl-key-plate" />
          plated lithium
        </span>
      </div>

      <div className="cl-charts">
        <figure>
          <figcaption>
            <button type="button" className="cl-chart-title" onClick={() => openPart("vcurve")} aria-controls={panelId} aria-expanded={info === "vcurve"}>
              Voltage vs state of charge
            </button>
          </figcaption>
          <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} role="img" aria-label="Resting LFP voltage curve against state of charge, with shading where the cell ran above it while charging and below it while discharging">
            {VOLT_TICKS.map(([v, label]) => (
              <g key={label}>
                <line x1={CHART_LEFT} x2={CHART_RIGHT} y1={chartY(v)} y2={chartY(v)} className="cl-grid" />
                <text x={CHART_LEFT - 4} y={chartY(v) + 4} textAnchor="end" className="cl-tick">
                  {label}
                </text>
              </g>
            ))}
            <text x={CHART_LEFT - 5} y={CHART_TOP + 1} textAnchor="end" className="cl-tick">
              V
            </text>
            <path ref={chargeArea} className="cl-area cl-area-charge" />
            <path ref={dischargeArea} className="cl-area cl-area-discharge" />
            <path d={RESTING_CURVE} className="cl-curve" />
            <text x={chartX(0.4)} y={chartY(3.31) + 14} textAnchor="middle" className="cl-tick">
              the LFP plateau
            </text>
            <text x={chartX(0)} y={140} textAnchor="middle" className="cl-tick">
              0%
            </text>
            <text x={chartX(0.5)} y={140} textAnchor="middle" className="cl-tick">
              state of charge
            </text>
            <text x={chartX(1)} y={140} textAnchor="middle" className="cl-tick">
              100%
            </text>
            <circle ref={curveDot} r={4.5} cx={chartX(START_ANODE / SITES)} cy={chartY(restingVolts(START_ANODE / SITES))} className="cl-live-dot" />
          </svg>
          <p className="cl-chart-key">
            <span>
              <span className="cl-swatch cl-swatch-charge" />
              ran above resting (charging)
            </span>
            <span>
              <span className="cl-swatch cl-swatch-discharge" />
              sagged below (discharging)
            </span>
            <span>gap = overpotential</span>
          </p>
        </figure>
        <figure>
          <figcaption>
            <button type="button" className="cl-chart-title" onClick={() => openPart("vtrace")} aria-controls={panelId} aria-expanded={info === "vtrace"}>
              Voltage over time
            </button>
          </figcaption>
          <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} role="img" aria-label="Live cell voltage over the last 45 seconds">
            <g ref={bands} />
            {VOLT_TICKS.map(([v, label]) => (
              <g key={label}>
                <line x1={CHART_LEFT} x2={CHART_RIGHT} y1={chartY(v)} y2={chartY(v)} className="cl-grid" />
                <text x={CHART_LEFT - 4} y={chartY(v) + 4} textAnchor="end" className="cl-tick">
                  {label}
                </text>
              </g>
            ))}
            <g ref={events} />
            <polyline ref={trace} className="cl-trace" />
            <circle ref={traceDot} r={4} cx={CHART_RIGHT} cy={chartY(restingVolts(START_ANODE / SITES))} className="cl-live-dot" />
            <text x={chartX(0)} y={140} textAnchor="middle" className="cl-tick">
              −45 s
            </text>
            <text x={chartX(1)} y={140} textAnchor="middle" className="cl-tick">
              now
            </text>
          </svg>
          <p className="cl-chart-key">
            <span>
              <span className="cl-swatch cl-swatch-discharge" />
              discharging
            </span>
            <span>
              <span className="cl-swatch cl-swatch-charge" />
              charging
            </span>
            <span>unshaded = resting</span>
          </p>
        </figure>
      </div>

      <div className="cl-parts" role="group" aria-label="Read about a part">
        <span className="cl-label">Tap any part for its story</span>
        {PART_ORDER.map((part) => (
          <button key={part} type="button" className="cl-chip" aria-expanded={info === part} aria-controls={panelId} onClick={() => openPart(part)}>
            {PART_SHORT[part]}
          </button>
        ))}
      </div>

      <p className="cl-status" aria-live="polite" data-stalled={stalled ? "" : undefined}>
        {status}
      </p>
    </div>
  );
}
