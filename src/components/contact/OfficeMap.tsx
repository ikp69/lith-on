"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { type KeyboardEvent, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { CONTACT_OFFICES, directionsLink, mapEmbed, type Office, oneLine, PLANT_FACT } from "@/data/offices";
import { cn } from "@/lib/utils";

const focusCls = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

/**
 * Google's keyless embed draws its own place card in the top-left corner. The
 * iframe starts this far above the frame so the card is clipped off; the
 * attribution and controls at the bottom stay visible. The place sits at the
 * iframe's centre, which is half this value above the frame's centre.
 */
const CARD_CLIP = 180;

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Desktop (lg) puts the map behind the ledger; below it the map sits inside the open site's panel. */
const DESKTOP = "(min-width: 1024px)";
const subscribeDesktop = (cb: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** null on the server and during hydration, so no map is rendered until the layout is known. */
const useDesktop = () =>
  useSyncExternalStore<boolean | null>(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => null
  );

/**
 * Office map v2 (proposed 18 Dec 2026, /design-system#Offices). A Google map
 * in its natural colours fills the frame, showing Google's own pin on the
 * chosen site. On desktop a white ledger floats over its left side: the three
 * sites as a one-open accordion (number, role, city); the open site's address,
 * directions and copy button sit directly under its row, and opening a site
 * moves the map. Below 1024px the map sits inside the open site's panel,
 * under its address and actions. Up, Down, Home and End
 * move between rows; only the chosen map loads.
 * Addresses from src/data/offices.ts (owner, 8 Dec 2026).
 */
export function OfficeMap({ offices = CONTACT_OFFICES, className }: { offices?: readonly Office[]; className?: string }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState<Office["id"] | null>(null);
  const base = useId();
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const office = offices[active] ?? offices[0];
  const desktop = useDesktop();

  useEffect(() => {
    if (!copied) {
      return;
    }
    const t = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const select = (i: number) => {
    if (i !== active) {
      setActive(i);
      setLoaded(false);
      setCopied(null);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: offices.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      rowRefs.current[(keys[e.key] + offices.length) % offices.length]?.focus();
    }
  };

  const copyAddress = async (o: Office) => {
    try {
      await navigator.clipboard.writeText(oneLine(o));
      setCopied(o.id);
    } catch {
      // Clipboard blocked (insecure context or permission): the address stays selectable on screen.
      setCopied(null);
    }
  };

  // One iframe, placed by layout: behind the ledger on desktop, inside the open panel on phones and tablets.
  const mapFrame = (
    <iframe
      key={office.id}
      src={mapEmbed(office)}
      title={`Map of the Lith-On ${office.title.toLowerCase()}, ${office.city}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      onLoad={() => setLoaded(true)}
      style={{ top: -CARD_CLIP, height: `calc(100% + ${CARD_CLIP}px)` }}
      className={cn("absolute inset-x-0 w-full border-0 motion-safe:transition-opacity motion-safe:duration-500", loaded ? "opacity-100" : "opacity-0")}
    />
  );

  return (
    <div className={cn("relative overflow-hidden rounded-media border border-line bg-canvas lg:min-h-[560px] lg:bg-surface", className)}>
      {/* Map ground (desktop) */}
      {desktop === true && <div className="absolute inset-0 overflow-hidden">{mapFrame}</div>}

      {/* Ledger */}
      <div className="relative bg-canvas lg:m-6 lg:w-[400px] lg:rounded-control lg:shadow-[0_1px_2px_rgb(17_24_39/0.06),0_12px_32px_-8px_rgb(17_24_39/0.18)] xl:w-[420px]">
        <div className="flex items-baseline justify-between border-line border-b px-6 pt-6 pb-4">
          <p className="text-label text-ink-3">Our sites</p>
          <p className="tabular text-label text-ink-3">
            {num(active)} / {num(offices.length - 1)}
          </p>
        </div>

        {offices.map((o, i) => {
          const open = i === active;
          const headId = `${base}-head-${o.id}`;
          const panelId = `${base}-panel-${o.id}`;
          return (
            <div key={o.id} className={cn("border-line border-b last:border-b-0", open ? "bg-canvas" : "")}>
              <h3>
                <button
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  type="button"
                  id={headId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  aria-disabled={open}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "group grid min-h-16 w-full grid-cols-[2.25rem_1fr] items-baseline gap-x-2 px-6 py-4 sm:grid-cols-[2.25rem_1fr_auto] text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lithon-blue",
                    open ? "cursor-default" : "hover:bg-surface"
                  )}
                >
                  <span className={cn("tabular text-small transition-colors", open ? "text-lithon-blue" : "text-ink-3")}>{num(i)}</span>
                  <span className={cn("text-heading-3 transition-colors", open ? "text-ink" : "text-ink-2 group-hover:text-ink")}>{o.title}</span>
                  <span className={cn("col-start-2 text-small transition-colors sm:col-start-auto", open ? "text-lithon-blue" : "text-ink-3")}>{o.city}</span>
                </button>
              </h3>

              {/* Open: grid row grows from 0fr to 1fr. Closed panels stay in the HTML but are inert. */}
              <section
                id={panelId}
                aria-labelledby={headId}
                inert={!open}
                className={cn("grid motion-safe:transition-[grid-template-rows] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className={cn("pr-6 pb-5 pl-[4.25rem] transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}>
                    <address className="text-small text-ink-2 not-italic">{oneLine(o)}</address>
                    {o.id === "manufacturing" && <p className="mt-2 text-small text-ink-3">{PLANT_FACT}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-x-6">
                      <a
                        href={directionsLink(o)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn("group/link inline-flex min-h-11 items-center gap-2 rounded-sm text-small font-[500] text-lithon-blue", focusCls)}
                      >
                        <span className="underline-offset-4 group-hover/link:underline">Get directions</span>
                        <ArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                        <span className="sr-only">(opens Google Maps in a new tab)</span>
                      </a>
                      <button type="button" onClick={() => copyAddress(o)} className={cn("inline-flex min-h-11 items-center gap-2 rounded-sm text-small text-ink-2 hover:text-ink", focusCls)}>
                        {copied === o.id ? <Check className="size-4 text-lithon-blue" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                        {copied === o.id ? "Copied" : "Copy address"}
                      </button>
                    </div>
                  </div>
                  {open && desktop === false && (
                    <div className="relative mx-4 mb-4 h-[300px] overflow-hidden rounded-control border border-line bg-surface sm:mx-6 sm:mb-6 sm:h-[380px]">{mapFrame}</div>
                  )}
                </div>
              </section>
            </div>
          );
        })}
        <p aria-live="polite" className="sr-only">
          {copied ? "Address copied" : ""}
        </p>
      </div>
    </div>
  );
}
