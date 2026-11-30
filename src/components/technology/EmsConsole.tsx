"use client";

import { type Act, Badge, Chart, Count, chartPoints, Meter, Roll, Stage, Window } from "@stageshow-kit";
import "./ems-console.css";

/**
 * EmsConsole: an illustrative EMS screen (docs/REDESIGN_PLAN.md §0.3), built
 * with the Stageshow kit (vendor/stageshow-kit) from the payout-flow and
 * chart-scrub gold examples.
 *
 * Story ("what the system does", no cursor, plays once in view):
 *   1. A day of grid import draws in under a contract-demand hairline.
 *   2. The afternoon load crosses the hairline; the peak is flagged.
 *   3. The operating mode rolls from Solar firming to Peak shaving.
 *   4. The import line eases down to the hairline while the battery
 *      discharges (its state of charge counts down).
 *   5. Payoff, held: "Grid import held at contract demand".
 *
 * Honesty rules (AGENTS.md, design.md §8):
 * - Labelled "Illustrative interface" outside the frame. This is not
 *   Lith-On's real EMS screen; a real capture replaces it when one exists
 *   (the PhotoNeeded kind="screenshot" slots mark where).
 * - Mode names are the vault's six EMS algorithms (LITHON_DATA_VAULT.md §1).
 * - The load curve is unitless and has no axis values; the state of charge
 *   is a state, not a performance claim. No savings, prices or ratings.
 */

type S = { step: number };
const START: S = { step: 0 };
const POSTER: S = { step: 5 };

// Hourly site load, unitless (0–100). Afternoon peak crosses the contract line.
const LOAD = [34, 32, 31, 31, 33, 40, 52, 61, 66, 68, 69, 72, 78, 86, 93, 95, 88, 76, 70, 66, 58, 49, 41, 36];
const CONTRACT = 70;
const SHAVED = LOAD.map((v) => Math.min(v, CONTRACT));
const MAX = 100;
const PEAK_AT = LOAD.indexOf(Math.max(...LOAD));

const SOC_BEFORE = 72;
const SOC_AFTER = 41;

const DESIGN = {
  wide: { stageW: 640, stageH: 400, plotW: 520, plotH: 168 },
  compact: { stageW: 358, stageH: 318, plotW: 290, plotH: 96 },
} as const;

async function script(a: Act<S>) {
  await a.wait(400);
  a.mark("draw");
  a.put({ step: 1 });
  await a.wait(1600);
  a.mark("peak");
  a.put({ step: 2 });
  await a.wait(1400);
  a.mark("mode");
  a.put({ step: 3 });
  await a.wait(900);
  a.mark("shave");
  a.put({ step: 4 });
  await a.wait(1700);
  a.mark("payoff");
  a.put({ step: 5 });
}

const pct = (n: number) => `${Math.round(n)}%`;

export function EmsConsole({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <Stage<S>
        width={DESIGN.wide.stageW}
        height={DESIGN.wide.stageH}
        compact={{ below: 600, width: DESIGN.compact.stageW, height: DESIGN.compact.stageH }}
        initial={START}
        poster={POSTER}
        play="once"
        script={script}
        accent="var(--color-lithon-blue)"
        tokens={{ "--ss-font": "var(--font-sans)" }}
        className="ems"
      >
        {(s, _rect, layout) => {
          const d = layout === "compact" ? DESIGN.compact : DESIGN.wide;
          const data = s.step >= 4 ? SHAVED : LOAD;
          // The contract hairline and the peak, in the chart's own pixels (no repeated maths)
          const [line] = chartPoints({ data: [CONTRACT], width: d.plotW, height: d.plotH, dot: false, max: MAX });
          const peak = chartPoints({ data: LOAD, width: d.plotW, height: d.plotH, dot: false, max: MAX })[PEAK_AT];
          const shaving = s.step >= 3;
          return (
            <Window title="Energy management" toolbar={<span className="ems-muted ems-range">Today</span>} className="ems-win">
              <div className="ems-body">
                <div className="ems-head">
                  <div className="ems-field">
                    <span className="ems-muted">Operating mode</span>
                    <span className="ems-mode" data-on={shaving || undefined}>
                      <Roll variant="fade">{shaving ? "Peak shaving" : "Solar firming"}</Roll>
                    </span>
                  </div>
                  <div className="ems-field ems-field--battery">
                    {/* Label and state share a row; the value sits under the label as one item */}
                    <div className="ems-battery-head">
                      <span className="ems-muted">Battery</span>
                      <Badge tone={s.step >= 4 ? "accent" : "neutral"}>
                        <Roll variant="fade">{s.step >= 4 ? "Discharging" : "Standby"}</Roll>
                      </Badge>
                    </div>
                    <Count value={s.step >= 4 ? SOC_AFTER : SOC_BEFORE} duration={1500} format={pct} className="ems-soc__value" />
                    <Meter value={(s.step >= 4 ? SOC_AFTER : SOC_BEFORE) / 100} className="ems-meter" />
                  </div>
                </div>

                <div className="ems-plot-head">
                  <span className="ems-strong">Grid import</span>
                  {/* Payoff, held: said beside the chart's own title, never over the line */}
                  <span className="ems-note" data-in={s.step >= 5 || undefined}>
                    {layout === "compact" ? "Held at contract demand" : "Grid import held at contract demand"}
                  </span>
                </div>
                <div className="ems-plot" style={{ width: d.plotW, height: d.plotH }}>
                  <Chart data={data} width={d.plotW} height={d.plotH} show={s.step >= 1} dot={false} max={MAX} />
                  {line && (
                    <div className="ems-contract" data-in={s.step >= 1 || undefined} style={{ top: line.y }}>
                      <span className="ems-contract__label">Contract demand</span>
                    </div>
                  )}
                  {peak && (
                    <span className="ems-peak" data-on={(s.step >= 2 && s.step < 4) || undefined} style={{ left: peak.x, top: peak.y }} />
                  )}
                </div>
                <div className="ems-axis" style={{ width: d.plotW }}>
                  <span>00:00</span>
                  <span>12:00</span>
                  <span>24:00</span>
                </div>
              </div>
            </Window>
          );
        }}
      </Stage>
      <figcaption className="mt-3 text-small text-ink-3">
        Illustrative interface: how the EMS switches to peak shaving when site load crosses the contract demand. Not live data.
      </figcaption>
    </figure>
  );
}
