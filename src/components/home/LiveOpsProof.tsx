"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** What a real Cloud SCADA feed would need to supply. Every field is required: no guessing. */
export interface FleetSnapshot {
  /** Systems reporting to Cloud SCADA right now. */
  systemsOnline: number;
  /** Energy discharged by the fleet since midnight IST, in MWh. */
  dischargedTodayMWh: number;
  /** Diesel not burned today because storage covered the load, in litres. */
  dieselAvoidedTodayL: number;
  /** Fleet average state of charge over the last 12 hours, oldest first (0–100). */
  socTrend: number[];
  /** When the snapshot was taken (ms since epoch). */
  at: number;
}

interface LiveOpsProofProps {
  /** Real data from a SCADA endpoint. Omit it only with `demo`. */
  data?: FleetSnapshot;
  /**
   * Demo mode: made-up numbers that tick every few seconds, so the design can
   * be judged. Always labelled "Demo data, not live". Never publish a demo on
   * a public page (AGENTS.md: no invented metrics).
   */
  demo?: boolean;
  className?: string;
}

// Demo seed: illustrative only, not Lith-On figures.
const DEMO_SEED: FleetSnapshot = {
  systemsOnline: 128,
  dischargedTodayMWh: 41.6,
  dieselAvoidedTodayL: 9_870,
  socTrend: [82, 80, 77, 71, 64, 58, 55, 57, 63, 70, 76, 79],
  at: 0,
};

function useDemo(enabled: boolean): FleetSnapshot | null {
  const [snap, setSnap] = useState<FleetSnapshot | null>(enabled ? DEMO_SEED : null);
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const id = window.setInterval(() => {
      setSnap((s) =>
        s
          ? {
              ...s,
              dischargedTodayMWh: Math.round((s.dischargedTodayMWh + 0.1 + Math.random() * 0.15) * 10) / 10,
              dieselAvoidedTodayL: s.dieselAvoidedTodayL + 20 + Math.round(Math.random() * 25),
              socTrend: [...s.socTrend.slice(1), Math.max(40, Math.min(95, (s.socTrend.at(-1) ?? 70) + Math.round(Math.random() * 6 - 3)))],
              at: Date.now(),
            }
          : s
      );
    }, 5000);
    return () => window.clearInterval(id);
  }, [enabled]);
  return snap;
}

function Sparkline({ values }: { values: number[] }) {
  const w = 240;
  const h = 56;
  const pts = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * w},${h - (v / 100) * h}`).join(" ");
  const last = values.at(-1) ?? 0;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-14 w-full overflow-visible" role="img" aria-label={`Fleet state of charge over 12 hours, now ${last}%`}>
      <title>{`Fleet state of charge over 12 hours, now ${last}%`}</title>
      <polyline points={pts} fill="none" className="stroke-lithon-blue" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={w} cy={h - (last / 100) * h} r="3.5" className="fill-lithon-blue" />
    </svg>
  );
}

const fmt = (n: number, d = 0) => n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

/**
 * PARKED (owner, 29 Nov 2026): not used anywhere yet. Kept for when a real
 * Cloud SCADA feed exists; never render it with demo data on a public page.
 *
 * Live operating proof (UI/UX suggestion, 29 Nov 2026): a quiet band showing
 * the fleet as Cloud SCADA sees it. Hairline columns, tabular figures, one
 * "Live" status that is true only for real data. Numbers change in place
 * (no count-up on each tick), so it stays calm.
 */
export function LiveOpsProof({ data, demo = false, className }: LiveOpsProofProps) {
  const demoSnap = useDemo(demo && !data);
  const snap = data ?? demoSnap;
  // 0 until the first tick: render stays pure (no clock reads during render).
  const [now, setNow] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!snap) {
    return null;
  }
  const isDemo = !data;
  const ago = now && snap.at ? Math.max(0, Math.round((now - snap.at) / 1000)) : 0;

  return (
    <section aria-labelledby="live-ops-title" className={cn("border-y border-line py-10", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="live-ops-title" className="text-heading-2 text-ink">
          The fleet, right now
        </h2>
        <p className="flex items-center gap-2 text-small text-ink-3">
          {isDemo ? (
            <span className="rounded-full bg-surface px-2.5 py-0.5 text-[12px] font-[500] text-ink-2">Demo data, not live</span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-[500] text-ink">
              <span aria-hidden="true" className="size-2 rounded-full bg-lithon-red" />
              Live from Cloud SCADA
            </span>
          )}
          <span aria-live="off">Updated {ago < 2 ? "just now" : `${ago} s ago`}</span>
        </p>
      </div>

      <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        <div className="lg:border-r lg:border-line lg:pr-8">
          <dt className="text-small text-ink-3">Systems online</dt>
          <dd className="tabular mt-2 text-stat-l text-ink">{fmt(snap.systemsOnline)}</dd>
        </div>
        <div className="lg:border-r lg:border-line lg:px-8">
          <dt className="text-small text-ink-3">Energy delivered today</dt>
          <dd className="tabular mt-2 text-stat-l text-ink">
            {fmt(snap.dischargedTodayMWh, 1)}
            <span className="ml-1 text-[0.32em] font-[500] tracking-normal">MWh</span>
          </dd>
        </div>
        <div className="lg:border-r lg:border-line lg:px-8">
          <dt className="text-small text-ink-3">Diesel avoided today</dt>
          <dd className="tabular mt-2 text-stat-l text-ink">
            {fmt(snap.dieselAvoidedTodayL)}
            <span className="ml-1 text-[0.32em] font-[500] tracking-normal">litres</span>
          </dd>
        </div>
        <div className="lg:pl-8">
          <dt className="text-small text-ink-3">Fleet state of charge, 12 h</dt>
          <dd className="mt-3">
            <Sparkline values={snap.socTrend} />
          </dd>
        </div>
      </dl>
    </section>
  );
}
