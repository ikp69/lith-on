"use client";

import { ArrowRight, ChevronRight, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { APPLIANCES, HOME_SYSTEMS, type HomeSystem, homeProduct, homeProductPath, LOAD_PRESETS, type Load, whatsappLink } from "@/data/home-products";
import { cn } from "@/lib/utils";

/**
 * Backup finder for /products/home, ported from the Lith-On product catalogue
 * prototype (data-sources/lith-on-reco). The visitor adds appliances and picks
 * the backup hours; the finder recommends the smallest complete system that
 * runs the load, using the prototype's rules: 0.8 power factor (built into
 * HOME_SYSTEMS), 95% usable battery, 90% inverter efficiency, 10% headroom on
 * running load and a 1.5× surge limit for motor start-up.
 */

const HOURS = [2, 4, 6, 8] as const;
const MAX_COUNT = 30;

const fmtW = (n: number) => `${n.toLocaleString("en-IN")} W`;

const hm = (h: number) => {
  const m = Math.round(h * 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min` : `${m} min`;
};

const loadWatts = (load: Load) => APPLIANCES.reduce((t, a) => t + a.watts * (load[a.key] ?? 0), 0);

const peakWatts = (load: Load) => {
  const surges = APPLIANCES.filter((a) => a.surge && load[a.key]).map((a) => a.watts * ((a.surge ?? 1) - 1));
  return loadWatts(load) + Math.max(0, ...surges);
};

const fits = (s: HomeSystem, w: number, peak: number) => w > 0 && s.watts >= w * 1.1 && s.watts * 1.5 >= peak;
const backupHours = (s: HomeSystem, w: number) => (w > 0 ? (s.wh * 0.95 * 0.9) / w : 0);
const nameOf = (s: HomeSystem) => homeProduct(s.productId)?.name ?? s.productId;
const pathOf = (s: HomeSystem) => {
  const p = homeProduct(s.productId);
  return p ? homeProductPath(p) : "/products/home";
};

function recommend(w: number, peak: number, target: number) {
  const fit = HOME_SYSTEMS.filter((s) => fits(s, w, peak)).sort((a, b) => a.watts - b.watts || a.wh - b.wh);
  if (fit.length === 0) {
    return { rec: undefined, alts: [] as HomeSystem[] };
  }
  const meets = (s: HomeSystem) => backupHours(s, w) >= target;
  const rec = fit.find(meets) ?? fit.reduce((a, b) => (backupHours(b, w) > backupHours(a, w) ? b : a));
  const alts = fit
    .filter((s) => s !== rec)
    .sort((a, b) => Number(meets(b)) - Number(meets(a)) || a.watts - b.watts)
    .slice(0, 2);
  return { rec, alts };
}

const sameLoad = (a: Load, b: Load) => APPLIANCES.every((x) => (a[x.key] ?? 0) === (b[x.key] ?? 0));

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

function Meter({ label, value, pct, short, note }: { label: string; value: string; pct: number; short?: boolean; note: string }) {
  return (
    <div className="mt-4">
      <div className="flex items-baseline justify-between gap-3 text-small">
        <span className="text-ink-2">{label}</span>
        <span className="tabular font-[600] whitespace-nowrap text-ink">{value}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface" aria-hidden="true">
        <div className={cn("h-full rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none", short ? "bg-lithon-red-ink" : "bg-lithon-blue")} style={{ width: `${Math.max(3, Math.min(100, pct)).toFixed(1)}%` }} />
      </div>
      <p className="mt-1.5 text-small text-ink-3">{note}</p>
    </div>
  );
}

const chip = "min-h-10 shrink-0 rounded-full border px-4 text-small font-[600] whitespace-nowrap transition-colors";

export function BackupFinder() {
  const [load, setLoad] = useState<Load>({ ...LOAD_PRESETS[1].load });
  const [hours, setHours] = useState<number>(4);
  const [showAll, setShowAll] = useState(false);
  const hoursName = useId();

  const w = loadWatts(load);
  const peak = peakWatts(load);
  const { rec, alts } = useMemo(() => recommend(w, peak, hours), [w, peak, hours]);
  const total = APPLIANCES.reduce((t, a) => t + (load[a.key] ?? 0), 0);
  const listAll = showAll || APPLIANCES.some((a) => a.extra && load[a.key]);
  const shown = APPLIANCES.filter((a) => listAll || !a.extra);

  const change = (key: string, d: number) => setLoad((l) => ({ ...l, [key]: Math.max(0, Math.min(MAX_COUNT, (l[key] ?? 0) + d)) }));

  const recHours = rec ? backupHours(rec, w) : 0;
  const meetsTarget = recHours >= hours;
  const recName = rec ? nameOf(rec) : "";
  const recProduct = rec ? homeProduct(rec.productId) : undefined;
  const message = rec
    ? `Hello Lith-On, your home calculator suggested the ${recName}${rec.note ? ` (${rec.note.toLowerCase()})` : ""} for my ${fmtW(w)} load with ${hours} hours of backup. Please share details and the nearest dealer.`
    : "";

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Inputs */}
      <div className="min-w-0 lg:col-span-7">
        <fieldset>
          <legend className="text-small font-[600] text-ink-3">Start from</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {LOAD_PRESETS.map((p) => {
              const on = sameLoad(load, p.load);
              return (
                <button
                  key={p.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setLoad({ ...p.load });
                    setShowAll(false);
                  }}
                  className={cn(chip, on ? "border-ink bg-ink text-white" : "border-line-strong bg-canvas text-ink hover:bg-surface", focusRing)}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 rounded-media bg-canvas px-4 shadow-card sm:px-5">
          <div className="flex items-center justify-between gap-3 pt-3 pb-1">
            <h3 className="text-small font-[600] text-ink-3" aria-live="polite">
              {total ? `${total} appliance${total > 1 ? "s" : ""} added` : "Nothing added yet"}
            </h3>
            {total > 0 && (
              <button type="button" onClick={() => setLoad({})} className={cn("min-h-10 text-small font-[600] text-lithon-blue hover:underline underline-offset-4", focusRing)}>
                Clear all
              </button>
            )}
          </div>
          <ul>
            {shown.map((a) => {
              const n = load[a.key] ?? 0;
              return (
                <li key={a.key} className="flex min-h-[60px] items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
                  <div className="min-w-0">
                    <p className={cn("text-body leading-snug", n ? "font-[600] text-ink" : "text-ink-2")}>{a.name}</p>
                    <p className={cn("tabular text-small", n ? "text-ink-2" : "text-ink-3")}>{n ? `${n} × ${fmtW(a.watts)} = ${fmtW(n * a.watts)}` : `${fmtW(a.watts)} each`}</p>
                  </div>
                  {n ? (
                    <div className="flex shrink-0 items-center rounded-full bg-surface p-0.5">
                      <button type="button" onClick={() => change(a.key, -1)} aria-label={`Remove one ${a.name}`} className={cn("flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-canvas", focusRing)}>
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <output aria-label={`${a.name} count`} className="tabular min-w-7 text-center text-body font-[600] text-ink">
                        {n}
                      </output>
                      <button
                        type="button"
                        onClick={() => change(a.key, 1)}
                        disabled={n >= MAX_COUNT}
                        aria-label={`Add one more ${a.name}`}
                        className={cn("flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-canvas disabled:opacity-35", focusRing)}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => change(a.key, 1)} aria-label={`Add ${a.name}`} className={cn(chip, "border-line-strong bg-canvas text-ink hover:bg-surface", focusRing)}>
                      Add
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          {!APPLIANCES.some((a) => a.extra && load[a.key]) && (
            <button
              type="button"
              aria-expanded={listAll}
              onClick={() => setShowAll((v) => !v)}
              className={cn("-mx-4 flex min-h-[52px] w-[calc(100%+2rem)] items-center justify-center border-t border-line text-body font-[600] text-lithon-blue sm:-mx-5 sm:w-[calc(100%+2.5rem)]", focusRing)}
            >
              {listAll ? "Show fewer appliances" : `More appliances (${APPLIANCES.filter((a) => a.extra).length})`}
            </button>
          )}
        </div>
      </div>

      {/* Result */}
      <div className="min-w-0 rounded-media bg-canvas p-5 shadow-card sm:p-6 lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3 border-b border-line pb-5">
          <p className="text-small leading-tight text-ink-2">
            <span className="tabular mb-1 block text-[clamp(2.25rem,9vw,3rem)] font-[300] leading-none tracking-[-0.035em] whitespace-nowrap text-lithon-red">{fmtW(w)}</span>
            running load
          </p>
          {peak > w && (
            <p className="text-small leading-tight text-ink-2">
              <span className="tabular mb-1 block text-[clamp(1.375rem,5vw,1.625rem)] font-[300] leading-none tracking-[-0.02em] whitespace-nowrap text-ink">{fmtW(peak)}</span>
              at start-up
            </p>
          )}
        </div>

        {w === 0 ? (
          <p className="mt-5 text-body text-ink-2">Add appliances or pick a typical setup to see the system you need.</p>
        ) : (
          <>
            <fieldset className="mt-5">
              <legend className="text-small font-[600] text-ink-3">Backup needed</legend>
              <div className="mt-2.5 grid grid-cols-4 rounded-full bg-surface p-1">
                {HOURS.map((h) => (
                  <label key={h} className="relative">
                    <input type="radio" name={hoursName} value={h} checked={hours === h} onChange={() => setHours(h)} className="peer sr-only" />
                    <span className="tabular flex min-h-10 cursor-pointer items-center justify-center rounded-full text-small font-[600] text-ink-2 transition-[background-color,box-shadow] peer-checked:bg-canvas peer-checked:text-ink peer-checked:shadow-[0_1px_2px_rgb(17_24_39/0.08),0_2px_8px_-2px_rgb(17_24_39/0.12)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lithon-blue">
                      {h} h
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {rec ? (
              <div className="mt-6">
                <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
                  <div className="relative aspect-square overflow-hidden rounded-control bg-surface">
                    {recProduct?.image ? (
                      <Image src={recProduct.image} alt={recProduct.alt ?? ""} fill sizes="104px" className="object-contain p-[8%] mix-blend-multiply" />
                    ) : (
                      <PhotoNeeded subject={recName} fill compact />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-small font-[600] text-lithon-blue">Recommended</p>
                    <p className="mt-0.5 text-[1.0625rem] font-[500] leading-tight tracking-[-0.01em] [overflow-wrap:anywhere] text-ink sm:text-[1.1875rem]">{recName}</p>
                    <p className="mt-0.5 text-small text-ink-2">{rec.note ?? recProduct?.tags[0]}</p>
                  </div>
                </div>
                <Meter label="Power" value={`${fmtW(w)} of ${fmtW(rec.watts)}`} pct={(w / rec.watts) * 100} note={`Start-up peak ${fmtW(peak)} is within its ${fmtW(Math.round(rec.watts * 1.5))} surge limit.`} />
                <Meter
                  label="Backup"
                  value={`About ${hm(recHours)}`}
                  pct={(recHours / hours) * 100}
                  short={!meetsTarget}
                  note={meetsTarget ? `Meets your ${hours} h target.` : `Short of your ${hours} h target. This is the longest backup in the home range for this load; hybrids accept extra batteries.`}
                />
                <Link
                  href={pathOf(rec)}
                  className={cn("mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ink px-5 text-body font-[600] text-ink transition-colors hover:bg-surface", focusRing)}
                >
                  View product
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("mt-2 flex min-h-11 items-center justify-center text-small font-[600] text-lithon-blue underline-offset-4 hover:underline", focusRing)}
                >
                  Ask about it on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
                {alts.length > 0 && (
                  <div className="mt-4">
                    <p className="text-small font-[600] text-ink-3">Also runs your load</p>
                    <ul className="mt-1">
                      {alts.map((a) => (
                        <li key={`${a.productId}-${a.wh}`}>
                          <Link href={pathOf(a)} className={cn("group flex min-h-[56px] items-center justify-between gap-4 border-t border-line py-2.5", focusRing)}>
                            <span className="min-w-0 text-body text-ink group-hover:text-lithon-blue">
                              {nameOf(a)}
                              {(a.note ?? homeProduct(a.productId)?.tags[0]) && <span className="block text-small text-ink-3">{a.note ?? homeProduct(a.productId)?.tags[0]}</span>}
                            </span>
                            <span className="tabular flex shrink-0 items-center gap-2 text-small text-ink-2">
                              {hm(backupHours(a, w))}
                              <ChevronRight className="h-4 w-4 text-lithon-blue" aria-hidden="true" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-6 text-body text-ink-2">
                This load is above our home systems. Our stackable and commercial storage can run it.{" "}
                <Link href="/products/battery-energy-storage-systems" className={cn("text-lithon-blue underline-offset-4 hover:underline", focusRing)}>
                  See business storage
                </Link>
              </p>
            )}
          </>
        )}
        <p className="mt-5 border-t border-line pt-4 text-small text-ink-3">Estimate only, based on typical appliance ratings, 0.8 power factor, 95% usable battery and 90% inverter efficiency. Lith-On confirms final sizing.</p>
      </div>
    </div>
  );
}
