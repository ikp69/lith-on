"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface SectionNavItem {
  /** Id of the section on the page. */
  id: string;
  label: string;
}

/**
 * Sticky in-page section bar under the header (inspired by the anchor tabs on
 * microtek.in's customer care page). Plain anchor links, so it works without
 * JavaScript; the section in view is marked with aria-current. Sits at
 * --header-pinned, the scrolled header's visible height. Do not use on pages with a ScrollStory,
 * whose pinned intro also sticks under the header.
 */
export function SectionNav({ items, label = "On this page" }: { items: SectionNavItem[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      // A section counts as current while it crosses the band just under the bar.
      { rootMargin: "-120px 0px -60% 0px" }
    );
    for (const s of sections) {
      observer.observe(s);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-(--header-pinned) z-30 border-line border-b bg-canvas/95 backdrop-blur-sm">
      <ul className="container-site flex gap-1 overflow-x-auto py-2">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center rounded-full px-4 text-small transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue",
                active === item.id ? "bg-lithon-blue text-white" : "text-ink-2 hover:bg-surface hover:text-ink"
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
