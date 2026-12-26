"use client";

import { useState } from "react";
import { DieselComparison } from "@/components/products/DieselComparison";
import { ProductCard } from "@/components/products/ProductCard";
import { COMPARE_MAX, CompareToggle, CompareTray } from "@/components/products/ProductCompare";
import { PRODUCTS_DATA } from "@/data/products";
import { dieselEquivalent } from "@/lib/diesel-equivalent";

const CARDS = PRODUCTS_DATA.filter((p) => ["magna-ci-215", "magna-utl-373", "ci-261"].includes(p.slug));
const MATCHED = PRODUCTS_DATA.filter((p) => dieselEquivalent(p) !== null);

/** The catalogue's own cards and tray, then the product page section. */
export function DieselCompareDemo() {
  const [picked, setPicked] = useState<string[]>([]);
  const [slug, setSlug] = useState("magna-ci-215");
  const toggle = (s: string, on: boolean) => setPicked((cur) => (on ? [...cur, s] : cur.filter((x) => x !== s)));
  const product = MATCHED.find((p) => p.slug === slug) ?? MATCHED[0];

  return (
    <>
      <div className="container-site pt-4 pb-10">
        <h3 className="text-heading-3 text-ink">1. In the catalogue</h3>
        <ul className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {CARDS.map((p) => (
            <li key={p.slug} className="flex flex-col">
              <ProductCard product={p} />
              <CompareToggle product={p} checked={picked.includes(p.slug)} disabled={picked.length >= COMPARE_MAX} onChange={(on) => toggle(p.slug, on)} />
            </li>
          ))}
        </ul>
        <CompareTray items={CARDS.filter((p) => picked.includes(p.slug))} onRemove={(s) => toggle(s, false)} onClear={() => setPicked([])} />
      </div>

      <div className="container-site border-t border-line pt-10">
        <h3 className="text-heading-3 text-ink">2. On the product page</h3>
        <label className="mt-4 flex flex-wrap items-center gap-3 text-small text-ink-2">
          Preview another product
          <select value={slug} onChange={(e) => setSlug(e.target.value)} className="h-11 rounded-control border border-line-strong bg-canvas px-3 text-body text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue">
            {MATCHED.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <DieselComparison product={product} />
    </>
  );
}
