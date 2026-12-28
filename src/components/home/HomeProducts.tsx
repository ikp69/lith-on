"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { type KeyboardEvent, type PointerEvent, type RefObject, useCallback, useRef, useState } from "react";
import { HomeRangeStrip } from "@/components/home/HomeRangeStrip";
import { ActiveOnView } from "@/components/motion/ActiveOnView";
import { Button } from "@/components/system/Button";
import { HorizontalRail, type RailSeek, RailItem } from "@/components/system/HorizontalRail";
import { SectionIntro } from "@/components/system/SectionIntro";
import { MORE_PRODUCTS } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * HOME-04 Product rail (audit §5). The homepage's second and last scroll
 * experience (M5): pinned and scroll-driven on desktop, native swipe with snap
 * on touch. Signature element: one logarithmic capacity axis under the rail
 * whose marker follows the rail's progress.
 * Specs from LITHON_DATA_VAULT.md §3 product table only.
 */

interface RailProduct {
  slug: string;
  name: string;
  /** Capacity in kWh, for the axis. */
  kwh: number;
  capacity: string;
  capacityUnit: string;
  capacityNote?: string;
  axisLabel: string;
  power: string;
  format: string;
  /** Catalogue render, background removed (data-sources/Lith-On Catalogue). */
  image: { src: string; width: number; height: number; alt: string };
}

const PRODUCTS: RailProduct[] = [
  {
    slug: "lithon-50",
    name: "Lith-On-50 Compact ESS",
    kwh: 50,
    capacity: "50",
    capacityUnit: "kWh",
    capacityNote: "Scalable",
    axisLabel: "50 kWh",
    power: "48 kW",
    format: "Modular compact cabinet, indoor or outdoor",
    image: { src: "/images/vivek/products/lithon-50-angle-left-square-trim.webp", width: 1078, height: 1443, alt: "Lith-On-50 compact energy storage cabinet" },
  },
  {
    slug: "ci-261",
    name: "Lith-On C&I",
    kwh: 261,
    capacity: "261",
    capacityUnit: "kWh",
    axisLabel: "261",
    power: "125 kW",
    format: "Outdoor all-in-one IP55 cabinet",
    image: { src: "/images/vivek/products/lt215-front-square-trim.webp", width: 841, height: 1420, alt: "Lith-On C&I all-in-one energy storage cabinet with ventilation grille" },
  },
  {
    slug: "lithon-1mwh",
    name: "Lith-On 1 MWh",
    kwh: 1000,
    capacity: "1",
    capacityUnit: "MWh",
    axisLabel: "1 MWh",
    power: "500 kW",
    format: "Modular weatherproof container",
    image: { src: "/images/vivek/products/magna-ci-260-angle-square-trim.webp", width: 1046, height: 1402, alt: "Lith-On 1 MWh outdoor cabinet with control display" },
  },
  {
    slug: "max-20hc",
    name: "Max-20HC-5000",
    kwh: 5000,
    capacity: "5",
    capacityUnit: "MWh",
    axisLabel: "5 MWh",
    power: "2.5 MW",
    format: "20-ft high-cube ISO container",
    image: { src: "/images/vivek/products/max-20hc-front-wide-trim.webp", width: 1631, height: 861, alt: "Max-20HC-5000 energy storage system in a 20-ft container" },
  },
];

/** Axis spans 10 kWh to 10 MWh on a log10 scale. */
const axisPos = (kwh: number) => ((Math.log10(kwh) - 1) / 3) * 100;
const POSITIONS = PRODUCTS.map((p) => axisPos(p.kwh));
const TICKS = [
  { label: "10 kWh", at: 0 },
  { label: "100 kWh", at: 100 / 3 },
  { label: "1 MWh", at: 200 / 3 },
  { label: "10 MWh", at: 100 },
];

/**
 * Concave corner that joins the white notch to the grey panel: canvas fills
 * the square outside a quarter circle centred on its top-right corner.
 */
const NOTCH_CURVE = "radial-gradient(circle at 100% 0, transparent 23.5px, var(--color-canvas) 24px)";

/**
 * Grey media panel with the capacity and name tucked into a white notch cut
 * from its bottom-left corner; the product render sits to the right.
 */
