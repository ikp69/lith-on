"use client";

import { useSyncExternalStore } from "react";
import { GROUNDS_TRIAL_KEY } from "@/components/motion/motion-env";
import { Button } from "@/components/system/Button";
import { cn } from "@/lib/utils";

/**
 * Section grounds v2 (PREVIEW, 4 Dec 2026). Owner asked for less white across
 * the site, without a dark footer. Shows each new ground at section scale
 * with real type, a hairline and a link, plus the planned home page order.
 * The switch turns the trial on for this browser only (localStorage); the
 * root layout's boot script applies it before paint on every page.
 * Classes live in globals.css ("Section grounds v2"). design.md is updated
 * only after approval.
 */

const GROUNDS = [
  { id: "steel", name: "Steel", spec: "#DFE4EC flat", use: "Tools, results, story sections. A clear step below today's second ground." },
  { id: "wash-blue", name: "Blue wash", spec: "#DCE5F4 → #EFF2F8, top to bottom", use: "Technology and engineering sections, closings." },
  { id: "wash-warm", name: "Warm wash", spec: "#F6E9E4 → #E8ECF2, diagonal", use: "Manufacturing, people, company story." },
  { id: "mist", name: "Mist", spec: "#EAEDF3 with a soft blue glow, top right", use: "Introductions and about sections." },
  { id: "studio", name: "Studio sweep", spec: "White light at centre → #D8DEE8 at the edges", use: "Behind product cut-outs: product rails, product pages." },
  { id: "blue-deep", name: "Deep blue", spec: "#0B3388 → #071D4F, diagonal", use: "One feature band per page: headline figures, a defence story, standards." },
] as const;

const HOME_ORDER = [
  ["Hero", "City hero (unchanged)"],
  ["Proof · stat band", "Deep blue"],
  ["About", "Mist"],
  ["Challenges", "Steel"],
  ["Products", "Studio sweep"],
  ["Engineering", "Blue wash + hex pattern"],
  ["Manufacturing", "Warm wash"],
  ["Results", "Steel"],
  ["Closing", "Blue wash"],
  ["Footer", "White (unchanged)"],
] as const;

/** The trial state lives on <html data-grounds>; components read it as an external store. */
const CHANGE_EVENT = "lithon-grounds-change";
const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
};
const isTrialOn = () => document.documentElement.dataset.grounds === "v2";
const serverSnapshot = () => false;

export function GroundsV2() {
  const on = useSyncExternalStore(subscribe, isTrialOn, serverSnapshot);

  const toggle = () => {
    const next = !on;
    try {
      if (next) {
        localStorage.setItem(GROUNDS_TRIAL_KEY, "v2");
        document.documentElement.dataset.grounds = "v2";
      } else {
        localStorage.removeItem(GROUNDS_TRIAL_KEY);
        document.documentElement.removeAttribute("data-grounds");
      }
    } catch {
      // Storage blocked: apply to this page view only.
      if (next) {
        document.documentElement.dataset.grounds = "v2";
      } else {
        document.documentElement.removeAttribute("data-grounds");
      }
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <>
      <div className="container-site pb-10">
        <div className="flex flex-col gap-6 rounded-media border border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="measure">
            <p className="text-body font-[500] text-ink">Try on the site</p>
            <p className="mt-1 text-small text-ink-2">
              Applies the new grounds to the home page in this browser only. Visitors keep seeing the current design. Open the home page after switching on.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label="Try section grounds v2 on the site"
              onClick={toggle}
              className={cn(
                "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue motion-reduce:transition-none",
                on ? "bg-lithon-blue" : "bg-line-strong"
              )}
            >
              <span className={cn("inline-block size-6 rounded-full bg-white shadow transition-transform motion-reduce:transition-none", on ? "translate-x-7" : "translate-x-1")} />
            </button>
            <Button href="/" variant="tertiary">
              Open the home page
            </Button>
          </div>
        </div>
      </div>

      {GROUNDS.map((g) => (
        <div key={g.id} className={`ground-${g.id}`}>
          <div className="container-site section-tight grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <div className="lg:col-span-7">
              <p className="text-label text-ink-3">
                ground-{g.id} · {g.spec}
              </p>
              <h3 className="mt-3 text-heading-1 text-ink">{g.name}</h3>
              <p className="mt-4 text-lead text-ink-2 measure">{g.use}</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <dl className="border-t border-line text-small">
                <div className="flex justify-between border-b border-line py-3">
                  <dt className="text-ink-3">Annual capacity</dt>
                  <dd className="tabular text-ink">250 MWh</dd>
                </div>
                <div className="flex justify-between border-b border-line py-3">
                  <dt className="text-ink-3">Grid-to-island cutover</dt>
                  <dd className="tabular text-ink">Under 20 ms</dd>
                </div>
              </dl>
              <div className="mt-5">
                <Button href="/capabilities" variant="tertiary">
                  Inside the plant
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="container-site py-12">
        <p className="text-label text-ink-3">Home page order with the trial on</p>
        <ol className="mt-4 grid gap-x-6 border-t border-line sm:grid-cols-2 lg:grid-cols-5">
          {HOME_ORDER.map(([section, ground], i) => (
            <li key={section} className="border-b border-line py-3">
              <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-small font-[500] text-ink">{section}</p>
              <p className="text-small text-ink-2">{ground}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
