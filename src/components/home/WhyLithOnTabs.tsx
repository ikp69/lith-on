"use client";

import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/system/Button";
import { VoltyPose } from "@/components/volty/VoltyPose";
import { HOME_LITHIUM_STATS } from "@/data/comparisons";
import { HOME_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { AUDIENCE_TABS, type Audience, AudienceTabs, audiencePanelId, audienceTabId } from "./AudienceTabs";

/**
 * HOME-02b Why Lith-On, for both audiences (approved 17 Dec 2026; replaced the
 * single-audience WhyBento).
 *
 * One heading, two tabs (design.md §2a labels). Each tab keeps the approved
 * WhyBento layout: facts list and a short company paragraph on the left, a
 * product frame and a proof strip on the right.
 * - "For business & utilities": exactly today's section (FAMILY, GLANCE, CERTS).
 * - "For homes & shops": the same slots filled from the home range only:
 *   src/data/home-products.ts (6,000+ cycles, 10+ years, 5-year warranty,
 *   maintenance free, 12/24/48 V retrofit), HOME_NAV cut-outs and the three
 *   catalogue figures in HOME_LITHIUM_STATS. "Built in Ghaziabad" for the home
 *   range: owner, 17 Dec 2026. No certifications are claimed for the home range
 *   (owner chose to leave them off), so its strip compares with lead-acid instead.
 * On desktop both panels share one grid cell, so the section keeps the taller
 * panel's height and nothing below jumps when the tab changes. On phones the
 * inactive panel leaves the layout instead, so the shorter tab has no empty gap. The hidden panel is
 * `inert` and invisible, so it is out of the tab order and the accessibility tree.
 *
 * VOLTY: one sitting pose for the whole section, not one per frame. It stays
 * mounted and is moved onto the active tab's frame, so switching tabs never
 * unmounts him (which made the roaming VOLTY slide off and hop back on).
 * Business facts from content/about.md, content/why-lith-on.md and
 * LITHON_DATA_VAULT.md §1–2; product names and capacities per design.md §12.
 */

export const FAMILY = [
  { src: "/images/vivek/products/lithon-50-angle-left-square-trim.webp", w: 1078, h: 1443, name: "Lith-On-50", cap: "50 kWh", height: "clamp(130px, min(13vw, 17.5svh), 190px)" },
  { src: "/images/vivek/products/lt215-front-square-trim.webp", w: 841, h: 1420, name: "Lith-On C&I", cap: "261 kWh", height: "clamp(145px, min(15vw, 20.2svh), 218px)" },
  { src: "/images/vivek/products/magna-ci-260-angle-square-trim.webp", w: 1046, h: 1402, name: "Lith-On 1 MWh", cap: "1 MWh", height: "clamp(160px, min(17vw, 23svh), 245px)" },
  { src: "/images/vivek/products/max-20hc-front-wide-trim.webp", w: 1631, h: 861, name: "Max-20HC-5000", cap: "5.0 MWh", height: "clamp(92px, min(9.5vw, 12.8svh), 138px)" },
];

/* Offices per owner instruction (4 Dec 2026); LITHON_DATA_VAULT.md §2 (LFP, 8,000+ cycles C&I / 6,000+ residential at 88–90% DoD). */
export const GLANCE = [
  { k: "Corporate office", v: "Sector 136, Noida" },
  { k: "Registered office", v: "Ghaziabad, Uttar Pradesh" },
  { k: "Cell chemistry", v: "LiFePO4, 8,000+ cycles (C&I) / 6,000+ (residential)" },
  { k: "Leadership", v: "IIT alumni, 40+ cumulative years of engineering experience" },
];

/* The seven-certification wall (owner, 5 Dec 2026), shown as a compact strip under the product family. */
export const CERTS = [
  { k: "IEC 61508", v: "Functional safety" },
  { k: "IEC 61850", v: "Grid communication" },
  { k: "IEC 62619", v: "Battery safety" },
  { k: "IEC 61439-1", v: "LV switchgear, 2020" },
  { k: "ISO 9001", v: "Quality, 2015" },
  { k: "ISO 14001", v: "Environment, 2015" },
  { k: "BIS", v: "Indian standards compliance" },
];

export const HOME_GLANCE = [
  { k: "Battery life", v: "6,000+ charge cycles, 10+ years" },
  { k: "Warranty", v: "5-year standard warranty" },
  { k: "Upkeep", v: "Maintenance free: no water top-up, no acid" },
  { k: "Fits", v: "Replaces a 12 V, 24 V or 48 V lead-acid battery in your inverter" },
];

/**
 * Cut-out heights for the home family, to scale: real heights 275 mm (photo 91% product),
 * 565, 1,477 and 630 mm (src/data/home-products.ts), against the tallest at the full height.
 */
const HOME_FULL = "clamp(130px, min(13vw, 17.5svh), 190px)";
const HOME_HEIGHTS = [0.205, 0.383, 1, 0.427].map((k) => (k === 1 ? HOME_FULL : `calc(${HOME_FULL} * ${k})`));

function Glance({ rows }: { rows: { k: string; v: string }[] }) {
  return (
    <dl className="border-line border-b">
      {rows.map((g) => (
        <div key={g.k} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-line border-t py-2">
          <dt className="text-small text-ink-3">{g.k}</dt>
          <dd className="text-body text-ink">{g.v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The product frame on `surface`; the section's VOLTY sits on its top edge (design.md §18). */
function Frame({ audience, items, caption }: { audience: Audience; items: { key: string; src: string; alt: string; name: string; cap: string; height: string }[]; caption: string }) {
  return (
    <div className="mt-2 lg:mt-0">
      <figure data-why-frame={audience} className="rounded-media bg-surface px-6 pt-10 pb-5 sm:px-10 lg:pt-8">
        {/* Each item spans two subgrid rows (photo, caption), so photos share a baseline
            and captions share a top line even when a name wraps to two lines. */}
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-x-4">
          {items.map((p) => (
            <li key={p.key} className="row-span-2 grid min-w-0 grid-rows-subgrid gap-y-3">
              <div className="relative w-full self-end bg-surface" style={{ height: p.height }}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 15vw, (min-width: 640px) 22vw, 45vw" quality={80} className="object-contain object-bottom mix-blend-multiply" />
              </div>
              <div className="w-full pt-2.5 text-center">
                <p className="text-small text-ink">{p.name}</p>
                <p className="tabular text-small text-ink-2">{p.cap}</p>
              </div>
            </li>
          ))}
        </ul>
        <figcaption className="sr-only">{caption}</figcaption>
      </figure>
    </div>
  );
}

function businessParts() {
  return {
    facts: <Glance rows={GLANCE} />,
    words: (
      <>
        <p className="text-pretty text-lead text-ink">
          Lith-On Bharat Energy is an Indian manufacturer and integrator of lithium battery packs and turnkey battery energy storage systems,
          designed in Noida and built in Ghaziabad.
        </p>
        <p className="mt-3 text-pretty text-body text-ink-2">
          Founded in 2022, we deliver safe, scalable LiFePO4 storage that helps commercial and industrial sites cut diesel use, manage peak
          demand and keep power continuous.
        </p>
        <div className="mt-5">
          <Button href="/about" variant="tertiary">
            More about Lith-On
          </Button>
        </div>
      </>
    ),
    frame: (
      <Frame
        items={FAMILY.map((p) => ({ key: p.name, src: p.src, alt: `${p.name} energy storage system`, name: p.name, cap: p.cap, height: p.height }))}
        audience="business"
        caption="The Lith-On product family, from a 50 kWh cabinet to a 5.0 MWh container."
      />
    ),
    strip: (
      <article className="rounded-media border border-line bg-canvas px-6 py-4 sm:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <ShieldCheck aria-hidden="true" className="size-5 self-center text-lithon-blue" strokeWidth={1.5} />
          <h3 className="text-heading-3 text-ink">Certified for critical sites</h3>
          <p className="text-small text-ink-3">Seven international and Indian standards</p>
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-4">
          {CERTS.map((c) => (
            <li key={c.k} className="border-line border-t py-2 lg:py-1.5">
              <p className="tabular text-[17px] leading-snug font-[500] tracking-[-0.01em] text-ink">{c.k}</p>
              <p className="text-label text-ink-3">{c.v}</p>
            </li>
          ))}
        </ul>
      </article>
    ),
  };
}

function homeParts() {
  return {
    facts: <Glance rows={HOME_GLANCE} />,
    words: (
      <>
        <p className="text-pretty text-lead text-ink">
          Lith-On makes lithium batteries and inverters for homes, shops and small offices, built in Ghaziabad. Our home batteries use
          LiFePO4 cells, the same chemistry as our storage systems.
        </p>
        <p className="mt-3 text-pretty text-body text-ink-2">
          Replace a lead-acid battery, add backup for power cuts or store your solar. Buy from a Lith-On dealer, or ask us on WhatsApp and we
          will help you choose a model.
        </p>
        <div className="mt-5">
          <Button href="/products/home" variant="tertiary">
            See the home range
          </Button>
        </div>
      </>
    ),
    frame: (
      <Frame
        items={HOME_NAV.map((h, i) => ({ key: h.href, src: h.image ?? "", alt: h.label, name: h.label, cap: h.meta ?? "", height: HOME_HEIGHTS[i] ?? HOME_HEIGHTS[0] }))}
        audience="home"
        caption="The Lith-On home range: lithium batteries, inverters with a built-in battery, hybrid solar inverters and off-grid inverters."
      />
    ),
    strip: (
      <article className="rounded-media border border-line bg-canvas px-6 py-4 sm:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-heading-3 text-ink">Lithium against lead-acid</h3>
          <p className="text-small text-ink-3">Typical values for a home inverter battery</p>
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-x-4">
          {HOME_LITHIUM_STATS.map((s) => (
            <li key={s.label} className="border-line border-t py-2 lg:py-1.5">
              <p className="tabular text-[17px] leading-snug font-[500] tracking-[-0.01em] text-ink">{s.value}</p>
              <p className="text-label text-ink-3">{s.label}</p>
            </li>
          ))}
        </ul>
      </article>
    ),
  };
}

/** One panel: the WhyBento grid with the tab's facts, words, frame and strip. */
function Panel({ id, labelledBy, active, parts }: { id: string; labelledBy: string; active: boolean; parts: Record<"facts" | "words" | "frame" | "strip", ReactNode> }) {
  return (
    <div
      id={id}
      role="tabpanel"
      aria-labelledby={labelledBy}
      inert={!active}
      className={cn(
        "col-start-1 row-start-1 grid grid-cols-1 gap-8 transition-opacity duration-300 ease-out motion-reduce:transition-none lg:grid-cols-12 lg:gap-x-6 lg:gap-y-4",
        active ? "visible opacity-100" : "invisible opacity-0 max-lg:hidden"
      )}
    >
      <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-6 lg:pr-4">
        {parts.facts}
        <div>{parts.words}</div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-6 lg:gap-3">
        {parts.frame}
        {parts.strip}
      </div>
    </div>
  );
}

export function WhyLithOnTabs({ initial = "business" }: { initial?: Audience }) {
  const [active, setActive] = useState<Audience>(initial);
  const base = useId();

  const panels = { business: businessParts(), home: homeParts() };

  // Seat VOLTY on the active frame: same spot on desktop, lower or higher on phones.
  // Written straight to the anchor's style, so placing him costs no re-render.
  const wrapRef = useRef<HTMLDivElement>(null);
  const seatRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const seat = seatRef.current;
    if (!(wrap && seat)) {
      return;
    }
    const place = () => {
      const frame = wrap.querySelector<HTMLElement>(`[data-why-frame="${active}"]`);
      if (!frame) {
        return;
      }
      const w = wrap.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      seat.style.top = `${f.top - w.top}px`;
      seat.style.left = `${f.left - w.left}px`;
      seat.style.width = `${f.width}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [active]);

  return (
    <div>
      <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        <h2 id="why-lithon-title" className="min-w-0 text-display-l text-ink [overflow-wrap:break-word]">
          Why Lith-On
        </h2>
        <AudienceTabs base={base} active={active} onChange={setActive} label="Why Lith-On for" />
      </Reveal>

      <Reveal delay={0.09} className="mt-6 lg:mt-8">
        <div ref={wrapRef} className="relative grid">
          {AUDIENCE_TABS.map((t) => (
            <Panel key={t.id} id={audiencePanelId(base, t.id)} labelledBy={audienceTabId(base, t.id)} active={active === t.id} parts={panels[t.id]} />
          ))}
          {/* The section's one VOLTY, perched on the active frame's top edge; seat line ~62% down the
              pose. Desktop: at the frame's left end, clear of the tab switch above its right end. */}
          <div ref={seatRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 w-full">
            <VoltyPose
              pose="sitting"
              displayHeight={140}
              className="absolute top-0 right-[6%] h-[100px] -translate-y-[62%] sm:h-[120px] lg:right-auto lg:left-[5%] lg:h-[130px]"
            />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
