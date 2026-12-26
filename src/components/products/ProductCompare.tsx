"use client";

import { Close, Content, Description, Overlay, Portal, Root, Title } from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DieselCompareDialog } from "@/components/products/DieselCompareDialog";
import { Button } from "@/components/system/Button";
import type { ProductDetail } from "@/data/products";
import { dieselEquivalent } from "@/lib/diesel-equivalent";
import { cn } from "@/lib/utils";

export const COMPARE_MAX = 3;

const UNPUBLISHED = ["Contact us for details", "—", ""];

/** Rows of the side-by-side view, read straight from the product records. */
const ROWS: { label: string; get: (p: ProductDetail) => string }[] = [
  { label: "Capacity", get: (p) => p.capacity },
  { label: "Power", get: (p) => p.powerRating },
  { label: "Chemistry", get: (p) => p.chemistry },
  { label: "Cycle life", get: (p) => p.cycleLife },
  { label: "Grid-to-battery cutover", get: (p) => p.switchoverTime },
  { label: "Cooling", get: (p) => p.coolingMethod },
  { label: "Thermal protection", get: (p) => p.thermalTech },
  { label: "Operating temperature", get: (p) => p.operatingTemp },
  { label: "Enclosure", get: (p) => p.enclosureRating },
  { label: "Format", get: (p) => p.formFactor },
  { label: "Dimensions", get: (p) => p.dimensions },
  { label: "Weight", get: (p) => p.weight },
  { label: "Scalability", get: (p) => p.scalability },
  { label: "Warranty", get: (p) => p.warranty },
];

const shown = (v: string) => (UNPUBLISHED.includes(v.trim()) ? "On request" : v);

/**
 * The "Compare" checkbox under a product card (outside the card's link, since
 * a control cannot sit inside a link). Disabled once three are picked.
 */
export function CompareToggle({ product, checked, disabled, onChange }: { product: ProductDetail; checked: boolean; disabled: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className={cn("mt-4 inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-small", disabled && !checked ? "cursor-not-allowed text-ink-3" : "text-ink-2")}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled && !checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-5 shrink-0 cursor-[inherit] rounded-[4px] accent-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
      />
      <span>
        Compare<span className="sr-only"> {product.name}</span>
        {disabled && !checked && <span className="sr-only"> (up to {COMPARE_MAX} products)</span>}
      </span>
    </label>
  );
}

/**
 * Compare tray and side-by-side dialog (29 Nov 2026). The tray appears once a
 * product is picked: the picks as removable chips and a Compare button
 * (two or more). The dialog is a real table, one column per product, with
 * unpublished values shown as "On request". Phones: the tray spans the
 * bottom of the screen and lifts the WhatsApp button like the quote bar.
 * Diesel (owner rule, 26 Dec 2026): with exactly one product picked, the tray offers a comparison with one diesel generator of similar size.
 * With two or more, only Lith-On products are compared.
 */
export function CompareTray({
  items,
  onRemove,
  onClear,
}: {
  items: ProductDetail[];
  onRemove: (slug: string) => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const visible = items.length > 0;

  useEffect(() => {
    const root = document.documentElement;
    if (visible) {
      root.setAttribute("data-quote-bar", "");
    } else {
      root.removeAttribute("data-quote-bar");
    }
    return () => root.removeAttribute("data-quote-bar");
  }, [visible]);

  const single = items.length === 1 ? items[0] : undefined;
  const equivalent = single ? dieselEquivalent(single) : null;
  // The dialog needs two products, or one with a matching generator.
  const isOpen = open && (items.length >= 2 || equivalent !== null);

  return (
    <Root open={isOpen} onOpenChange={setOpen}>
      <section
        aria-label="Products to compare"
        inert={!visible}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas transition-transform duration-[250ms] ease-out motion-reduce:transition-none lg:inset-x-auto lg:bottom-6 lg:left-1/2 lg:w-[min(900px,calc(100vw-360px))] lg:-translate-x-1/2 lg:rounded-full lg:border lg:shadow-panel",
          visible ? "translate-y-0" : "translate-y-[calc(100%+24px)]"
        )}
      >
        <div className="flex items-center gap-3 px-4 py-3 lg:py-2.5 lg:pr-2.5 lg:pl-6">
          <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((p) => (
              <li key={p.slug} className="shrink-0">
                <span className="inline-flex h-9 items-center gap-1 rounded-full bg-surface pr-1 pl-3 text-small text-ink">
                  {p.name}
                  <button
                    type="button"
                    onClick={() => onRemove(p.slug)}
                    aria-label={`Remove ${p.name} from comparison`}
                    className="inline-flex size-7 items-center justify-center rounded-full text-ink-3 hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={onClear} className="hidden shrink-0 text-small text-ink-3 hover:text-ink sm:inline">
            Clear
          </button>
          {equivalent ? (
            <>
              <span className="hidden shrink-0 text-small text-ink-3 lg:inline">Pick another product, or</span>
              <Button size="sm" onClick={() => setOpen(true)} className="shrink-0">
                Compare with diesel
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={() => setOpen(true)} disabled={items.length < 2} className="shrink-0">
              {items.length < 2 ? "Pick one more" : `Compare ${items.length}`}
            </Button>
          )}
        </div>
      </section>

      {single && equivalent ? <DieselCompareDialog product={single} equivalent={equivalent} /> : <CompareDialog items={items} />}
    </Root>
  );
}

/** Side-by-side dialog for two or three Lith-On products; needs a Radix Root around it. */
function CompareDialog({ items }: { items: ProductDetail[] }) {
  return (
    <Portal>
      <Overlay className="mobile-sheet-overlay fixed inset-0 z-[80] bg-ink/40" />
      <Content className="modal-pop fixed top-1/2 left-1/2 z-[90] flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[1080px] flex-col overflow-hidden rounded-media bg-canvas shadow-dialog">
        <div className="flex items-start justify-between gap-6 border-b border-line px-5 py-5 sm:px-8">
          <div>
            <Title className="text-heading-2 text-ink">Compare products</Title>
            <Description className="mt-1 text-small text-ink-3">From the product specifications. &ldquo;On request&rdquo; marks a value not yet published.</Description>
          </div>
          <Close className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-2 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue" aria-label="Close comparison">
            <X className="size-5" aria-hidden="true" />
          </Close>
        </div>
        <div className="overflow-auto px-5 pb-6 sm:px-8" data-lenis-prevent="">
          <table className="w-full min-w-[560px] border-collapse text-left text-small">
            <caption className="sr-only">Side-by-side specifications</caption>
            <thead className="sticky top-0 bg-canvas">
              <tr>
                <td className="w-[22%] py-4" />
                {items.map((p) => (
                  <th key={p.slug} scope="col" className="py-4 pr-4 align-bottom">
                    <Link href={`/products/${p.slug}`} className="text-body font-[500] text-ink hover:text-lithon-blue">
                      {p.name}
                    </Link>
                    <span className="mt-0.5 block font-normal text-ink-3">{p.modelCode}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className="border-t border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-[500] text-ink-3">
                    {r.label}
                  </th>
                  {items.map((p) => {
                    const v = shown(r.get(p));
                    return (
                      <td key={p.slug} className={cn("tabular py-3 pr-4", v === "On request" ? "text-ink-3" : "text-ink")}>
                        {v}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Content>
    </Portal>
  );
}
