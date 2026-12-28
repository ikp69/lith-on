"use client";

import { ArrowRight, MessageCircle, ZapOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { focusRing } from "@/components/home-range/HomeProductParts";
import { type HousePart, LadderHouse } from "@/components/home-range/LadderHouse";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { HorizontalRail, type RailSeek, RailItem } from "@/components/system/HorizontalRail";
import { SectionIntro } from "@/components/system/SectionIntro";
import { type HomeProduct, homeProductPath, homeProduct, productWhatsappLink } from "@/data/home-products";
import { cn, lowerFirst } from "@/lib/utils";

/**
 * House ladder (proposed, on /design-system for review, 14 Dec 2026): the
 * home range from small to large, as the home-audience answer to the
 * homepage's business product rail. Instead of a kWh axis, a line drawing
 * of a typical home lights up what each system runs.
 *
 * Every fact comes from the product records in src/data/home-products.ts:
 * "Runs" from `powers` (catalogue "powers up to"), backup from `backup`, the
 * AC claim from `pair`, warranty only where the record states one. The
 * house (LadderHouse) is a generic drawing, not a Lith-On site, and carries
 * no numbers. Models without a photo show PhotoNeeded.
 * Native swipe rail, never pinned (motion budget, design.md §13).
 */

interface Stop {
  /** Product record id in home-products.ts; "power-cut" is the no-inverter start. */
  id: string;
  /** Short axis label under the house. */
  axis: string;
  /** Label above the card headline. */
  label: string;
  /** Homely card headline; restates the record, adds nothing. */
  headline: string;
  /** What the drawing lights up. */
  lit: HousePart[];
  /** One line under the drawing, for this stop. */
  caption: string;
}

const BASE: HousePart[] = ["unit", "ground", "fan0", "fan1", "tv", "router", "ro"];
const AC: HousePart[] = [...BASE, "fridge", "fan3", "ac0", "ac3"];

/*
 * 7.5 and 10 kVA: the catalogue gives no appliance list, only "for large
 * homes, shops and offices", so the drawing shows a larger home lit (the
 * upper floor), never a new appliance.
 */
const POWER_CUT = "power-cut";

const STOPS: Stop[] = [
  { id: POWER_CUT, axis: "Power cut", label: "No inverter", headline: "A power cut, with no backup", lit: [], caption: "No inverter: every room goes dark until the power comes back." },
  { id: "1kva-inbuilt", axis: "1 kVA", label: "1 kVA", headline: "Lights, fans and TV", lit: BASE, caption: "Lights, two or three fans, the TV, Wi-Fi and the RO purifier." },
  { id: "2kva-inbuilt", axis: "2 kVA", label: "2 kVA", headline: "Keep the fridge cold too", lit: [...BASE, "fridge"], caption: "Everything before, plus the refrigerator." },
  { id: "3kva-inbuilt", axis: "3 kVA", label: "3 kVA", headline: "A bigger home", lit: [...BASE, "fridge", "fan3"], caption: "Four fans, ten lights, the fridge and 500 W of other load." },
  { id: "5kva-offgrid", axis: "5 kVA", label: "5 kVA + battery", headline: "Run the ACs", lit: AC, caption: "With the 5 kW Premium battery: two 1.5-ton ACs plus fans and lights." },
  { id: "7kva-offgrid", axis: "7.5 kVA", label: "7.5 kVA + battery", headline: "For a large home", lit: [...AC, "u0"], caption: "For large homes, shops and offices, with the 10 kW 96 V lithium battery." },
  { id: "10kva-offgrid", axis: "10 kVA", label: "10 kVA + battery", headline: "The whole house", lit: [...AC, "u0", "u1"], caption: "For large homes, offices and clinics, with the 12 kW 120 V lithium battery." },
  { id: "5kw-hybrid-battery", axis: "Solar", label: "Solar hybrid", headline: "Store your solar", lit: ["day", "unit"], caption: "By day, solar on the roof charges the battery and the surplus goes to the grid." },
];

const LAST = STOPS.length - 1;

/* ---------- Cards ---------- */

const warrantyOf = (p: HomeProduct) => p.specs.find(([k]) => k === "Warranty")?.[1];

function runsLine(p: HomeProduct) {
  if (!p.powers) {
    return null;
  }
  return p.powers.map(([what, count]) => (what === "Extra load" ? `+${count} other load` : `${count} × ${lowerFirst(what)}`)).join(" · ");
}

function StopCard({ stop, p, active }: { stop: Stop; p: HomeProduct; active: boolean }) {
  const runs = runsLine(p);
  const warranty = warrantyOf(p);
  return (
    <article aria-labelledby={`ladder-${stop.id}`} className="flex h-full flex-col">
      {/* Arched panel, like a doorway */}
      <div
        className={cn(
          "relative h-[clamp(220px,calc(100svh-560px),320px)] overflow-hidden bg-canvas-offwhite ring-1 transition-[box-shadow] duration-300 ring-inset motion-reduce:transition-none",
          active ? "ring-line-strong" : "ring-line"
        )}
        style={{ borderRadius: "50% 50% 20px 20px / 34% 34% 20px 20px" }}
      >
        {p.image ? (
          <>
            <Image src={p.image} alt={p.alt ?? ""} fill sizes="(min-width: 1024px) 360px, 80vw" quality={75} className="object-contain px-[17%] pt-[22%] pb-[15%] mix-blend-multiply" />
            <span aria-hidden="true" className="absolute inset-x-[14%] bottom-[12%] h-px bg-line-strong" />
          </>
        ) : (
          <div className="absolute inset-x-[14%] top-[24%] bottom-[10%]">
            <PhotoNeeded subject={p.name} fill compact />
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-1 flex-col px-1">
        <p className="text-label text-ink-3">{stop.label}</p>
        <h3 id={`ladder-${stop.id}`} className={cn("mt-1 text-heading-3 transition-colors duration-300", active ? "text-ink" : "text-ink-2")}>
          {stop.headline}
        </h3>
        <p className="mt-1 text-small text-ink-2">{p.name}</p>
        {runs && <p className="mt-3 text-small text-ink">{runs}</p>}
        {!runs && p.pair && <p className="mt-3 text-small text-ink">{p.pair}</p>}
        {!(runs || p.pair) && <p className="mt-3 text-small text-ink">{stop.caption}</p>}
        {(p.backup || warranty) && (
          <p className="mt-2 text-small text-ink-2">
            {p.backup && (
              <>
                Backup <span className="font-[500] text-ink">{lowerFirst(p.backup)}</span>
              </>
            )}
            {p.backup && warranty && <span aria-hidden="true"> · </span>}
            {warranty && `${warranty.match(/^\d+/)?.[0] ?? ""}-year warranty`}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
          <a href={productWhatsappLink(p.name)} target="_blank" rel="noopener noreferrer" className={cn("inline-flex min-h-10 items-center gap-2 text-small font-[500] text-lithon-blue hover:underline underline-offset-4 rounded-sm", focusRing)}>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp<span className="sr-only"> about the {p.name} (opens in a new tab)</span>
          </a>
          <Link href={homeProductPath(p)} className={cn("group inline-flex min-h-10 items-center gap-2 text-small font-[500] text-ink-2 hover:text-ink rounded-sm", focusRing)}>
            Details<span className="sr-only"> of the {p.name}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ---------- Section ---------- */

function PowerCutCard({ stop, active }: { stop: Stop; active: boolean }) {
  return (
    <article aria-labelledby={`ladder-${stop.id}`} className="flex h-full flex-col">
      <div
        className="relative flex h-[clamp(220px,calc(100svh-560px),320px)] items-center justify-center overflow-hidden bg-[#323A4A]"
        style={{ borderRadius: "50% 50% 20px 20px / 34% 34% 20px 20px" }}
      >
        <ZapOff className="size-14 text-[#F4EEDB]" strokeWidth={1.25} aria-hidden="true" />
      </div>
      <div className="mt-5 flex flex-1 flex-col px-1">
        <p className="text-label text-ink-3">{stop.label}</p>
        <h3 id={`ladder-${stop.id}`} className={cn("mt-1 text-heading-3 transition-colors duration-300", active ? "text-ink" : "text-ink-2")}>
          {stop.headline}
        </h3>
        <p className="mt-3 text-small text-ink">When the grid goes, so do the lights, fans, TV and fridge. Move along to see what each Lith-On system keeps running.</p>
        <div className="mt-auto pt-5">
          <Link href="/products/home#finder" className={cn("group inline-flex min-h-10 items-center gap-2 text-small font-[500] text-lithon-blue rounded-sm", focusRing)}>
            Find the right system
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

const CARDS = STOPS.flatMap((stop): { stop: Stop; p: HomeProduct | null }[] => {
  if (stop.id === POWER_CUT) {
    return [{ stop, p: null }];
  }
  const p = homeProduct(stop.id);
  return p ? [{ stop, p }] : [];
});

export function HomeLadder() {
  const [active, setActive] = useState(0);
  const seekRef = useRef<RailSeek | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  /*
   * End spacer: lets every card, the last included, snap to the left edge,
   * so rail progress i / LAST is exactly card i and the axis stays in step.
   */
  useEffect(() => {
    const wrap = railRef.current;
    const items = wrap ? [...wrap.querySelectorAll<HTMLElement>("[data-rail-item]")] : [];
    const spacer = wrap?.querySelector<HTMLElement>("[data-ladder-spacer]");
    const viewport = items[0]?.parentElement?.parentElement;
    if (!(spacer && viewport) || items.length < 2) {
      return;
    }
    const size = () => {
      const cs = getComputedStyle(viewport);
      const inner = viewport.clientWidth - Number.parseFloat(cs.paddingLeft) - Number.parseFloat(cs.paddingRight);
      const gap = items[1].offsetLeft - items[0].offsetLeft - items[0].offsetWidth;
      spacer.style.width = `${Math.max(0, inner - items[0].offsetWidth - gap)}px`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);
  const onProgress = useCallback((progress: number, trackEnd: number) => {
    setActive(Math.round(Math.min(1, progress / trackEnd) * LAST));
  }, []);
  const go = (i: number) => {
    setActive(i);
    seekRef.current?.(i / LAST, true);
  };
  const stop = STOPS[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-5">
        <SectionIntro title={<span id="ladder-title">From one room to the whole home</span>} lead="Pick how much of your home you want to keep running in a power cut." />
        <figure className="mt-8">
          <LadderHouse lit={new Set(stop.lit)} caption={stop.caption} />
          <figcaption aria-live="polite" className="mt-3 min-h-[3em] text-small text-ink-2">
            {stop.caption}
          </figcaption>
        </figure>
        {/* The axis: a "Power cut" pill, then home sizes instead of kWh */}
        <div className="-mx-4 mt-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          <div className="relative min-w-[480px]">
          <span aria-hidden="true" className="absolute top-[11px] right-[6%] left-[60px] h-px bg-line-strong" />
          <ol className="relative flex items-start">
            {STOPS.map((s, i) => {
              const current = i === active;
              if (s.id === POWER_CUT) {
                return (
                  <li key={s.id} className="relative mr-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={current ? "step" : undefined}
                      className={cn(
                        "-mt-[3px] inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-[0.8125rem] font-[600] whitespace-nowrap transition-colors duration-300 motion-reduce:transition-none",
                        current ? "border-[#323A4A] bg-[#323A4A] text-[#F4EEDB]" : "border-line-strong bg-canvas text-ink-2 hover:border-ink-3",
                        focusRing
                      )}
                    >
                      <ZapOff className="size-3.5" aria-hidden="true" />
                      {s.axis}
                    </button>
                  </li>
                );
              }
              return (
                <li key={s.id} className="relative flex flex-1 justify-center">
                  <button type="button" onClick={() => go(i)} aria-current={current ? "step" : undefined} className={cn("group flex min-h-11 flex-col items-center gap-2 rounded-sm px-1 text-center", focusRing)}>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-[22px] rounded-full border-2 bg-canvas transition-[border-color,background-color] duration-300 motion-reduce:transition-none",
                        current ? "border-lithon-blue bg-lithon-blue shadow-ring-canvas" : "border-line-strong group-hover:border-ink-3"
                      )}
                    />
                    <span className={cn("text-[0.8125rem] leading-tight whitespace-nowrap", current ? "font-[600] text-ink" : "text-ink-3 group-hover:text-ink-2")}>{s.axis}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          </div>
        </div>
      </div>

      <div ref={railRef} className="min-w-0 lg:col-span-7">
        <HorizontalRail label="Home range, from small to large" controlRef={seekRef} onProgress={onProgress}>
          {CARDS.map(({ stop: s, p }, i) => (
            <RailItem key={s.id} className="w-[80vw] sm:w-[50vw] lg:w-[340px]">
              {p ? <StopCard stop={s} p={p} active={i === active} /> : <PowerCutCard stop={s} active={i === active} />}
            </RailItem>
          ))}
          <div data-ladder-spacer="" aria-hidden="true" className="shrink-0" />
        </HorizontalRail>
        <p className="mt-6 border-t border-line pt-5 text-small text-ink-2">
          Already have an inverter?{" "}
          <Link href="/products/home#batteries" className={cn("font-[500] text-lithon-blue underline-offset-4 hover:underline rounded-sm", focusRing)}>
            Swap its lead-acid battery for lithium
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
