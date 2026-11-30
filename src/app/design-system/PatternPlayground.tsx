"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { DEFAULT_OPACITY, GROUNDS, PATTERNS, findGround, findPattern, patternStyle } from "./patterns";

/** Pick a ground, a pattern and a strength; see it at section scale. Preview only. */
export function PatternPlayground() {
  const [groundId, setGroundId] = useState("blue");
  const [patternId, setPatternId] = useState("plus");
  const [opacity, setOpacity] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  const sliderId = useId();
  const scaleId = useId();

  const ground = findGround(groundId);
  const pattern = findPattern(patternId);
  const strength = opacity ?? DEFAULT_OPACITY[ground.tone];
  const dark = ground.tone === "dark";

  return (
    <div className="container-site pb-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-4">
          <fieldset>
            <legend className="text-label text-ink">Ground</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {GROUNDS.map((g) => (
                <label key={g.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="pp-ground"
                    value={g.id}
                    checked={g.id === groundId}
                    onChange={() => {
                      setGroundId(g.id);
                      setOpacity(null);
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className="flex h-11 items-center gap-2 rounded-full border border-line px-3 text-small text-ink peer-checked:border-lithon-blue peer-checked:ring-2 peer-checked:ring-lithon-blue/30 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lithon-blue"
                  >
                    <span aria-hidden="true" className="size-4 rounded-full border border-black/10" style={{ backgroundColor: g.hex }} />
                    {g.name}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-label text-ink">Pattern</legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {PATTERNS.map((p) => (
                <label key={p.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="pp-pattern"
                    value={p.id}
                    checked={p.id === patternId}
                    onChange={() => setPatternId(p.id)}
                    className="peer sr-only"
                  />
                  <span className="flex min-h-11 items-center gap-2 rounded-control border border-line p-2 text-small text-ink peer-checked:border-lithon-blue peer-checked:ring-2 peer-checked:ring-lithon-blue/30 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lithon-blue">
                    <span aria-hidden="true" className="size-8 shrink-0 rounded-[6px]" style={patternStyle(p, findGround("surface"), 0.5)} />
                    {p.name}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor={sliderId} className="text-label text-ink">
              Strength <span className="tabular text-ink-3">{Math.round(strength * 100)}%</span>
            </label>
            <input
              id={sliderId}
              type="range"
              min={0.04}
              max={0.4}
              step={0.01}
              value={strength}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="mt-3 w-full accent-lithon-blue"
            />
          </div>

          <div>
            <label htmlFor={scaleId} className="text-label text-ink">
              Scale <span className="tabular text-ink-3">{scale}×</span>
            </label>
            <input
              id={scaleId}
              type="range"
              min={0.75}
              max={2}
              step={0.25}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="mt-3 w-full accent-lithon-blue"
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div
            className={cn("flex min-h-[460px] flex-col justify-end rounded-media p-8 lg:p-12", dark ? "text-on-dark" : "text-ink")}
            style={patternStyle(pattern, ground, strength, scale)}
          >
            <p className={cn("text-label", dark ? "text-white/75" : "text-ink-3")}>
              {ground.name} {ground.hex} · {pattern.name} · {Math.round(strength * 100)}%
            </p>
            <p className="mt-3 text-heading-1 max-w-[16ch]">Engineered for 60 °C Indian summers</p>
            <p className={cn("mt-4 text-lead measure", dark ? "text-white/85" : "text-ink-2")}>
              {pattern.meaning}.
            </p>
            {ground.note && <p className={cn("mt-4 text-small", dark ? "text-white/75" : "text-ink-3")}>{ground.note}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
