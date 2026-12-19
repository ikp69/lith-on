"use client";

import { cn } from "@/lib/utils";

/**
 * TEC-05: the six energy-management modes (LITHON_DATA_VAULT.md §2) and the
 * flow drawing ModeConsole shows for each. A mode sets which paths carry
 * power and in which direction. Flow animation is CSS (`flowDash`), off under
 * reduced motion. Schematic: no power values are implied.
 */

export type Edge = "solar" | "grid" | "load" | "dg";
/**
 * phase: modes that work in two steps (charge, then supply) alternate between
 * flows "a" and "b" on a 6 s cycle. rate: "low" sends fewer, slower packets.
 */
export type Flow = { edge: Edge; dir: "in" | "out"; note?: string; phase?: "a" | "b"; rate?: "low" };

export type Mode = { id: string; name: string; text: string; flows: Flow[]; gridState?: "off" | "noexport"; dgState?: "standby" };

export const MODES: Mode[] = [
  { id: "peak", name: "Peak shaving", text: "During demand spikes the battery adds power, so grid draw stays under the contracted limit.", flows: [{ edge: "grid", dir: "in", note: "Capped", rate: "low" }, { edge: "load", dir: "out" }] },
  { id: "tod", name: "Time-of-day tariffs", text: "Charges from the grid when tariffs are low and supplies the site when they are high.", flows: [{ edge: "grid", dir: "in", note: "Off-peak", phase: "a" }, { edge: "load", dir: "out", note: "Peak hours", phase: "b" }] },
  { id: "diesel", name: "Diesel minimisation", text: "The battery carries the load so a generator, where kept, runs only for long outages.", flows: [{ edge: "load", dir: "out" }], dgState: "standby" },
  { id: "solar", name: "Solar self-consumption", text: "Midday solar is stored and released in the evening instead of being exported cheaply.", flows: [{ edge: "solar", dir: "in", note: "Midday", phase: "a" }, { edge: "load", dir: "out", note: "Evening", phase: "b" }] },
  { id: "ups", name: "Critical backup", text: "When the grid fails the system takes over in under 20 milliseconds.", flows: [{ edge: "load", dir: "out", note: "< 20 ms" }], gridState: "off" },
  { id: "zero", name: "Zero feed-in", text: "Solar is used on site and stored, and never exported where export is not allowed.", flows: [{ edge: "solar", dir: "in" }, { edge: "load", dir: "out" }], gridState: "noexport" },
];

// Node centres (viewBox 960 x 410, wide so the figure fills its column at a one-screen height); the hub is the Lith-On system.
const HUB = { x: 480, y: 200 };
const NODES: Record<Edge, { x: number; y: number; label: string; labelSide: "right" | "below" }> = {
  solar: { x: 480, y: 52, label: "Solar", labelSide: "right" },
  grid: { x: 130, y: 200, label: "Grid", labelSide: "below" },
  load: { x: 830, y: 200, label: "Site load", labelSide: "below" },
  dg: { x: 260, y: 330, label: "Diesel", labelSide: "below" },
};

/**
 * Line icons drawn on a 48 x 48 box centred on (0, 0). Stroke colour comes
 * from the parent group, so they mute with their node.
 */
