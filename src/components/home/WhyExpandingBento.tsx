"use client";

import {
  BadgeCheck,
  BatteryCharging,
  Boxes,
  Droplets,
  Factory,
  GraduationCap,
  Hourglass,
  House,
  type LucideIcon,
  Plug,
  ShieldCheck,
} from "lucide-react";
import { domMax, LazyMotion, MotionConfig, m } from "motion/react";
import Image from "next/image";
import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/system/Button";
import { VoltyPose } from "@/components/volty/VoltyPose";
import { HOME_WHATSAPP_MESSAGE, whatsappLink } from "@/data/home-products";
import { HOME_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { AUDIENCE_TABS, type Audience, AudienceTabs, audiencePanelId, audienceTabId } from "./AudienceTabs";
import { CERTS, FAMILY, GLANCE } from "./WhyLithOnTabs";

/**
 * HOME-02b Why Lith-On as an expanding bento (approved 17 Dec 2026; live on the
 * homepage, also on /design-system#WhyBento2).
 *
 * Same two audience tabs as the live section. Each tab is a bento of five tiles;
 * one is always open. Tapping a small tile opens it: it moves to the top-left and
 * grows to 2×2, the open one shrinks back, and the rest slide into the gaps
 * (motion layout animation, spring without bounce; none with reduced motion).
 *
 *   desktop (4 columns)          phone (2 columns)
 *   ┌────────┬────┬────┐         ┌──────────┐
 *   │  open  │ b  │ c  │         │   open   │
 *   │  2×2   ├────┼────┤         ├────┬─────┤
 *   │        │ d  │ e  │         │ b  │ c   │
 *   └────────┴────┴────┘         ├────┼─────┤
 *                                │ d  │ e   │
 *                                └────┴─────┘
 *
 * Every tile's full text is in the HTML (closed tiles keep it `hidden`), so search
 * engines and screen readers get all of it. Each tile's header is one button with
 * aria-expanded, stretched over the whole closed tile. Facts: the same sources as
 * WhyLithOnTabs plus src/data/comparisons.ts (typical lead-acid values).
 */

type Tone = "surface" | "blue" | "plain";

interface Tile {
  id: string;
  icon: LucideIcon;
  label: string;
  title: string;
  sub: string;
  tone: Tone;
  /** Small picture or figure for the closed tile (decorative: the same facts are in `detail`). */
  mini: ReactNode;
  detail: ReactNode;
}

const TONE: Record<Tone, string> = {
  surface: "bg-surface",
  blue: "bg-surface-blue-grey",
  plain: "bg-canvas ring-1 ring-line ring-inset",
};

const SPRING = { type: "spring", duration: 0.55, bounce: 0 } as const;

/* ---------- small building blocks ---------- */

function CutOuts({ items, large }: { items: { key: string; src: string; alt: string; name: string; cap: string }[]; large: boolean }) {
  return (
    <ul className={cn("grid grid-cols-4 items-end", large ? "gap-3 sm:gap-5" : "gap-1.5")}>
      {items.map((p) => (
        <li key={p.key} className="flex min-w-0 flex-col items-center">
          <div className={cn("relative w-full bg-surface", large ? "h-28 sm:h-36 lg:h-44" : "h-12 lg:h-16")}>
            <Image src={p.src} alt={large ? p.alt : ""} fill sizes={large ? "(min-width: 1024px) 12vw, 22vw" : "80px"} quality={80} className="object-contain object-bottom mix-blend-multiply" />
          </div>
          {large && (
            <div className="mt-2 w-full pt-2 text-center">
              <p className="text-[13px] leading-snug text-ink sm:text-small">{p.name}</p>
              <p className="tabular text-[13px] text-ink-2 sm:text-small">{p.cap}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Lithium against lead-acid as two bars; widths from the cited figures, lead-acid at its upper value. */
function VersusBars({ ours, theirs, oursText, theirsText, large }: { ours: number; theirs: number; oursText: string; theirsText: string; large: boolean }) {
  const rows = [
    { name: "Lith-On LiFePO4", v: ours, t: oursText, bar: "bg-lithon-blue" },
    { name: "Lead-acid, typical", v: theirs, t: theirsText, bar: "bg-ink-3" },
  ];
  return (
    <div className={cn("space-y-2", large && "space-y-3")}>
      {rows.map((r) => (
        <div key={r.name}>
          {large && (
            <p className="flex justify-between gap-3 text-small">
              <span className="text-ink-2">{r.name}</span>
              <span className="tabular text-ink">{r.t}</span>
            </p>
          )}
          <div className={cn("mt-1 rounded-full bg-line", large ? "h-2.5" : "h-1.5")}>
            <div className={cn("h-full rounded-full", r.bar)} style={{ width: `${Math.max(4, (r.v / ours) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Compare({ rows }: { rows: { k: string; ours: string; theirs: string }[] }) {
  return (
    <dl className="border-line border-b">
      <div className="grid grid-cols-[6.5rem_1fr_1fr] gap-3 pb-1.5 text-label text-ink-3">
        <dt className="sr-only">Compared</dt>
        <dd className="col-start-2">Lith-On LiFePO4</dd>
        <dd>Lead-acid, typical</dd>
      </div>
      {rows.map((r) => (
        <div key={r.k} className="grid grid-cols-[6.5rem_1fr_1fr] items-baseline gap-3 border-line border-t py-2">
          <dt className="text-small text-ink-3">{r.k}</dt>
          <dd className="text-small text-ink">{r.ours}</dd>
          <dd className="text-small text-ink-2">{r.theirs}</dd>
        </div>
      ))}
    </dl>
  );
}

const Note = ({ children }: { children: ReactNode }) => <p className="text-[13px] leading-snug text-ink-3 sm:text-small">{children}</p>;

const Para = ({ children }: { children: ReactNode }) => <p className="max-w-[46ch] text-pretty text-body text-ink-2">{children}</p>;

/* ---------- tiles ---------- */

const familyItems = FAMILY.map((p) => ({ key: p.name, src: p.src, alt: `${p.name} energy storage system`, name: p.name, cap: p.cap }));
const homeItems = HOME_NAV.map((h) => ({ key: h.href, src: h.image ?? "", alt: h.label, name: h.label, cap: h.meta ?? "" }));

const BUSINESS: Tile[] = [
  {
    id: "family",
    icon: Boxes,
    label: "Product family",
    title: "50 kWh to 5.0 MWh",
    sub: "Four storage systems, cabinet to container",
    tone: "surface",
    mini: <CutOuts items={familyItems} large={false} />,
    detail: (
      <>
        <CutOuts items={familyItems} large />
        <Button href="/products/battery-energy-storage-systems" variant="tertiary">
          Browse storage systems
        </Button>
      </>
    ),
  },
  {
    id: "certs",
    icon: ShieldCheck,
    label: "Certified",
    title: "7 standards",
    sub: "International and Indian",
    tone: "plain",
    mini: (
      <ul className="flex flex-wrap gap-1.5">
        {CERTS.slice(0, 3).map((c) => (
          <li key={c.k} className="rounded-full bg-surface px-2 py-0.5 text-label text-ink-2">
            {c.k}
          </li>
        ))}
        <li className="rounded-full bg-surface px-2 py-0.5 text-label text-ink-3">+4</li>
      </ul>
    ),
    detail: (
      <ul className="grid grid-cols-2 gap-x-4 sm:grid-cols-3">
        {CERTS.map((c) => (
          <li key={c.k} className="border-line border-t py-2">
            <p className="tabular text-[17px] leading-snug font-[500] text-ink">{c.k}</p>
            <p className="text-label text-ink-3">{c.v}</p>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "cycles",
    icon: BatteryCharging,
    label: "Cell life",
    title: "8,000+ cycles",
    sub: "LiFePO4 cells",
    tone: "blue",
    mini: <VersusBars ours={8000} theirs={1000} oursText="8,000+" theirsText="500–1,000" large={false} />,
    detail: (
      <>
        <VersusBars ours={8000} theirs={1000} oursText="8,000+ cycles" theirsText="500–1,000 cycles" large />
        <Para>
          Lith-On storage systems are specified for 8,000+ cycles at 88–90% depth of discharge, with a 10-year manufacturer warranty.
        </Para>
      </>
    ),
  },
  {
    id: "made",
    icon: Factory,
    label: "Made here",
    title: "Built in Ghaziabad",
    sub: "Designed in Noida",
    tone: "plain",
    mini: <Note>Indian manufacturer and integrator</Note>,
    detail: (
      <>
        <Para>
          Lith-On Bharat Energy is an Indian manufacturer and integrator of lithium battery packs and turnkey battery energy storage systems.
        </Para>
        <dl className="border-line border-b">
          {GLANCE.slice(0, 2).map((g) => (
            <div key={g.k} className="grid grid-cols-[8rem_1fr] items-baseline gap-4 border-line border-t py-2">
              <dt className="text-small text-ink-3">{g.k}</dt>
              <dd className="text-body text-ink">{g.v}</dd>
            </div>
          ))}
        </dl>
        <Button href="/about" variant="tertiary">
          More about Lith-On
        </Button>
      </>
    ),
  },
  {
    id: "people",
    icon: GraduationCap,
    label: "Leadership",
    title: "40+ years",
    sub: "Of engineering, IIT alumni",
    tone: "surface",
    mini: <Note>Founded in 2022</Note>,
    detail: (
      <>
        <Para>Founded in 2022. The leadership team are IIT alumni with 40+ cumulative years of engineering experience.</Para>
        <Button href="/leadership" variant="tertiary">
          Meet the leadership
        </Button>
      </>
    ),
  },
];

const HOME: Tile[] = [
  {
    id: "range",
    icon: House,
    label: "Home range",
    title: "Batteries and inverters",
    sub: "For homes, shops and small offices",
    tone: "surface",
    mini: <CutOuts items={homeItems} large={false} />,
    detail: (
      <>
        <CutOuts items={homeItems} large />
        <Button href="/products/home" variant="tertiary">
          See the home range
        </Button>
      </>
    ),
  },
  {
    id: "life",
    icon: Hourglass,
    label: "Battery life",
    title: "10+ years",
    sub: "6,000+ charge cycles",
    tone: "blue",
    mini: <VersusBars ours={6000} theirs={600} oursText="6,000+" theirsText="500–600" large={false} />,
    detail: (
      <>
        <VersusBars ours={6000} theirs={600} oursText="6,000+ cycles, ≈10–12 years" theirsText="500–600 cycles, ≈2–3 years" large />
        <Para>One Lith-On battery outlasts 4 lead-acid replacements over 10+ years.</Para>
      </>
    ),
  },
  {
    id: "warranty",
    icon: BadgeCheck,
    label: "Warranty",
    title: "5 years",
    sub: "Standard warranty",
    tone: "plain",
    mini: <Note>On home-range batteries</Note>,
    detail: (
      <>
        <Para>Home-range batteries carry a 5-year standard warranty.</Para>
        <p className="max-w-[46ch] text-small text-ink-3">
          For warranty claims, surge protection (SPD), fuses, earthing and lightning protection must be installed. Inverters are not returnable.
        </p>
        <Button href="/warranty-and-support" variant="tertiary">
          Warranty and support
        </Button>
      </>
    ),
  },
  {
    id: "upkeep",
    icon: Droplets,
    label: "Upkeep",
    title: "No water top-up",
    sub: "Maintenance free, no acid",
    tone: "surface",
    mini: <Note>Lead-acid needs water every 4–5 months</Note>,
    detail: (
      <Compare
        rows={[
          { k: "Maintenance", ours: "None, no water top-up", theirs: "Water top-up every 4–5 months" },
          { k: "Charging", ours: "2–3 hours", theirs: "8–10 hours" },
          { k: "Safety", ours: "Stable, no acid or fumes", theirs: "Acid leakage, corrosion, fumes" },
        ]}
      />
    ),
  },
  {
    id: "fits",
    icon: Plug,
    label: "Fits your inverter",
    title: "12, 24 or 48 V",
    sub: "Replaces a lead-acid battery",
    tone: "plain",
    mini: <Note>14–15 kg against 36–48 kg for lead-acid, per ~1 kWh</Note>,
    detail: (
      <>
        <Compare rows={[{ k: "Weight, ~1 kWh", ours: "14–15 kg", theirs: "36–48 kg" }]} />
        <Para>
          Swap the lead-acid battery in the inverter you already have. Lith-On dealers sell and install the home range, built in Ghaziabad.
        </Para>
        <a
          href={whatsappLink(HOME_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-body font-[500] text-lithon-blue underline-offset-4 hover:underline"
        >
          Ask us on WhatsApp
        </a>
      </>
    ),
  },
];

const TILES: Record<Audience, Tile[]> = { business: BUSINESS, home: HOME };

const LEAD: Record<Audience, string> = {
  business: "Lithium battery packs and turnkey storage systems for commercial, industrial and utility sites.",
  home: "Lithium batteries and inverters for homes, shops and small offices.",
};

/* ---------- the bento ---------- */

function TileView({ tile, open, onOpen, moved, base }: { tile: Tile; open: boolean; onOpen: () => void; moved: boolean; base: string }) {
  const Icon = tile.icon;
  const detailId = `${base}-${tile.id}`;
  // Fade the swapped content in after the tile has started to move; not on first paint.
  const fade = moved ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.25, delay: 0.18 } } : { initial: false as const };

  return (
    <m.li
      layout
      transition={SPRING}
      data-open={open || undefined}
      className={cn(
        "relative flex min-w-0 flex-col overflow-hidden rounded-media p-4 sm:p-5",
        TONE[tile.tone],
        open ? "col-span-2 lg:row-span-2 lg:p-7" : "transition-shadow hover:shadow-card"
      )}
    >
      <m.div layout="position" transition={SPRING} className="flex flex-1 flex-col">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailId}
          onClick={onOpen}
          className={cn(
            "text-left focus-visible:outline-none",
            // A closed tile is one big button: stretch the hit area and focus ring over the tile.
            !open && "after:absolute after:inset-0 after:rounded-media focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-lithon-blue",
            open && "cursor-default rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue"
          )}
        >
          <span className="flex items-center gap-2 text-small text-ink-3">
            <Icon aria-hidden="true" className="size-4 text-lithon-blue" strokeWidth={1.5} />
            {tile.label}
          </span>
          <span className={cn("mt-2 block text-ink [overflow-wrap:break-word]", open ? "text-heading-1" : "text-[22px] leading-tight font-[500] tracking-[-0.01em] lg:text-heading-2")}>
            {tile.title}
          </span>
          <span className={cn("mt-1 block text-ink-2", open ? "text-body" : "text-[13px] leading-snug sm:text-small")}>{tile.sub}</span>
        </button>

        {!open && tile.mini && (
          <m.div key="mini" {...fade} aria-hidden="true" className="mt-auto pt-4">
            {tile.mini}
          </m.div>
        )}
        <m.div key={open ? "open" : "shut"} id={detailId} hidden={!open} {...(open ? fade : { initial: false as const })} className="mt-auto flex flex-col gap-4 pt-6">
          {tile.detail}
        </m.div>
      </m.div>
    </m.li>
  );
}

function Bento({ audience, base }: { audience: Audience; base: string }) {
  const tiles = TILES[audience];
  const [openId, setOpenId] = useState(tiles[0].id);
  const [moved, setMoved] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const open = tiles.find((t) => t.id === openId) ?? tiles[0];
  const ordered = [open, ...tiles.filter((t) => t.id !== open.id)];

  const openTile = (id: string) => {
    if (id === openId) {
      return;
    }
    setMoved(true);
    setOpenId(id);
    // On phones the opened tile moves to the top of the bento: bring it into view if that is above the screen.
    window.setTimeout(() => {
      const el = listRef.current?.querySelector<HTMLElement>("[data-open]");
      if (el && el.getBoundingClientRect().top < 72) {
        el.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    }, 350);
  };

  return (
    <ul ref={listRef} data-why-bento={audience} className="grid scroll-mt-24 auto-rows-[minmax(10.5rem,auto)] grid-cols-2 gap-3 lg:auto-rows-[15.75rem] lg:grid-cols-4 lg:gap-4 [&>li]:scroll-mt-24">
      {ordered.map((t) => (
        <TileView key={t.id} tile={t} open={t.id === open.id} onOpen={() => openTile(t.id)} moved={moved} base={`${base}-${audience}`} />
      ))}
    </ul>
  );
}

export function WhyExpandingBento({ initial = "business", headingId = "why-lithon-title" }: { initial?: Audience; headingId?: string }) {
  const [active, setActive] = useState<Audience>(initial);
  const base = useId();

  // One VOLTY for the section, seated on the open tile's top edge (always first in the
  // active bento), so neither a tab switch nor a tile swap remounts him.
  const wrapRef = useRef<HTMLDivElement>(null);
  const seatRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const seat = seatRef.current;
    if (!(wrap && seat)) {
      return;
    }
    const place = () => {
      const bento = wrap.querySelector<HTMLElement>(`[data-why-bento="${active}"]`);
      if (!bento) {
        return;
      }
      const w = wrap.getBoundingClientRect();
      const b = bento.getBoundingClientRect();
      seat.style.top = `${b.top - w.top}px`;
      seat.style.left = `${b.left - w.left}px`;
      seat.style.width = `${b.width}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [active]);

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <h2 id={headingId} className="text-display-l text-ink [overflow-wrap:break-word]">
              Why Lith-On
            </h2>
            <p className="mt-3 max-w-[40ch] text-pretty text-lead text-ink-2">{LEAD[active]}</p>
          </div>
          <AudienceTabs base={base} active={active} onChange={setActive} label="Why Lith-On for" />
        </Reveal>

        <Reveal delay={0.09} className="mt-10 lg:mt-12">
          <div ref={wrapRef} className="relative grid">
            {AUDIENCE_TABS.map((t) => {
              const on = active === t.id;
              return (
                <div
                  key={t.id}
                  id={audiencePanelId(base, t.id)}
                  role="tabpanel"
                  aria-labelledby={audienceTabId(base, t.id)}
                  inert={!on}
                  className={cn(
                    "col-start-1 row-start-1 transition-opacity duration-300 ease-out motion-reduce:transition-none",
                    on ? "visible opacity-100" : "invisible opacity-0 max-lg:hidden"
                  )}
                >
                  <Bento audience={t.id} base={base} />
                </div>
              );
            })}
            {/* Seat line ~62% down the pose. Desktop: near the open tile's right end, which is the bento's middle. */}
            <div ref={seatRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 w-full">
              <VoltyPose
                pose="sitting"
                displayHeight={140}
                className="absolute top-0 right-[6%] h-[100px] -translate-y-[62%] sm:h-[120px] lg:right-[calc(50%+2.5rem)] lg:h-[130px]"
              />
            </div>
          </div>
        </Reveal>
      </MotionConfig>
    </LazyMotion>
  );
}
