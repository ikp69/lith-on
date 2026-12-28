"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ModelLink {
  name: string;
  href: string;
  current: boolean;
}

/**
 * Links to the specifications of the other models. Below 1024px: one line that
 * swipes sideways and opens with the current model in view (owner request,
 * 28 Dec 2026). From 1024px the links wrap, since a mouse cannot swipe.
 */
export function ModelSwitcher({ models, className }: { models: ModelLink[]; className?: string }) {
  const listRef = useRef<HTMLUListElement>(null);

  // Moves only the row, never the page.
  useEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && current) {
      const offset = current.getBoundingClientRect().left - list.getBoundingClientRect().left;
      list.scrollLeft += offset - (list.clientWidth - current.offsetWidth) / 2;
    }
  }, []);

  return (
    <nav aria-label="Specifications for another model" className={cn("-mx-4 min-w-0 sm:-mx-6 lg:mx-0", className)}>
      <ul ref={listRef} className="flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:px-6 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {models.map((m) => (
          <li key={m.href} className="shrink-0">
            <Link
              href={m.href}
              aria-current={m.current ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-4 text-small whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue motion-reduce:transition-none",
                m.current ? "border-lithon-blue bg-lithon-blue text-on-dark" : "border-line-strong text-ink-2 hover:border-ink hover:text-ink"
              )}
            >
              {m.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