function NodeIcon({ edge, active }: { edge: Edge; active: boolean }) {
  switch (edge) {
    case "solar":
      return (
        <g>
          {/* sun: the rays turn while solar is feeding the system */}
          <circle cx="12" cy="-14" r="5" />
          <path className={active ? "mf-spin" : undefined} d="M12 -23v3M12 -8v3M3 -14h3M18 -14h3M5.6 -20.4l2 2M16.4 -9.6l2 2M18.4 -20.4l-2 2M7.6 -9.6l-2 2" />
          {/* tilted panel with cell grid, on a stand */}
          <path d="M-20 14 L-12 -4 L10 -4 L18 14 Z" />
          <path d="M-16 5 L14 5 M-5.3 -4 L-3.3 14 M3.3 -4 L7.3 14" />
          <path d="M-1 14 V22 M-8 22 H8" />
        </g>
      );
    case "grid":
      return (
        <g>
          {/* transmission pylon */}
          <path d="M-6 -22 L6 -22 L14 22 M-6 -22 L-14 22 M-16 -12 H16 M-12 0 H12 M-8 -12 L9 0 M8 -12 L-9 0 M-11 0 L12 22 M11 0 L-12 22" />
          <path d="M-16 -12 V-8 M16 -12 V-8 M-12 0 V4 M12 0 V4" />
        </g>
      );
    case "load":
      return (
        <g>
          {/* factory with saw-tooth roof and a chimney */}
          <path d="M-22 20 V-2 L-11 -10 V-2 L0 -10 V-2 L11 -10 V20 Z" />
          <path d="M11 20 H22 V-20 H15 V-10" />
          <path d="M-15 8 h5 M-4 8 h5 M-15 14 h5 M-4 14 h5" />
        </g>
      );
    case "dg":
      return (
        <g>
          {/* generator set: housing, vent, exhaust, skid */}
          <rect x="-22" y="-10" width="44" height="24" rx="3" />
          <path d="M-16 -4 V8 M-11 -4 V8 M-6 -4 V8" />
          <circle cx="11" cy="2" r="6" />
          <path d="M14 -10 V-20 H19" />
          <path d="M-24 18 H24" />
        </g>
      );
    default:
      return null;
  }
}

function pathFor(edge: Edge, dir: "in" | "out") {
  const n = NODES[edge];
  const a = dir === "in" ? n : HUB;
  const b = dir === "in" ? HUB : n;
  return `M${a.x} ${a.y} L${b.x} ${b.y}`;
}

/** Packets riding one flow: positions set as CSS variables for the mf-packet keyframes (globals.css). */
function Packets({ from, to, count, dur, className }: { from: Point; to: Point; count: number; dur: number; className: string }) {
  return Array.from({ length: count }, (_, i) => (
    <circle
      // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length, never reordered
      key={i}
      r="5.5"
      className={cn("mf-packet", className)}
      style={
        {
          "--x0": `${from.x}px`,
          "--y0": `${from.y}px`,
          "--x1": `${to.x}px`,
          "--y1": `${to.y}px`,
          animationDuration: `${dur}s`,
          animationDelay: `${(-i * dur) / count}s`,
        } as React.CSSProperties
      }
    />
  ));
}

type Point = { x: number; y: number };

/**
 * The flow drawing for one mode (960 x 410), drawn by ModeConsole, which
 * remounts it per mode so every entrance replays. Motion (design.md §13,
 * interactive diagram): each active path draws in, packets travel along it,
 * active nodes ripple; two-step modes alternate; the grid cross draws in;
 * blocked export stops at a barrier; the standby generator idles. All of it
 * is off under reduced motion, where the dashed paths stay as the static cue.
 */