function ProductMedia({ product, active }: { product: RailProduct; active: boolean }) {
  const landscape = product.image.width > product.image.height;
  return (
    <div className="relative aspect-[5/6] overflow-hidden rounded-media bg-surface sm:aspect-[4/5] lg:aspect-auto lg:h-[clamp(300px,calc(100svh-400px),460px)]">
      <div className={cn("absolute inset-0 flex items-start justify-end pr-[5%]", landscape ? "pt-[14%]" : "pt-[7%]")}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          sizes="(min-width: 1024px) 480px, 82vw"
          quality={75}
          className={cn("object-contain mix-blend-multiply", landscape ? "h-auto w-[66%]" : "h-[78%] w-auto max-w-[38%]")}
        />
      </div>
      <div className="absolute bottom-0 left-0 max-w-[55%] rounded-tr-[24px] bg-canvas pt-4 pr-6 pl-4 sm:pr-8 sm:pl-5">
        <span aria-hidden="true" className="absolute bottom-full left-0 size-6" style={{ background: NOTCH_CURVE }} />
        <span aria-hidden="true" className="absolute bottom-0 left-full size-6" style={{ background: NOTCH_CURVE }} />
        <p className="tabular flex items-baseline gap-x-[0.12em] whitespace-nowrap text-stat-l text-ink" style={{ fontSize: "calc(var(--text-stat-l) * 0.85)" }}>
          <span>{product.capacity}</span>
          <span className="text-[0.32em] font-[500] tracking-normal">{product.capacityUnit}</span>
          {product.capacityNote && <span className="ml-2 text-[0.28em] font-[500] tracking-normal text-ink-3">{product.capacityNote}</span>}
        </p>
        <h3 id={`rail-${product.slug}`} className={cn("mt-1 text-heading-3 transition-colors duration-300", active ? "text-ink" : "text-ink-2")}>
          {product.name}
        </h3>
      </div>
    </div>
  );
}

function ProductItem({ product, active }: { product: RailProduct; active: boolean }) {
  return (
    <article aria-labelledby={`rail-${product.slug}`} className="flex h-full flex-col">
      <ProductMedia product={product} active={active} />
      <div className="mt-5 flex flex-1 flex-col">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-4 pl-4 text-small sm:pl-5">
          <dt className="text-ink-3">Power</dt>
          <dd className="tabular text-ink">{product.power}</dd>
          <dt className="text-ink-3">Format</dt>
          <dd className="text-ink">{product.format}</dd>
        </dl>
        <div className="mt-auto pt-5 pl-4 sm:pl-5">
          <Button href={`/products/${product.slug}`} variant="tertiary">
            View {product.name}
          </Button>
        </div>
      </div>
    </article>
  );
}

const LAST = PRODUCTS.length - 1;

const FIRST_AT = POSITIONS[0];
const LAST_AT = POSITIONS[LAST];
/**
 * Pinned tail after the track stops: the marker keeps moving from the last
 * product to the 10 MWh end at the same speed, then the section unpins.
 */
const TAIL_RATIO = (100 - LAST_AT) / (LAST_AT - FIRST_AT);
/**
 * Share of the tail spent moving to 10 MWh; the rest holds the marker at the
 * end (still pinned) so it visibly arrives before the section scrolls away.
 */
const TAIL_TRAVEL = 0.7;

/**
 * Axis position (0–100) to rail progress (0–1). Product dots occupy
 * [0, trackEnd]; the stretch past the last product maps to the pinned tail.
 */
function axisToProgress(at: number, trackEnd: number) {
  if (at <= FIRST_AT) {
    return 0;
  }
  for (let i = 0; i < LAST; i++) {
    if (at <= POSITIONS[i + 1]) {
      return ((i + (at - POSITIONS[i]) / (POSITIONS[i + 1] - POSITIONS[i])) / LAST) * trackEnd;
    }
  }
  return Math.min(1, trackEnd + ((at - LAST_AT) / (100 - LAST_AT)) * (1 - trackEnd) * TAIL_TRAVEL);
}

/** Rail progress to the marker's axis position (0–100). */
function progressToAxis(progress: number, trackEnd: number) {
  if (progress > trackEnd && trackEnd < 1) {
    const t = Math.min(1, (progress - trackEnd) / ((1 - trackEnd) * TAIL_TRAVEL));
    return LAST_AT + t * (100 - LAST_AT);
  }
  const f = (progress / trackEnd) * LAST;
  const i = Math.min(LAST - 1, Math.floor(f));
  return POSITIONS[i] + (POSITIONS[i + 1] - POSITIONS[i]) * (f - i);
}

const KEY_STEP: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

