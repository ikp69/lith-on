"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface TabbedPanel {
  id: string;
  /** Short chip label, sentence case. */
  label: ReactNode;
  panel: ReactNode;
  /** Beside layout only: the panel's words, shown in the side column under the chips. */
  aside?: ReactNode;
}

interface TabbedPanelsProps {
  panels: TabbedPanel[];
  /** Accessible name for the tab list (e.g. the section heading). */
  label: string;
  className?: string;
  /** Classes for the wrapper around the panels (e.g. a fixed min height). */
  panelClassName?: string;
  /**
   * Beside layout (design.md §6, heading beside the figure): from 1024px the intro and the chips share a
   * 5-column side column, with each panel's `aside` under the chips, and the panels take the other 7. Both halves are
   * tab panels of the same tab. Phones: intro, chips, aside, panel.
   */
  intro?: ReactNode;
}

/**
 * One section, one screen (design.md §6). Shows one panel at a time behind a
 * row of chips, so a section with four topics stays within the viewport
 * instead of stacking down the page. WAI-ARIA tabs: arrow keys, Home and End
 * move between chips. Every panel is rendered (inactive ones `hidden`), so all
 * content is in the HTML for search engines and no-JS visitors see the first.
 */
export function TabbedPanels({ panels, label, className, panelClassName, intro }: TabbedPanelsProps) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const next = (i + panels.length) % panels.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: panels.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      focusTab(keys[e.key]);
    }
  };

  const tabs = (
    <div role="tablist" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {panels.map((p, i) => (
        <button
          key={p.id}
          ref={(el) => {
            tabRefs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`${base}-tab-${p.id}`}
          aria-selected={i === active}
          aria-controls={intro && p.aside ? `${base}-aside-${p.id} ${base}-panel-${p.id}` : `${base}-panel-${p.id}`}
          tabIndex={i === active ? 0 : -1}
          onClick={() => setActive(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
          className={cn(
            "min-h-10 shrink-0 rounded-full border px-4 text-small whitespace-nowrap transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue",
            i === active ? "border-lithon-blue bg-lithon-blue text-white" : "border-line bg-canvas text-ink-2 hover:border-ink hover:text-ink"
          )}
        >
          {p.label}
        </button>
      ))}
    </div>
  );

  const body = panels.map((p, i) => (
    <div
      key={p.id}
      role="tabpanel"
      id={`${base}-panel-${p.id}`}
      aria-labelledby={`${base}-tab-${p.id}`}
      hidden={i !== active}
      className="motion-safe:animate-[sheet-fade-in_400ms_ease-out]"
    >
      {p.panel}
    </div>
  ));

  if (intro) {
    return (
      <div className={cn("grid gap-8 lg:grid-cols-12 lg:gap-x-10", className)}>
        <div className="flex min-w-0 flex-col lg:col-span-5 lg:self-center">
          {intro}
          {tabs}
          {panels.map((p, i) =>
            p.aside ? (
              <div
                key={p.id}
                role="tabpanel"
                id={`${base}-aside-${p.id}`}
                aria-labelledby={`${base}-tab-${p.id}`}
                hidden={i !== active}
                className="mt-6 motion-safe:animate-[sheet-fade-in_400ms_ease-out]"
              >
                {p.aside}
              </div>
            ) : null
          )}
        </div>
        <div className={cn("min-w-0 lg:col-span-7 lg:self-center", panelClassName)}>{body}</div>
      </div>
    );
  }

  return (
    <div className={className}>
      {tabs}
      <div className={cn("mt-6 lg:mt-8", panelClassName)}>{body}</div>
    </div>
  );
}