export function ModeFlow({ mode, className }: { mode: Mode; className?: string }) {
  const active = (e: Edge) => mode.flows.find((f) => f.edge === e);
  return (
    <svg viewBox="0 0 960 410" className={cn("h-auto w-full", className)} role="img" aria-label={`${mode.name}: ${mode.text}`}>
      <title>{`${mode.name}: ${mode.text}`}</title>
      {(Object.keys(NODES) as Edge[]).map((e, order) => {
        const f = active(e);
        const n = NODES[e];
        const from = f?.dir === "in" ? n : HUB;
        const to = f?.dir === "in" ? HUB : n;
        let phaseClass: string | undefined;
        if (f?.phase) {
          phaseClass = f.phase === "a" ? "mf-phase-a" : "mf-phase-b";
        }
        return (
          <g key={e}>
            <line x1={n.x} y1={n.y} x2={HUB.x} y2={HUB.y} className="stroke-line-strong" strokeWidth="1.5" />
            {f && (
              <g className={phaseClass}>
                <path d={pathFor(e, f.dir)} pathLength={1} className="mf-draw fill-none stroke-lithon-blue/15" strokeWidth="12" strokeLinecap="round" />
                <path
                  d={pathFor(e, f.dir)}
                  className="fill-none stroke-lithon-blue motion-safe:animate-[flowDash_1.2s_linear_infinite]"
                  strokeWidth="3"
                  strokeDasharray="10 4"
                  strokeLinecap="round"
                />
                <Packets
                  from={from}
                  to={to}
                  count={f.rate === "low" ? 2 : 4}
                  dur={f.rate === "low" ? 3.2 : 1.8}
                  className="fill-lithon-blue"
                />
                {f.note && (
                  // the solar path is too short to hold a note, so it sits left of the node, mirroring its label
                  <text
                    x={e === "solar" ? n.x - 60 : (n.x + HUB.x) / 2}
                    y={e === "solar" ? n.y + 6 : (n.y + HUB.y) / 2 - 14}
                    textAnchor={e === "solar" ? "end" : "middle"}
                    className="fill-lithon-blue text-[16px] max-sm:text-[34px] font-[500]">
                    {f.note}
                  </text>
                )}
              </g>
            )}
            {f && (
              <g className={phaseClass}>
                <circle cx={n.x} cy={n.y} r="44" className="mf-ripple fill-none stroke-lithon-blue" strokeWidth="2" style={{ animationDelay: `${order * 0.4}s` }} />
              </g>
            )}
            {e === "dg" && mode.dgState === "standby" && (
              <circle cx={n.x} cy={n.y} r="53" className="mf-spin fill-none stroke-ink-3" strokeWidth="1.5" strokeDasharray="4 7" />
            )}
            <circle cx={n.x} cy={n.y} r="44" className={f ? "fill-white stroke-lithon-blue" : "fill-white stroke-line-strong"} strokeWidth="2" />
            <g
              transform={`translate(${n.x} ${n.y})`}
              className={cn("fill-none transition-colors duration-300", f ? "stroke-lithon-blue" : "stroke-ink-3")}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g transform="scale(1.1)">
                <g className={f ? "mf-pop" : undefined} style={{ animationDelay: `${150 + order * 90}ms` }}>
                  <NodeIcon edge={e} active={Boolean(f)} />
                </g>
              </g>
            </g>
            <text
              x={n.labelSide === "right" ? n.x + 60 : n.x}
              y={n.labelSide === "right" ? n.y + 6 : n.y + 70}
              textAnchor={n.labelSide === "right" ? "start" : "middle"}
              className={cn("text-[17px] max-sm:text-[34px] font-[500]", f ? "fill-ink" : "fill-ink-3")}
            >
              {n.label}
            </text>
          </g>
        );
      })}
      {mode.gridState === "off" && (
        <g className="stroke-lithon-red" strokeWidth="3" strokeLinecap="round">
          <line x1="255" y1="187" x2="281" y2="213" pathLength={1} className="mf-draw" style={{ animationDelay: "150ms" }} />
          <line x1="281" y1="187" x2="255" y2="213" pathLength={1} className="mf-draw" style={{ animationDelay: "350ms" }} />
        </g>
      )}
      {mode.gridState === "noexport" && (
        <g>
          <text x="268" y="176" textAnchor="middle" className="fill-ink-2 text-[16px] max-sm:text-[34px] font-[500]">
            No export
          </text>
          {/* export tries to leave and stops at the barrier */}
          <Packets from={{ x: HUB.x - 76, y: HUB.y }} to={{ x: 318, y: HUB.y }} count={3} dur={2.2} className="mf-packet-blocked fill-ink-3" />
          <line x1="306" y1="184" x2="306" y2="216" pathLength={1} className="mf-draw stroke-ink-2" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: "200ms" }} />
        </g>
      )}
      {mode.dgState === "standby" && (
        <text x="330" y="262" textAnchor="end" className="fill-ink-3 text-[16px] max-sm:text-[34px]">
          Standby
        </text>
      )}
      {/* hub: the real C&I cabinet (catalogue render) on a card */}
      <rect x={HUB.x - 76} y={HUB.y - 96} width="152" height="192" rx="16" className="fill-white stroke-lithon-blue" strokeWidth="2" />
      <image
        href="/images/vivek/products/lt215-front-square-trim.webp"
        x={HUB.x - 50}
        y={HUB.y - 84}
        width="100"
        height="146"
        preserveAspectRatio="xMidYMid meet"
      />
      <text x={HUB.x} y={HUB.y + 82} textAnchor="middle" className="fill-lithon-blue text-[16px] max-sm:text-[22px] font-[500]">
        Lith-On BESS
      </text>
    </svg>
  );
}
