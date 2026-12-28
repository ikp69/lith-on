"use client";

import { LayoutGrid, List, Search } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { HomeProductCard } from "@/components/home-range/HomeProductCard";
import { focusRing, ProductListEntry } from "@/components/home-range/HomeProductParts";
import { HOME_FAMILIES, type HomeFamily, type HomeProduct } from "@/data/home-products";
import { cn } from "@/lib/utils";

/**
 * The home range on /products/home, browsable like the product catalogue
 * prototype (data-sources/lith-on-reco): a sticky bar with search, family
 * filters and a view switch, as in a file explorer.
 *  - Grid: product cards grouped by family, styled like the business
 *    catalogue cards; a card opens the product's own page.
 *  - List: one product per row with photo, facts and specs inline.
 * The chosen view is remembered on this device. Every product keeps its
 * #id anchor in both views, so the backup finder's links work.
 */

type View = "grid" | "list";
const VIEW_KEY = "lo_home_view";
const ALL = "all";

const haystack = (p: HomeProduct, f: HomeFamily) =>
  [p.name, f.title, ...p.tags, ...(p.variants ?? []).flatMap((v) => [v.label, ...(v.specs ?? []).flat()]), ...p.specs.flat()].join(" ").toLowerCase();

/* The chosen view lives in localStorage; read it as an external store so the server render and first paint agree. */
const VIEW_EVENT = "lo-home-view";
function readView(): View {
  try {
    return window.localStorage.getItem(VIEW_KEY) === "list" ? "list" : "grid";
  } catch {
    return "grid";
  }
}
function subscribeView(onChange: () => void) {
  window.addEventListener(VIEW_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(VIEW_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
function saveView(v: View) {
  try {
    window.localStorage.setItem(VIEW_KEY, v);
  } catch {
    /* storage unavailable: the grid view stays */
  }
  window.dispatchEvent(new Event(VIEW_EVENT));
}

const INDEX = HOME_FAMILIES.flatMap((f) => f.products.map((p) => ({ p, f, hay: haystack(p, f) })));

function FamilyHeader({ f, index, compact }: { f: HomeFamily; index: number; compact?: boolean }) {
  return (
    <>
      <p className="tabular text-small text-ink-3">{String(index + 1).padStart(2, "0")}</p>
      <h2 id={`${f.id}-title`} className="mt-2 text-heading-2 text-balance text-ink">
        {f.title}
      </h2>
      <p className={cn("mt-3 text-body text-ink-2 text-pretty", compact && "max-w-[68ch]")}>{f.lead}</p>
      {f.warranty && <p className="mt-3 text-small font-[500] text-lithon-blue">{f.warranty}</p>}
    </>
  );
}

export function HomeRangeBrowser() {
  const view = useSyncExternalStore(subscribeView, readView, () => "grid" as View);
  const [family, setFamily] = useState<string>(ALL);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (x: (typeof INDEX)[number]) => (family === ALL || x.f.id === family) && words.every((w) => x.hay.includes(w));
  const visible = HOME_FAMILIES.map((f, index) => ({ f, index, products: INDEX.filter((x) => x.f === f && matches(x)).map((x) => x.p) })).filter((g) => g.products.length > 0);

  const chips = [{ id: ALL, short: "All", count: INDEX.length }, ...HOME_FAMILIES.map((f) => ({ id: f.id, short: f.chip, count: f.products.length }))];

  /**
   * Filtering shortens the page, so a visitor scrolled down the list would be left at an
   * arbitrary point. After the list re-renders, bring the top of the results back to just
   * under the sticky toolbar (only when the toolbar is stuck, i.e. the visitor is below it).
   */
  const showResultsTop = () => {
    const root = rootRef.current;
    const bar = barRef.current;
    if (!(root && bar)) {
      return;
    }
    // The sticky offset of the toolbar is the site header height on this screen size.
    const top = root.getBoundingClientRect().top + window.scrollY - (Number.parseFloat(getComputedStyle(bar).top) || 0);
    if (window.scrollY > top) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    }
  };

  const chooseFamily = (id: string) => {
    flushSync(() => setFamily(id));
    showResultsTop();
  };

  const reset = () => {
    flushSync(() => {
      setQuery("");
      setFamily(ALL);
    });
    showResultsTop();
  };

  return (
    <div ref={rootRef}>
      {/* Toolbar: one row on desktop (search · family chips · view switch); search wraps above on smaller screens */}
      {/* Own view-transition layer ("range-toolbar", globals.css) so swapping photos glide under the toolbar, not over it */}
      <div ref={barRef} style={{ viewTransitionName: "range-toolbar" }} className="sticky top-16 z-20 -mx-4 border-b border-line bg-canvas/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-canvas/85 sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:flex-nowrap">
          <label className="relative w-full lg:w-auto lg:min-w-[10rem] lg:max-w-[15rem] lg:flex-1">
            <span className="sr-only">Search the home range</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-3" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. 5 kW, 48 V"
              className="h-10 w-full rounded-full border border-line bg-surface pr-3 pl-9 text-small text-ink placeholder:text-ink-3 focus-visible:border-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-lithon-blue"
            />
          </label>
          <div
            role="group"
            aria-label="Filter by product family"
            className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={family === c.id}
                onClick={() => chooseFamily(c.id)}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 text-small whitespace-nowrap transition-colors",
                  family === c.id ? "border-ink bg-ink text-white" : "border-line bg-canvas text-ink-2 hover:border-line-strong hover:text-ink",
                  focusRing
                )}
              >
                {c.short}
                <span className={cn("tabular", family === c.id ? "text-white/70" : "text-ink-3")}>{c.count}</span>
              </button>
            ))}
          </div>
          <fieldset className="flex shrink-0 rounded-full border border-line bg-canvas p-0.5">
            <legend className="sr-only">View</legend>
            {(
              [
                { v: "grid", label: "Grid view", Icon: LayoutGrid },
                { v: "list", label: "List view", Icon: List },
              ] as const
            ).map(({ v, label, Icon }) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                aria-label={label}
                title={label}
                onClick={() => saveView(v)}
                className={cn("flex h-9 w-9 items-center justify-center rounded-full transition-colors", view === v ? "bg-ink text-white" : "text-ink-2 hover:text-ink", focusRing)}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </fieldset>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.reduce((t, g) => t + g.products.length, 0)} products shown
      </p>

      {visible.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-body text-ink-2">No products match “{query}”.</p>
          <button type="button" onClick={reset} className={cn("mt-4 min-h-11 rounded-full border border-line px-5 text-small font-[500] text-ink hover:border-line-strong", focusRing)}>
            Show all products
          </button>
        </div>
      )}

      {visible.map(({ f, index, products }) =>
        view === "grid" ? (
          <section key={f.id} id={f.id} aria-labelledby={`${f.id}-title`} className="scroll-mt-36 pt-14 lg:pt-16">
            <FamilyHeader f={f} index={index} compact />
            <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
              {products.map((p) => (
                <li key={p.id} id={p.id} className="scroll-mt-36">
                  <HomeProductCard p={p} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section key={f.id} id={f.id} aria-labelledby={`${f.id}-title`} className="scroll-mt-36 border-b border-line py-14 last:border-b-0 lg:py-20">
            <div className="lg:grid lg:grid-cols-12 lg:gap-6">
              <div className="mb-10 lg:col-span-4 lg:mb-0">
                <div className="lg:sticky lg:top-44">
                  <FamilyHeader f={f} index={index} />
                </div>
              </div>
              <div className="lg:col-span-8">
                {products.map((p) => (
                  <ProductListEntry key={p.id} p={p} />
                ))}
              </div>
            </div>
          </section>
        )
      )}
    </div>
  );
}
