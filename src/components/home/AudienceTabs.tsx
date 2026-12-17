"use client";

import { type KeyboardEvent, useRef } from "react";
import { cn } from "@/lib/utils";

export type Audience = "business" | "home";

/** The two audience labels of design.md §2a, in tab order. */
export const AUDIENCE_TABS: { id: Audience; label: string }[] = [
  { id: "business", label: "For business & utilities" },
  { id: "home", label: "For homes & shops" },
];

export const audienceTabId = (base: string, id: Audience) => `${base}-tab-${id}`;
export const audiencePanelId = (base: string, id: Audience) => `${base}-panel-${id}`;

/**
 * Segmented audience switch with ARIA tabs: arrow keys, Home and End move between
 * the two; only the selected tab is in the tab order. Two equal halves on phones,
 * content width on desktop. Pair each panel with `audiencePanelId(base, id)`.
 */
export function AudienceTabs({ base, active, onChange, label }: { base: string; active: Audience; onChange: (a: Audience) => void; label: string }) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") {
      return;
    }
    e.preventDefault();
    let next = i === 0 ? 1 : 0;
    if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = AUDIENCE_TABS.length - 1;
    }
    onChange(AUDIENCE_TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className="grid grid-cols-2 rounded-full bg-surface p-1 lg:inline-grid lg:shrink-0">
      {AUDIENCE_TABS.map((t, i) => {
        const selected = active === t.id;
        return (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={audienceTabId(base, t.id)}
            aria-selected={selected}
            aria-controls={audiencePanelId(base, t.id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "min-h-11 rounded-full px-4 text-small font-[500] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue max-[380px]:px-2 max-[380px]:text-[13px] lg:px-5",
              selected ? "bg-white text-ink shadow-card" : "text-ink-2 hover:text-ink"
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