function CapacityAxis({ progress, trackEnd, seekRef }: { progress: number; trackEnd: number; seekRef: RefObject<RailSeek | null> }) {
  const axisRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const shown = drag ?? progress;

  // Marker glides between product positions as the rail moves, then on to
  // the 10 MWh end during the pinned tail.
  const markerAt = progressToAxis(shown, trackEnd);
  const active = Math.round(Math.min(1, shown / trackEnd) * LAST);

  const progressAt = (clientX: number) => {
    const rect = axisRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) {
      return shown;
    }
    return axisToProgress(((clientX - rect.left) / rect.width) * 100, trackEnd);
  };

  const goTo = (index: number) => {
    const target = Math.min(LAST, Math.max(0, index));
    seekRef.current?.((target / LAST) * trackEnd, true);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = progressAt(e.clientX);
    setDrag(p);
    seekRef.current?.(p, false);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag === null) {
      return;
    }
    const p = progressAt(e.clientX);
    setDrag(p);
    seekRef.current?.(p, false);
  };

  const endDrag = () => {
    if (drag === null) {
      return;
    }
    // Snap to the nearest product; a release past the last product (the
    // pinned tail) stays where it was dropped.
    if (drag <= trackEnd) {
      goTo(Math.round((drag / trackEnd) * LAST));
    }
    setDrag(null);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let target: number | null = null;
    if (e.key in KEY_STEP) {
      target = active + KEY_STEP[e.key];
    } else if (e.key === "Home") {
      target = 0;
    } else if (e.key === "End") {
      target = LAST;
    }
    if (target !== null) {
      e.preventDefault();
      goTo(target);
    }
  };

  const current = PRODUCTS[active];

  return (
    <figure className="mt-6 lg:mt-8">
      <div
        role="slider"
        tabIndex={0}
        aria-label="Browse products by capacity per unit"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={LAST}
        aria-valuenow={active}
        aria-valuetext={`${current.name}, ${current.capacity} ${current.capacityUnit}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        className={cn(
          "group -mx-1 cursor-grab touch-pan-y rounded-sm px-1 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue",
          drag !== null && "cursor-grabbing"
        )}
      >
      <div ref={axisRef} className="relative mx-1 h-16" aria-hidden="true">
        {/* product labels */}
        {PRODUCTS.map((p, idx) => {
                    return (
            <span
              key={p.slug}
              className={cn(
                "tabular absolute top-0 text-small whitespace-nowrap transition-colors duration-300",
                "-translate-x-1/2",
                idx === active ? "font-[500] text-ink" : "text-ink-3"
              )}
              style={{ left: `${POSITIONS[idx]}%` }}
            >
              {p.axisLabel}
            </span>
          );
        })}
        {/* line */}
        <div className="absolute inset-x-0 top-9 h-px bg-line-strong" />
        {/* ticks */}
        {TICKS.map((t) => (
          <span key={t.label} className="absolute top-[30px] h-2 w-px bg-line-strong" style={{ left: `${t.at}%` }} />
        ))}
        {/* product dots */}
        {PRODUCTS.map((p, idx) => (
          <span
            key={p.slug}
            className={cn(
              "absolute top-9 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-300",
              idx === active ? "border-lithon-blue bg-lithon-blue" : "border-line-strong bg-white"
            )}
            style={{ left: `${POSITIONS[idx]}%` }}
          />
        ))}
        {/* marker + handle: a full-width track translated by markerAt% of its own (= the axis) width, so the move is a transform */}
        <span
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-full motion-reduce:transition-none",
            drag === null && "transition-transform duration-200 ease-out"
          )}
          style={{ transform: `translateX(${markerAt}%)` }}
        >
          <span className="absolute top-6 left-0 h-6 w-0.5 -translate-x-1/2 rounded-full bg-lithon-blue" />
          <span
            className={cn(
              "absolute top-9 left-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-lithon-blue ring-1 ring-lithon-blue transition-[scale] duration-200 ease-out group-hover:scale-110 motion-reduce:transition-none",
              drag !== null && "scale-125"
            )}
          />
        </span>
        {/* tick labels */}
        {TICKS.map((t, idx) => (
          <span
            key={t.label}
            className={cn(
              "tabular absolute top-12 text-[0.75rem] leading-4 whitespace-nowrap text-ink-3",
              idx === 0 ? "" : idx === TICKS.length - 1 ? "-translate-x-full" : "-translate-x-1/2"
            )}
            style={{ left: `${t.at}%` }}
          >
            {t.label}
          </span>
        ))}
      </div>
      </div>
      <figcaption className="mt-1 text-small text-ink-3">Capacity per unit, logarithmic scale</figcaption>
    </figure>
  );
}

/**
 * Phones and tablets: the four families as a
 * capacity ladder, smallest to largest, all in view at once. Each row links to
 * its product; its bar shows capacity per unit on the desktop axis's log scale
 * (10 kWh to 10 MWh), and the bars grow in turn when the list comes on screen.
 */
function ProductLadder() {
  return (
    <ActiveOnView amount={0.3} delay={200} className="lg:hidden">
      <ul className="border-line border-b">
        {PRODUCTS.map((p, idx) => {
          const landscape = p.image.width > p.image.height;
          return (
            <li key={p.slug} className="border-line border-t">
              <Link
                href={`/products/${p.slug}`}
                className="group/row flex items-center gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm"
              >
                <div className="relative flex h-32 w-28 shrink-0 items-center justify-center overflow-hidden rounded-media bg-surface">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    sizes="112px"
                    quality={75}
                    className={cn("object-contain mix-blend-multiply", landscape ? "h-auto w-[88%]" : "h-[80%] w-auto")}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="tabular flex items-baseline gap-x-1 text-heading-1 text-ink">
                    <span>{p.capacity}</span>
                    <span className="text-[0.42em] font-[500] tracking-normal">{p.capacityUnit}</span>
                    {p.capacityNote && <span className="ml-1 text-[12px] font-[500] tracking-normal text-ink-3">{p.capacityNote}</span>}
                  </p>
                  <h3 className="mt-1 text-body font-[500] text-ink transition-colors group-hover/row:text-lithon-blue">{p.name}</h3>
                  <p className="mt-0.5 text-small text-pretty text-ink-3">
                    <span className="tabular text-ink-2">{p.power}</span> · {p.format}
                  </p>
                  <span aria-hidden="true" className="mt-3 block h-1 overflow-hidden rounded-full bg-line">
                    <span
                      className="block h-full origin-left scale-x-0 rounded-full bg-lithon-blue group-data-[active=true]:scale-x-100 motion-safe:transition-transform motion-safe:duration-[900ms] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:scale-x-100"
                      style={{ width: `${POSITIONS[idx]}%`, transitionDelay: `${idx * 120}ms` }}
                    />
                  </span>
                </div>
                <ChevronRight className="size-5 shrink-0 text-ink-3 transition-transform group-hover/row:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[13px] text-ink-3">Bars: capacity per unit, 10 kWh to 10 MWh, logarithmic scale.</p>
    </ActiveOnView>
  );
}

/** Phones and tablets: the capacity ladder. Desktop: the pinned rail with its capacity axis. */
export function HomeProducts() {
  const seekRef = useRef<RailSeek | null>(null);
  const [rail, setRail] = useState({ progress: 0, trackEnd: 1 });

  // Scrubbed progress from the rail (pinned timeline or native scroll).
  const onProgress = useCallback((progress: number, trackEnd: number) => {
    setRail((prev) => (prev.progress === progress && prev.trackEnd === trackEnd ? prev : { progress, trackEnd }));
  }, []);

  const active = Math.round(Math.min(1, rail.progress / rail.trackEnd) * LAST);

  return (
    <section aria-labelledby="home-products-title" data-ground-v2="studio" className="section bg-canvas">
      <div className="container-site">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <SectionIntro
            title={<span id="home-products-title">Four product families, 50 kWh to 5 MWh</span>}
            lead="Cabinets and containers, each assembled and tested at our Ghaziabad plant. The full range runs from home batteries to 10 MWh containers."
            className="mb-8 lg:mb-10"
          />
          <div className="mb-10 lg:mb-12 lg:shrink-0">
            <Button href="/products/battery-energy-storage-systems" variant="tertiary">
              All storage systems
            </Button>
          </div>
        </div>
        <ProductLadder />
        <div className="hidden lg:block">
          <HorizontalRail
            label="Lith-On product families"
            scrollDriven
            bleed
            controlRef={seekRef}
            tailRatio={TAIL_RATIO}
            onProgress={onProgress}
            footer={<CapacityAxis progress={rail.progress} trackEnd={rail.trackEnd} seekRef={seekRef} />}
          >
            {PRODUCTS.map((p, idx) => (
              <RailItem key={p.slug} className="w-[min(82vw,360px)] md:w-[min(44vw,380px)] lg:w-[clamp(340px,34vw,480px)]">
                <ProductItem product={p} active={idx === active} />
              </RailItem>
            ))}
          </HorizontalRail>
        </div>
        <div className="mt-10 border-t border-line pt-5 lg:flex lg:items-baseline lg:gap-8">
          <p className="text-small font-[500] text-ink lg:shrink-0">Also in the range</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 lg:mt-0">
            {MORE_PRODUCTS.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="inline-flex min-h-11 items-center gap-2 text-small lg:min-h-9 lg:items-baseline text-ink-2 underline-offset-4 hover:text-lithon-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm"
                >
                  {p.label}
                  <span className="tabular text-ink-3">{p.meta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Phones: one line to the home range (design.md §2a: cross-links are one line) */}
            <p className="mt-10 border-t border-line pt-5 text-body text-ink-2 lg:hidden">
              Looking for home backup?{" "}
              <Link
                href="/products/home"
                className="group inline-flex min-h-11 items-center gap-1.5 font-[500] text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
              >
                See the home range
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </p>
            <div className="hidden lg:block">
              <HomeRangeStrip />
            </div>
      </div>
    </section>
  );
}
