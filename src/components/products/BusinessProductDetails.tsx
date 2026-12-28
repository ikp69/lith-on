import {
  ArrowUpDown,
  BatteryCharging,
  Building2,
  Cable,
  ClipboardCheck,
  Factory,
  Flame,
  HeartPulse,
  Landmark,
  Layers,
  Leaf,
  type LucideIcon,
  Network,
  Pickaxe,
  PlugZap,
  RadioTower,
  RefreshCw,
  Ruler,
  School,
  Server,
  ShieldCheck,
  Snowflake,
  Sun,
  TrainFront,
  TrendingDown,
  UtilityPole,
  Volume1,
  Weight,
  Wrench,
  Zap,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { ModelSwitcher } from "@/components/products/ModelSwitcher";
import { DimensionFigure, type FrontPhoto, HighlightsTile, SpecLedger } from "@/components/products/ProductDetailParts";
import { PRODUCTS_DATA, type ProductDetail } from "@/data/products";
import { businessSpecGroups, hasUnpublishedSpecs } from "@/lib/business-spec-groups";
import { cn } from "@/lib/utils";

/**
 * "Highlights" and "Specifications" on the business product pages: the home
 * range design (owner request, 28 Dec 2026). Everything shown comes from
 * src/data/products.ts.
 */

/* ---------- Highlights ---------- */

/** First match wins, so the more specific words come first. */
const FEATURE_ICONS: [RegExp, LucideIcon][] = [
  [/replacement/i, RefreshCw],
  [/fire/i, Flame],
  [/UL 9540A/i, ClipboardCheck],
  [/IceBattery/i, ShieldCheck],
  [/cutover|transfer switch/i, Zap],
  [/cool/i, Snowflake],
  [/quiet|silent/i, Volume1],
  [/swappable|maintenance/i, Wrench],
  [/BMS|SCADA|IEC 61850|protocol/i, Network],
  [/weight|tonnes/i, Weight],
  [/interconnected|farm|scaling/i, Layers],
  [/tested|testing|pre-assembled/i, ClipboardCheck],
  [/service life/i, BatteryCharging],
  [/zero-export/i, UtilityPole],
  [/solar/i, Sun],
  [/footprint|density|MWh/i, Ruler],
];

const USE_ICONS: [RegExp, LucideIcon][] = [
  [/telecom/i, RadioTower],
  [/data cent/i, Server],
  [/railway/i, TrainFront],
  [/IoT/i, Network],
  [/bank/i, Landmark],
  [/school/i, School],
  [/lab|healthcare/i, HeartPulse],
  [/EV |transportation/i, PlugZap],
  [/cold chain/i, Snowflake],
  [/elevator/i, ArrowUpDown],
  [/diesel|DG /i, RefreshCw],
  [/demand|tariff|peak|fluctuation/i, TrendingDown],
  [/solar|renewable/i, Sun],
  [/mining/i, Pickaxe],
  [/zero-carbon/i, Leaf],
  [/quality/i, Cable],
  [/factor|industrial park/i, Factory],
  [/grid|substation/i, UtilityPole],
  [/city|commercial|common area/i, Building2],
];

const iconFrom = (icons: [RegExp, LucideIcon][]) => (text: string) => icons.find(([re]) => re.test(text))?.[1] ?? Zap;
const featureIcon = iconFrom(FEATURE_ICONS);
const applicationIcon = iconFrom(USE_ICONS);

export function BusinessProductHighlights({ product, fit }: { product: ProductDetail; fit?: string }) {
  return (
    <section aria-labelledby="pdp-highlights" className="section-tight bg-canvas-warm">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <HighlightsTile items={product.keyFeatures} icon={featureIcon} className="lg:col-span-5" />
          <div className="self-center lg:col-span-7">
            <p className="text-body text-ink-2">{product.overview}</p>
            <h3 className="mt-8 text-heading-3 text-ink">Used for</h3>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-media border border-line bg-line sm:grid-cols-2">
              {product.applications.map((a) => {
                const Icon = applicationIcon(a);
                return (
                  <li key={a} className={cn("flex items-center gap-4 bg-canvas p-5 text-body text-ink", product.applications.length % 2 === 1 && "sm:last:col-span-2")}>
                    <Icon className="h-6 w-6 shrink-0 text-lithon-blue" strokeWidth={1.5} aria-hidden="true" />
                    {a}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <dl className={cn("mt-8 grid gap-x-10 gap-y-6 border-t border-line-strong pt-6", fit && "lg:grid-cols-2")}>
          <div>
            <dt className="text-body font-[500] text-ink">Typical users</dt>
            <dd className="mt-1 text-body text-ink-2">{product.typicalUser}</dd>
          </div>
          {fit && (
            <div>
              <dt className="text-body font-[500] text-ink">Where it fits on a campus</dt>
              <dd className="mt-1 text-body text-ink-2">{fit}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}

/* ---------- Specifications ---------- */

/**
 * Straight-on front photos and the size in the product record, mm. Other photos
 * are taken at an angle, so they are shown without dimension lines. The C&I 261
 * front photo is also left out: the cabinet in it is much narrower than the
 * recorded 1,400 × 2,250 mm.
 */
const CONTAINER: FrontPhoto = { px: [1631, 861], x: [0.065, 0.972], y: [0.084, 0.835] };
const CONTAINER_20HC = { photo: CONTAINER, size: { w: 6058, d: 2438, h: 2896 } };
const FRONT_VIEWS: Record<string, { photo: FrontPhoto; size: { w: number; d: number; h: number } }> = {
  "max-20hc": CONTAINER_20HC,
  "max-20hc-3440": CONTAINER_20HC,
  "tele-rack-100": { photo: { px: [1600, 613], x: [0.014, 0.984], y: [0.034, 0.966] }, size: { w: 483, d: 560, h: 177 } },
};

function ProductFigure({ product, image }: { product: ProductDetail; image: string }) {
  const front = FRONT_VIEWS[product.slug];
  if (front) {
    return <DimensionFigure src={image} alt={`${product.name}, front view`} photo={front.photo} size={front.size} weight={product.weight} />;
  }
  return (
    <figure className="rounded-media border border-line bg-canvas p-6">
      <div className="relative h-72 sm:h-[400px]">
        <Image src={image} alt={product.name} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-contain" />
      </div>
      <figcaption className="tabular mt-6 flex flex-wrap justify-between gap-x-6 border-t border-line pt-4 text-small text-ink-2">
        <span>{product.dimensions}</span>
        <span>Weight {product.weight}</span>
      </figcaption>
    </figure>
  );
}

interface BusinessProductSpecsProps {
  product: ProductDetail;
  /** Beside the heading, e.g. the datasheet link. */
  action?: ReactNode;
  /** Where the model links go; the live pages by default. */
  modelHref?: (slug: string) => string;
}

export function BusinessProductSpecs({ product, action, modelHref = (slug) => `/products/${slug}` }: BusinessProductSpecsProps) {
  return (
    <section id="specifications" aria-labelledby="pdp-specs" className="section-tight scroll-mt-24 bg-surface">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="pdp-specs" className="text-heading-1 text-ink">
            Specifications
          </h2>
          {action}
        </div>
        <ModelSwitcher className="mt-6 mb-8 lg:mb-10" models={PRODUCTS_DATA.map((x) => ({ name: x.name, href: `${modelHref(x.slug)}#specifications`, current: x.id === product.id }))} />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {product.image && (
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <ProductFigure product={product} image={product.image} />
            </div>
          )}
          <div className={product.image ? "lg:col-span-7" : "lg:col-span-12"}>
            <SpecLedger groups={businessSpecGroups(product)} />
            {hasUnpublishedSpecs(product) && <p className="border-t border-line-strong pt-5 text-small text-ink-3">Other specifications are available on request.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
