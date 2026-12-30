import { ArrowRight, BatteryCharging, Droplets, Fan, Gauge, Layers, Lightbulb, type LucideIcon, Monitor, PlugZap, Refrigerator, RefreshCw, Router, ShieldCheck, Sun, Tv, UtilityPole, Volume1, AudioWaveform, Wrench, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { focusRing } from "@/components/home-range/HomeProductParts";
import { ModelSwitcher } from "@/components/products/ModelSwitcher";
import { DimensionFigure, type FrontPhoto, HighlightsTile, SpecLedger } from "@/components/products/ProductDetailParts";
import { Button } from "@/components/system/Button";
import type { SpecGroup } from "@/components/system/SpecSheet";
import { type HomeProduct, homeFamilyOf, homeProduct, homeProductPath } from "@/data/home-products";
import { cn, lowerFirst } from "@/lib/utils";

/**
 * "Highlights" and "Specifications" on the home product pages (approved by the
 * owner, 28 Dec 2026). Previewed for every product on /design-system/product-details.
 * Everything shown comes from src/data/home-products.ts.
 */

/* ---------- Highlights ---------- */

/** First match wins, so the more specific words come first. */
const FEATURE_ICONS: [RegExp, LucideIcon][] = [
  [/lead-acid/i, RefreshCw],
  [/enclosure|protect/i, ShieldCheck],
  [/maintenance|wall-mount/i, Wrench],
  [/diesel|quieter|silent/i, Volume1],
  [/sine wave/i, AudioWaveform],
  [/grid/i, UtilityPole],
  [/solar/i, Sun],
  [/display|LCD/i, Monitor],
  [/extend|add battery|stack/i, Layers],
  [/charg|cycles|life/i, BatteryCharging],
  [/batter|cells/i, PlugZap],
  [/loads|rate/i, Gauge],
];
const featureIcon = (text: string) => FEATURE_ICONS.find(([re]) => re.test(text))?.[1] ?? Zap;

const POWER_ICONS: Record<string, LucideIcon> = {
  "Ceiling fans": Fan,
  "LED TV": Tv,
  "LED lights": Lightbulb,
  "RO purifier": Droplets,
  "Wi-Fi router": Router,
  Refrigerator,
};

/** The last cell stretches to the end of its row, so the grid never ends in an empty cell (2 across on phones, 3 from 640px). */
const LAST_CELL = ["sm:last:col-span-1", "sm:last:col-span-3", "sm:last:col-span-2"];

function Powers({ p }: { p: HomeProduct }) {
  const count = p.powers?.length ?? 0;
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-heading-3 text-ink">Runs during a power cut</h3>
        {p.backup && <p className="text-small text-ink-2">Backup: {lowerFirst(p.backup)}</p>}
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-media border border-line bg-line sm:grid-cols-3">
        {p.powers?.map(([what, amount]) => {
          const Icon = POWER_ICONS[what] ?? Zap;
          return (
            <div key={what} className={cn("flex flex-col-reverse justify-end gap-1 bg-canvas p-5", count % 2 === 1 && "last:col-span-2", LAST_CELL[count % 3])}>
              <dt className="text-small text-ink-2">{what}</dt>
              <dd className="tabular flex items-center justify-between gap-2 text-heading-2 text-ink">
                {amount}
                <Icon className="h-6 w-6 text-lithon-blue" strokeWidth={1.5} aria-hidden="true" />
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/** A single partner product: large photo on the left, details on the right (stacked below 640px). */
function PartnerFeature({ x, pair }: { x: HomeProduct; pair?: string }) {
  return (
    <Link href={homeProductPath(x)} className={cn("group mt-5 grid items-center gap-6 rounded-media border border-line bg-canvas p-6 transition-colors duration-200 hover:border-lithon-blue motion-reduce:transition-none sm:grid-cols-[2fr_3fr] sm:gap-8 lg:p-8", focusRing)}>
      <span className="relative block h-56 overflow-hidden sm:h-72">
        {x.image && <Image src={x.image} alt="" fill sizes="(min-width: 640px) 320px, 90vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />}
      </span>
      <span className="block">
        <span className="block text-heading-2 text-ink">{x.name}</span>
        <span className="tabular mt-2 block text-small text-ink-3">{x.tags.join(" · ")}</span>
        <span className="mt-4 block text-body text-ink-2">{pair ?? x.tagline}</span>
        <span className="mt-6 inline-flex items-center gap-2 text-small font-[600] text-lithon-blue">
          View product
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

/** The layout follows the number of products: one is a wide feature card, two or three are photo-on-top cards. */
function WorksWith({ items, pair }: { items: HomeProduct[]; pair?: string }) {
  if (items.length === 1) {
    return (
      <div>
        <h3 className="text-heading-3 text-ink">Works with</h3>
        <PartnerFeature x={items[0]} pair={pair} />
      </div>
    );
  }
  return (
    <div>
      <h3 className="text-heading-3 text-ink">Works with</h3>
      <ul className={cn("mt-5 grid gap-4", items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {items.map((x) => (
          <li key={x.id}>
            <Link href={homeProductPath(x)} className={cn("group flex h-full items-center gap-4 rounded-media border border-line bg-canvas p-4 transition-colors duration-200 hover:border-lithon-blue motion-reduce:transition-none sm:flex-col sm:items-stretch", focusRing)}>
              <span className="relative block h-24 w-24 shrink-0 overflow-hidden sm:h-40 sm:w-full">
                {x.image && <Image src={x.image} alt="" fill sizes="240px" className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />}
              </span>
              <span className="flex min-w-0 grow items-start justify-between gap-3">
                <span>
                  <span className="block text-body font-[500] text-ink">{x.name}</span>
                  <span className="tabular mt-1 block text-small text-ink-3">{x.tags.slice(0, 2).join(" · ")}</span>
                </span>
                <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-lithon-blue transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {pair && <p className="mt-6 text-body text-ink-2">{pair}</p>}
    </div>
  );
}

export function HomeProductHighlights({ p }: { p: HomeProduct }) {
  const features = p.features.filter((f) => f !== p.tagline);
  const worksWith = (p.worksWith ?? []).map(homeProduct).filter((x) => x !== undefined);
  const hasSide = Boolean(p.powers) || worksWith.length > 0;
  return (
    <section aria-labelledby="pdp-highlights" className="section-tight bg-canvas-warm">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <HighlightsTile items={features} icon={featureIcon} wide={!hasSide} className={hasSide ? "lg:col-span-5" : "lg:col-span-12"} />
          {hasSide && (
            <div className="space-y-8 self-center lg:col-span-7">
              {p.powers && <Powers p={p} />}
              {worksWith.length > 0 && <WorksWith items={worksWith} pair={p.pair} />}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-x-10 gap-y-2 border-t border-line-strong pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-body text-ink-2">
            {p.idealFor && <span className="block text-ink">Ideal for {lowerFirst(p.idealFor)}.</span>}
            <span className="font-[500] text-ink">Not sure it fits?</span> Add your appliances and the hours of backup you need, and we will suggest a system.
          </p>
          <Button href="/products/home#finder" variant="tertiary" className="shrink-0">
            Home &amp; small business calculator
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Specifications ---------- */

/**
 * Straight-on front photos, measured from the files (28 Dec 2026). A photo that is
 * not listed is shown without dimension lines: the 10 kW hybrid is left out because
 * its photo is much wider than its recorded 693 × 1,477 mm.
 */
const DIR = "/images/products/home";
const OFFGRID: FrontPhoto = { px: [662, 1270], x: [0.06, 0.915], y: [0.028, 0.96] };
const FRONT_PHOTOS: Record<string, FrontPhoto> = {
  [`${DIR}/1kw-battery/front.webp`]: { px: [1252, 837], x: [0.093, 0.91], y: [0.032, 0.964] },
  [`${DIR}/5kw-eco/front-v2.webp`]: { px: [1280, 958], x: [0.22, 0.787], y: [0.05, 0.95] },
  [`${DIR}/5kw-premium/front-v2.webp`]: { px: [793, 1268], x: [0.084, 0.884], y: [0.028, 0.965] },
  [`${DIR}/hv-battery/front-v2.webp`]: { px: [1272, 1228], x: [0.127, 0.967], y: [0.045, 0.965] },
  [`${DIR}/1kva-inbuilt/front-v2.webp`]: { px: [1268, 1253], x: [0.04, 0.965], y: [0.035, 0.965] },
  [`${DIR}/2kva-3kva-inbuilt/front-v2.webp`]: { px: [1194, 1264], x: [0.052, 0.948], y: [0.03, 0.965] },
  [`${DIR}/5kva-offgrid/front.webp`]: OFFGRID,
  [`${DIR}/7kva-offgrid/front.webp`]: OFFGRID,
  [`${DIR}/10kva-offgrid/front.webp`]: OFFGRID,
  [`${DIR}/3-5kw-hybrid-battery/front.webp`]: { px: [1012, 1272], x: [0.04, 0.96], y: [0.028, 0.965] },
  [`${DIR}/hybrid-ip54/front.webp`]: { px: [1081, 1264], x: [0.087, 0.894], y: [0.028, 0.97] },
};

/** The front photo with its real width and height drawn on it, like an engineering drawing. */
function DimensionDrawing({ p }: { p: HomeProduct }) {
  const views = [{ src: p.image, alt: p.alt }, ...(p.gallery ?? [])];
  const front = views.find((v) => v.src && FRONT_PHOTOS[v.src]);
  const photo = front?.src ? FRONT_PHOTOS[front.src] : undefined;
  const weight = p.specs.find(([l]) => l === "Weight")?.[1];

  if (!(photo && front?.src && p.size)) {
    if (!p.image) {
      return null;
    }
    return (
      <div className="relative aspect-square rounded-media border border-line bg-canvas">
        <Image src={p.image} alt={p.alt ?? p.name} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-contain p-10" />
      </div>
    );
  }

  return <DimensionFigure src={front.src} alt={front.alt ?? p.name} photo={photo} size={p.size} weight={weight} />;
}

/** A short measured value ("4.2 kW", "9,600 Wh") is set large; model codes and long values stay at body size. */
const FIGURE = /^\d[\d.,]* \S{1,2}$/;

const VERSION_COLS: Record<number, string> = { 2: "grid-cols-2", 3: "sm:grid-cols-3" };

/** Versions side by side, so the difference between them is what stands out. */
function Versions({ p }: { p: HomeProduct }) {
  const versions = p.variants?.filter((v) => v.specs?.length) ?? [];
  if (versions.length === 0) {
    return null;
  }
  return (
    <div className="mb-10">
      <h3 className="text-heading-3 text-ink">Choose from {versions.length} versions</h3>
      <div className={cn("mt-5 grid gap-6", VERSION_COLS[versions.length])}>
        {versions.map((v) => {
          const values = v.specs?.map(([, value]) => value) ?? [];
          // "4.2 kW · 24 V" only repeats the figures below it, so it is kept for screen readers.
          const repeats = v.label.split(" · ").every((part) => values.includes(part));
          return (
            <section key={v.label} aria-label={v.label} className="border-t-2 border-lithon-blue pt-4">
              {!repeats && <h4 className="tabular mb-4 text-body font-[500] text-ink">{v.label}</h4>}
              <dl className="space-y-4">
                {v.specs?.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-small text-ink-3">{label}</dt>
                    <dd className={cn("tabular mt-0.5 text-ink", FIGURE.test(value) ? "text-heading-2" : "text-body font-[500]")}>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
      </div>
    </div>
  );
}

interface HomeProductSpecsProps {
  p: HomeProduct;
  /** Shared specifications only; versions are read from the product. */
  groups: SpecGroup[];
  footnote: string;
  /** Where the model links go; the live pages by default. */
  modelHref?: (p: HomeProduct) => string;
}

export function HomeProductSpecs({ p, groups, footnote, modelHref = (x) => `${homeProductPath(x)}#specifications` }: HomeProductSpecsProps) {
  const siblings = homeFamilyOf(p)?.products ?? [];
  return (
    <section id="specifications" aria-labelledby="pdp-specs" className="section-tight scroll-mt-24">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="pdp-specs" className="shrink-0 text-heading-1 text-ink">
            Specifications
          </h2>
          {siblings.length > 1 && (
            <ModelSwitcher className="lg:[&_ul]:justify-end" models={siblings.map((x) => ({ name: x.name, href: modelHref(x), current: x === p }))} />
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <DimensionDrawing p={p} />
          </div>
          <div className="lg:col-span-7">
            <Versions p={p} />
            <SpecLedger groups={groups} />
            <p className="border-t border-line-strong pt-5 text-small text-ink-3">{footnote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
