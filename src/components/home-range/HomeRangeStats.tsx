import type { CSSProperties } from "react";
import { ActiveOnView } from "@/components/motion/ActiveOnView";
import { CountUp } from "@/components/motion/CountUp";
import { HOME_FAMILIES, HOME_PRODUCTS } from "@/data/home-products";
import { cn } from "@/lib/utils";

/**
 * /products/home hero facts (approved by the owner and live since 19 Dec 2026).
 * The same four facts as the live hero (LiFePO4, 6,000+ cycles, 5-year
 * warranty, product count), each with a small drawing that plays once in view
 * (M7): cells filling a battery, a cycle dial ticking round, five warranty
 * years filling, and one dot per product grouped by family. No new figures:
 * every number comes from src/data/home-products.ts or the live hero.
 * Server, no-JS and reduced-motion output show the finished state.
 */

const ON = "transition-[fill,background-color,opacity,stroke] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";
const delay = (ms: number): CSSProperties => ({ transitionDelay: `${ms}ms` });

function CellsVisual() {
  return (
    <svg viewBox="0 0 120 64" className="h-11 w-auto self-start sm:h-16" aria-hidden="true">
      <rect x="2" y="6" width="104" height="52" rx="8" className="fill-none stroke-ink-3" strokeWidth="2" />
      <rect x="108" y="22" width="8" height="20" rx="2" className="fill-ink-3" />
      {[0, 1, 2, 3].map((n) => (
        <rect
          key={n}
          // 6-unit margin inside the casing on all four sides, equal gaps between cells.
          x={9 + (n * 70) / 3}
          y="13"
          width="20"
          height="38"
          rx="3"
          className={`${ON} fill-line-strong group-data-[active=true]:fill-lithon-blue`}
          style={delay(150 + n * 140)}
        />
      ))}
    </svg>
  );
}

const TICKS = 30;

function CycleDial() {
  return (
    <svg viewBox="0 0 64 64" className="size-11 self-start sm:size-16" aria-hidden="true">
      {Array.from({ length: TICKS }, (_, n) => {
        const a = (n / TICKS) * Math.PI * 2 - Math.PI / 2;
        const x1 = 32 + Math.cos(a) * 22;
        const y1 = 32 + Math.sin(a) * 22;
        const x2 = 32 + Math.cos(a) * 29;
        const y2 = 32 + Math.sin(a) * 29;
        return (
          <line
            key={`tick-${a.toFixed(3)}`}
            x1={x1.toFixed(2)}
            y1={y1.toFixed(2)}
            x2={x2.toFixed(2)}
            y2={y2.toFixed(2)}
            strokeWidth="2.5"
            strokeLinecap="round"
            className={`${ON} stroke-line-strong group-data-[active=true]:stroke-lithon-blue`}
            style={delay(100 + n * 38)}
          />
        );
      })}
      <path d="M26 32a6 6 0 1 1 2 4.5M26 37v-5h5" className="fill-none stroke-ink-2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WarrantyYears() {
  return (
    <div className="flex h-11 items-end gap-1 sm:h-16 sm:gap-1.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((y) => (
        <div key={y} className="flex flex-col items-center gap-1 sm:gap-1.5">
          <span
            className={`${ON} block h-[calc(var(--bar)*0.62)] w-5 rounded-sm bg-line-strong group-data-[active=true]:bg-lithon-blue sm:h-(--bar) sm:w-7`}
            style={{ "--bar": `${18 + y * 7}px`, ...delay(150 + y * 160) } as CSSProperties}
          />
          <span className="tabular text-[10px] leading-none text-ink-3 sm:text-[11px]">Y{y}</span>
        </div>
      ))}
    </div>
  );
}

/** Position of each product in page order, for the dots' stagger. */
const ORDER = new Map(HOME_PRODUCTS.map((p, i) => [p.id, i + 1]));

function ProductDots() {
  return (
    <div className="flex h-11 items-end gap-1 min-[360px]:gap-1.5 sm:h-16 sm:gap-3" aria-hidden="true">
      {HOME_FAMILIES.map((f) => (
        <div key={f.id} className="grid grid-cols-2 content-end gap-0.5 sm:gap-1">
          {f.products.map((p) => (
            <span key={p.id} className={`${ON} block size-2 rounded-full sm:size-2.5 bg-line-strong group-data-[active=true]:bg-lithon-blue`} style={delay(100 + (ORDER.get(p.id) ?? 0) * 55)} />
          ))}
        </div>
      ))}
    </div>
  );
}

const facts = (replay: boolean) => [
  { key: "chem", visual: <CellsVisual />, value: <>LiFePO4</>, label: "Cell chemistry", note: "Lithium iron phosphate cells", short: "Lithium iron phosphate" },
  {
    key: "cycles",
    visual: <CycleDial />,
    value: (
      <>
        <CountUp value={6000} replay={replay} />+
      </>
    ),
    label: "Charge cycles",
    note: "Of the LiFePO4 cells",
    short: "Of the LiFePO4 cells",
  },
  {
    key: "warranty",
    visual: <WarrantyYears />,
    value: (
      <>
        <CountUp value={5} replay={replay} />
        <span className="ml-2 text-[0.45em] tracking-normal text-ink-2">years</span>
      </>
    ),
    label: "Standard warranty",
    note: "On batteries, inverters with built-in battery and hybrid inverters",
    short: "Batteries, built-in and hybrid inverters",
  },
  {
    key: "products",
    visual: <ProductDots />,
    value: <CountUp value={HOME_PRODUCTS.length} replay={replay} />,
    label: "Products",
    note: `In ${HOME_FAMILIES.length} families: ${HOME_FAMILIES.map((f) => f.chip.toLowerCase()).join(", ")}`,
    short: `In ${HOME_FAMILIES.length} families`,
  },
];

/**
 * Cell borders and padding by position: a 2 × 2 grid with a centre rule on
 * phones and tablets, one row of four with rules between from lg.
 */
const CELL = [
  "border-b pr-4 sm:pr-6 lg:border-b-0 lg:pl-0",
  "border-b border-l pl-4 sm:pl-6 lg:border-b-0",
  "pr-4 sm:pr-6 lg:border-l lg:pl-6",
  "border-l pl-4 sm:pl-6",
];

/** `replay`: play again each time the strip comes back into view (the /design-system preview). Live pages play once. */
export function HomeRangeStats({ replay = false }: { replay?: boolean }) {
  return (
    <ActiveOnView replay={replay} amount={0.4}>
      <ul className="grid grid-cols-2 border-line border-t lg:grid-cols-4">
        {facts(replay).map((f, i) => (
          <li key={f.key} className={cn("flex min-w-0 flex-col border-line py-6 sm:py-7", CELL[i])}>
            {f.visual}
            <p className="mt-4 text-[1.75rem] leading-none min-[360px]:text-[2rem] font-[300] tracking-[-0.03em] tabular text-ink sm:mt-6 sm:text-stat-l">{f.value}</p>
            <p className="mt-2 text-small font-[500] text-ink sm:text-body">{f.label}</p>
            <p className="mt-1 text-[12px] leading-snug text-ink-3 text-pretty sm:hidden">{f.short}</p>
            <p className="mt-1 hidden text-small text-ink-3 text-pretty sm:block">{f.note}</p>
          </li>
        ))}
      </ul>
    </ActiveOnView>
  );
}
