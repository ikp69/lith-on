import Image from "next/image";
import type { CSSProperties } from "react";
import { homeProduct } from "@/data/home-products";
import { cn } from "@/lib/utils";

const W = 1344;
const H = 756;
const VARIANT = "51.2 V 100 Ah";

/** "5,120 Wh" in the product record, shown as "5.12 kWh". */
function variantEnergy(): string | undefined {
  const variant = homeProduct("5kw-premium")?.variants?.find((v) => v.label === VARIANT);
  const wh = Number(variant?.specs?.find(([label]) => label === "Energy")?.[1].replace(/[^\d]/g, ""));
  return wh ? `${wh / 1000} kWh` : undefined;
}

interface Part {
  id: string;
  name: string;
  detail?: string;
  /** The part itself, in artwork pixels: the leader's end and the numbered marker. */
  at: readonly [x: number, y: number];
  /** Where the leader leaves the label. */
  from: readonly [x: number, y: number];
  /** Top corner of the label: its left edge, or its right edge when `end` is set. */
  label: readonly [x: number, y: number];
  end?: boolean;
  /** Label width in artwork pixels. */
  width: number;
}

const PARTS: Part[] = [
  { id: "display", name: "LCD display", detail: "Shows state of charge", at: [206, 402], from: [172, 358], label: [180, 312], end: true, width: 170 },
  { id: "cover", name: "Front cover", at: [268, 630], from: [214, 672], label: [208, 661], end: true, width: 150 },
  { id: "bms", name: "Battery management system", detail: "RS485 and CAN 2.0 communication", at: [500, 290], from: [446, 213], label: [440, 190], end: true, width: 260 },
  { id: "breaker", name: "DC breaker", at: [482, 470], from: [446, 446], label: [420, 403], width: 62 },
  { id: "terminals", name: "Battery terminals", at: [522, 602], from: [552, 680], label: [558, 669], width: 160 },
  { id: "frame", name: "Internal frame", at: [703, 588], from: [740, 648], label: [746, 637], width: 140 },
  { id: "busbars", name: "Copper busbars", at: [796, 238], from: [762, 98], label: [756, 87], end: true, width: 160 },
  { id: "clamps", name: "Cell clamp plates and tie rods", at: [856, 172], from: [842, 84], label: [790, 40], width: 140 },
  { id: "cells", name: "LiFePO4 cells", detail: [...VARIANT.split(/(?<=V) /), variantEnergy()].filter(Boolean).join(", "), at: [890, 492], from: [936, 594], label: [942, 583], width: 220 },
  { id: "insulation", name: "Insulation sheets", at: [966, 452], from: [1024, 534], label: [1030, 523], width: 160 },
  { id: "case", name: "Wall-mount case", at: [1088, 102], from: [1134, 62], label: [1140, 51], width: 160 },
  { id: "bracket", name: "Wall bracket", at: [1160, 204], from: [1196, 160], label: [1202, 149], width: 130 },
  { id: "handles", name: "Carrying handles", at: [1112, 282], from: [1172, 356], label: [1178, 345], width: 160 },
];

const pct = (n: number, of: number) => `${(n / of) * 100}%`;

const labelStyle = (p: Part) => ({ "--x": pct(p.label[0], W), "--y": pct(p.label[1], H), "--w": pct(p.width, W) }) as CSSProperties;

/**
 * Exploded view of the 5 kW Premium battery, 51.2 V version. The artwork is `data-sources/lfp battery.png` with its
 * baked-in labels, leader lines and garbled lettering removed; every label here is page text.
 * From 1280px the labels sit round the drawing on leader lines. Below that, the same list drops under it and numbered
 * markers tie each name to its part. On /products/home since 26 Dec 2026. The internal layout is not yet confirmed (CLAIMS_REVIEW.md item 26).
 */
export function PremiumTeardown({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="rounded-media border border-line bg-canvas px-3 py-6 sm:px-6 xl:py-4">
        <div className="relative">
          {/* Below 1280px the side margins, empty without labels, are cropped so the drawing fills the width. */}
          <div className="overflow-hidden">
          <div className="relative -ml-[11.5%] w-[125%] xl:ml-0 xl:w-full">
            <Image
              src="/images/products/home/5kw-premium/exploded.webp"
              alt="Exploded view of the Lith-On 5 kW Premium battery. From front to back: round display, white front cover, battery management board, breaker and terminals, metal frame, clamped stack of blue cells, insulation sheets and black wall-mount case."
              width={W}
              height={H}
              sizes="(max-width: 1279px) 120vw, 1344px"
              className="h-auto w-full"
            />
            <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 hidden size-full text-ink xl:block">
              {PARTS.map((p) => (
                <g key={p.id}>
                  <path d={`M${p.from.join(" ")}L${p.at.join(" ")}`} className="stroke-canvas" strokeWidth={4} />
                  <path d={`M${p.from.join(" ")}L${p.at.join(" ")}`} stroke="currentColor" strokeWidth={1.25} />
                  <circle cx={p.at[0]} cy={p.at[1]} r={4.5} fill="currentColor" className="stroke-canvas" strokeWidth={2} />
                </g>
              ))}
            </svg>
            {PARTS.map((p, i) => (
              <span
                key={p.id}
                aria-hidden="true"
                className="tabular absolute grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lithon-blue text-label text-on-dark ring-1 ring-canvas sm:size-7 xl:hidden"
                style={{ left: pct(p.at[0], W), top: pct(p.at[1], H) }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          </div>
          <ol className="mt-6 grid gap-x-6 border-t border-line sm:grid-cols-2 md:grid-cols-3 xl:mt-0 xl:block xl:border-0">
            {PARTS.map((p, i) => (
              <li
                key={p.id}
                style={labelStyle(p)}
                className={cn(
                  "grid grid-cols-[2rem_1fr] border-b border-line py-3 xl:absolute xl:top-(--y) xl:left-(--x) xl:block xl:w-(--w) xl:border-0 xl:py-0",
                  p.end && "xl:-translate-x-full xl:text-right"
                )}
              >
                <span aria-hidden="true" className="tabular text-small font-[600] text-lithon-blue xl:hidden">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-small font-[600] text-ink xl:text-label">{p.name}</span>
                  {p.detail ? <span className="block text-small text-ink-2 xl:text-[13px] xl:leading-[1.3]">{p.detail}</span> : null}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-3 text-small text-ink-3">Lith-On 5 kW lithium battery Premium, 51.2 V version. Exploded illustration, not to scale; internal layout and cell count may differ from the product.</figcaption>
    </figure>
  );
}
