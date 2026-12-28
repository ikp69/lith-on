import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SpecGroup {
  title: string;
  rows: [label: string, value: string][];
}

export interface SpecModel {
  slug: string;
  /** Short label for the switcher, e.g. "Lith-On C&I 261 kWh". */
  name: string;
}

interface SpecSheetProps {
  /** id of the section heading, used for the table caption context. */
  headingId: string;
  heading: ReactNode;
  /** Full product name, read out as the table caption. */
  productName: string;
  groups: SpecGroup[];
  /** Other models to switch to; the current one is marked. Omit to hide the switcher. */
  models?: SpecModel[];
  currentSlug?: string;
  /** Right-aligned action beside the heading (e.g. the datasheet link). */
  action?: ReactNode;
  /** Small note under the sheet (e.g. "Other specifications are available on request."). */
  footnote?: ReactNode;
  className?: string;
}

/**
 * Specification sheet (docs/REDESIGN_PLAN.md §0.3, design.md §7 "clean
 * tabular specification matrixes").
 * - From 768px: one table, grouped by `<tbody>` with a `colgroup` header per
 *   group; rows tint on hover so a long row stays easy to follow.
 * - Phones: the same data as stacked definition lists (label above value),
 *   so nothing scrolls sideways at 320px.
 * - Model switcher: plain links to each model's specification anchor. Phones
 *   and tablets: a swipeable row above the table. From 1024px: a sticky
 *   sidebar to the right of the table. Works without JavaScript.
 */
export function SpecSheet({ headingId, heading, productName, groups, models, currentSlug, action, footnote, className }: SpecSheetProps) {
  return (
    <div className={className}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
        <h2 id={headingId} className="text-heading-1 text-ink">
          {heading}
        </h2>
        {action}
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
        {models && models.length > 1 && (
          <nav
            aria-label="Specifications for another model"
            className="-mx-4 mb-10 px-4 sm:-mx-6 sm:px-6 lg:sticky lg:top-28 lg:order-last lg:col-span-3 lg:col-start-10 lg:mx-0 lg:mb-0 lg:self-start lg:px-0"
          >
            <p className="mb-3 hidden text-small font-[500] text-ink-3 lg:block">Compare another model</p>
            {/* Phones and tablets swipe through the models; from 1024px they stack in a sidebar beside the table. */}
            <ul className="flex gap-2 overflow-x-auto border-b border-line py-3 [scrollbar-width:none] lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b-0 lg:border-l lg:py-0 [&::-webkit-scrollbar]:hidden">
              {models.map((m) => {
                const current = m.slug === currentSlug;
                return (
                  <li key={m.slug} className="shrink-0">
                    <Link
                      href={`/products/${m.slug}#specifications`}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-10 items-center rounded-full px-4 text-small whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue motion-reduce:transition-none",
                        "lg:-ml-px lg:flex lg:min-h-9 lg:rounded-none lg:border-l-2 lg:whitespace-normal",
                        current
                          ? "bg-ink text-on-dark lg:border-lithon-blue lg:bg-transparent lg:font-[500] lg:text-ink"
                          : "text-ink-2 hover:bg-surface hover:text-ink lg:border-transparent lg:hover:border-line-strong lg:hover:bg-transparent"
                      )}
                    >
                      {m.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        <div className={cn(models && models.length > 1 ? "lg:col-span-9" : "lg:col-span-12")}>
          {/* 768px and up: one grouped table */}
          <table className="hidden w-full border-collapse text-left md:table">
            <caption className="sr-only">Specifications for {productName}</caption>
            {groups.map((g, gi) => (
              <tbody key={g.title}>
                <tr>
                  <th scope="colgroup" colSpan={2} className={cn(gi === 0 ? "pt-0" : "pt-10", "pb-2 text-small font-[500] text-ink-3")}>
                    {g.title}
                  </th>
                </tr>
                {g.rows.map(([label, value]) => (
                  <tr key={label} className="border-t border-line align-top transition-colors hover:bg-canvas-warm motion-reduce:transition-none">
                    <th scope="row" className="w-[30%] py-3.5 pr-6 text-small font-[500] text-ink">
                      {label}
                    </th>
                    <td className="tabular py-3.5 text-small text-ink-2">{value}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>

          {/* Phones: stacked definition lists */}
          <div className="space-y-10 md:hidden">
            {groups.map((g) => (
              <section key={g.title} aria-label={`${g.title} specifications`}>
                <h3 className="pb-2 text-small font-[500] text-ink-3">{g.title}</h3>
                <dl>
                  {g.rows.map(([label, value]) => (
                    <div key={label} className="border-t border-line py-3">
                      <dt className="text-small font-[500] text-ink">{label}</dt>
                      <dd className="tabular mt-0.5 text-small text-ink-2">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>

          {footnote && <p className="mt-6 text-small text-ink-3">{footnote}</p>}
        </div>
      </div>
    </div>
  );
}
