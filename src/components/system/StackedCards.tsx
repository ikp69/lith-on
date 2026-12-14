"use client";

import type { MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/utils";

/**
 * Scroll so the card lands where it sticks. The site's Lenis adds a fixed -96px to every in-page anchor, so the
 * chips scroll themselves: through Lenis with no extra offset when it runs, natively otherwise.
 */
function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const mark = document.getElementById(id);
  if (!mark || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();
  event.stopPropagation();
  // Both Lenis (when given an element) and native scrolling honour the mark's scroll-margin-top.
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(mark, { offset: 0 });
  } else {
    mark.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  window.history.replaceState(null, "", `#${id}`);
}

export interface StackedCard {
  /** Anchor id: `#id` scrolls to the card where it sticks. Unique on the page. */
  id: string;
  /** Chip label in the sticky bar. */
  label: string;
  /** The card body. Keep it to one screen: a heading, a line or two, one row of facts or one figure (design.md §6). */
  content: ReactNode;
}

interface StackedCardsProps {
  items: StackedCard[];
  /** Accessible name of the chip bar, e.g. "Industries". */
  label: string;
  /** Optional action at the right end of the chip bar (one tertiary or secondary button). */
  action?: ReactNode;
  className?: string;
  /** Extra classes for every card (padding, ground). */
  cardClassName?: string;
}

/**
 * Stacked sticky cards (design.md §6, after razorpay.com's product stack). On desktop each card sticks under a sticky
 * chip bar, 24px lower than the card before it, so the cards pile like a deck and the visitor always sees one
 * screen-sized card. Every card is sized from the screen height (`--stack-card-h`), so it fits at 1280 × 800 and
 * 1440 × 900. Below 1024px, on screens under 600px tall, and with reduced motion it is a plain list.
 *
 * Plain anchor links: each card has a zero-height mark in normal flow whose `scroll-margin-top` equals the card's
 * sticky offset, so `#id` lands exactly where the card sticks, with or without JavaScript. The chip for the card on
 * top is marked `aria-current="location"`.
 */
export function StackedCards({ items, label, action, className, cardClassName }: StackedCardsProps) {
  const [active, setActive] = useState(items[0]?.id);
  const stack = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = stack.current;
    if (!root) {
      return;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      let current = items[0]?.id;
      for (const mark of root.querySelectorAll<HTMLElement>("[data-stack-mark]")) {
        const stickAt = Number.parseFloat(getComputedStyle(mark).scrollMarginTop) || 0;
        if (mark.getBoundingClientRect().top <= stickAt + 4) {
          current = mark.id;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(measure);
      }
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  // Keep the current chip in view inside the bar (sideways only, never scrolling the page).
  useEffect(() => {
    const bar = chips.current;
    const chip = bar?.querySelector<HTMLElement>("[aria-current]");
    if (!(bar && chip)) {
      return;
    }
    const left = chip.offsetLeft - bar.offsetLeft;
    if (left < bar.scrollLeft || left + chip.offsetWidth > bar.scrollLeft + bar.clientWidth) {
      bar.scrollTo({ left: Math.max(0, left - 16), behavior: "smooth" });
    }
  }, [active]);

  return (
    <div ref={stack} className={cn("stack", className)}>
      <nav aria-label={label} className="stack-bar">
        <div className="flex h-full items-center gap-4">
          <ul ref={chips} className="flex min-w-0 flex-1 gap-1 overflow-x-auto py-1">
            {items.map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={(event) => jumpTo(event, item.id)}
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
          {action ? <div className="hidden shrink-0 lg:block">{action}</div> : null}
        </div>
      </nav>
      {items.map((item, index) => (
        <StackedCardShell key={item.id} item={item} index={index} className={cardClassName} />
      ))}
    </div>
  );
}

function StackedCardShell({ item, index, className }: { item: StackedCard; index: number; className?: string }) {
  const style = { "--i": index } as React.CSSProperties;
  return (
    <>
      <span id={item.id} data-stack-mark="" className="stack-mark" style={style} />
      <article aria-label={item.label} className={cn("stack-card", className)} style={style}>
        {item.content}
      </article>
    </>
  );
}
