"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, LayoutGrid, List, Search, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { focusRing, ProductFacts, ProductListEntry, ProductPlate, ProductSpecs, WhatsAppProductLink } from "@/components/home-range/HomeProductParts";
import { HOME_FAMILIES, type HomeFamily, type HomeProduct } from "@/data/home-products";
import { cn } from "@/lib/utils";

/**
 * The home range on /products/home, browsable like the product catalogue
 * prototype (data-sources/lith-on-reco): a sticky bar with search, family
 * filters and a view switch, as in a file explorer.
 *  - Grid: product cards grouped by family; a card opens the full
 *    specifications in a dialog.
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
const familyOf = (id: string) => INDEX.find((x) => x.p.id === id)?.f;

function ProductCard({ p, onOpen }: { p: HomeProduct; onOpen: (id: string) => void }) {
  return (
    <li id={p.id} className="scroll-mt-36">
      <button
        type="button"
        onClick={() => onOpen(p.id)}
        aria-haspopup="dialog"
        className={cn("group flex h-full w-full flex-col rounded-media border border-line bg-canvas p-4 text-left transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-card", focusRing)}
      >
        <ProductPlate toScale p={p} sizes="(min-width: 1280px) 340px, (min-width: 640px) 45vw, 90vw" className="aspect-[4/3] w-full" pad="p-6" />
        <span className="mt-4 block px-1 text-heading-3 text-ink group-hover:text-lithon-blue">{p.name}</span>
        <span className="tabular mt-1 block px-1 text-small text-ink-3">{p.variants ? p.variants.map((v) => v.label).join(" / ") : p.tags.slice(0, 2).join(" ")}</span>
        <span className="mt-3 flex flex-wrap gap-1.5 px-1">
          {p.tags.map((t) => (
            <span key={t} className="tabular rounded-full bg-surface px-2.5 py-0.5 text-small text-lithon-blue">
              {t}
            </span>
          ))}
        </span>
        <span className="mt-auto block w-full pt-4">
          <span className="flex justify-end border-t border-line px-1 pt-3">
            <span className="inline-flex items-center gap-2 text-small font-[500] text-lithon-blue">
              View specifications
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}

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
  const [openId, setOpenId] = useState<string | null>(null);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (x: (typeof INDEX)[number]) => (family === ALL || x.f.id === family) && words.every((w) => x.hay.includes(w));
  const visible = HOME_FAMILIES.map((f, index) => ({ f, index, products: INDEX.filter((x) => x.f === f && matches(x)).map((x) => x.p) })).filter((g) => g.products.length > 0);

  const open = openId ? INDEX.find((x) => x.p.id === openId)?.p : undefined;
  const chips = [{ id: ALL, short: "All", count: INDEX.length }, ...HOME_FAMILIES.map((f) => ({ id: f.id, short: f.chip, count: f.products.length }))];

  const reset = () => {
    setQuery("");
    setFamily(ALL);
  };

  return (
    <div>
      {/* Toolbar: one row on desktop (search · family chips · view switch); search wraps above on smaller screens */}
      <div className="sticky top-16 z-20 -mx-4 border-b border-line bg-canvas/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-canvas/85 sm:-mx-6 sm:px-6">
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
                onClick={() => setFamily(c.id)}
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
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.id} p={p} onOpen={setOpenId} />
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

      {/* Specification dialog (grid view) */}
      <Dialog.Root open={Boolean(open)} onOpenChange={(o) => !o && setOpenId(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/40" />
          <Dialog.Content className="fixed inset-x-0 bottom-0 z-[71] max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-media bg-canvas p-6 shadow-popover sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[min(56rem,calc(100vw-3rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-media sm:p-8">
            {open && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-label text-ink-3">{familyOf(open.id)?.title}</p>
                  <Dialog.Close className={cn("-mt-2 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:bg-surface", focusRing)} aria-label="Close">
                    <X className="h-5 w-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <div className="mt-2 grid gap-8 md:grid-cols-[minmax(0,17rem)_1fr]">
                  <ProductPlate scrollable p={open} sizes="272px" className="aspect-square w-full max-w-[17rem]" />
                  <div className="min-w-0">
                    <Dialog.Title className="text-heading-2 text-ink">{open.name}</Dialog.Title>
                    <Dialog.Description className="tabular mt-1 text-small text-ink-3">{open.tags.join(" · ")}</Dialog.Description>
                    <ProductFacts p={open} />
                    <h3 className="mt-6 text-label text-ink-3">Specifications</h3>
                    <div className="mt-2">
                      <ProductSpecs p={open} />
                    </div>
                    <WhatsAppProductLink p={open} className="mt-5" />
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
