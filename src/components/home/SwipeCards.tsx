"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface SwipeCard {
  id: string;
  /** Short chip label. */
  chip: string;
  title: string;
  /** Top of the card: a diagram or figure, styled by the caller. */
  media: ReactNode;
  /** Words under the title. */
  text?: ReactNode;
  /** Under the words: results and links. Cards share one height (the rail
   * stretches them), so give every card text of about the same length. */
  foot?: ReactNode;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Phones and tablets: a section's topics as cards in a native swipe rail, the
 * next card peeking in at the right edge ("Four problems", "Engineering").
 * The chip row above follows the swipe and jumps to a card on tap. It stays
 * pinned under the header while the section is in view, edge to edge on the
 * section's background, with a soft fade under it.
 * Every card is in the HTML, so all four stories stay readable without JS.
 */
/** `wide`: cards nearly the full screen width (big figures), the next one still peeking in. */
export function SwipeCards({ cards, label, wide = false }: { cards: SwipeCard[]; label: string; wide?: boolean }) {
  const railRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const chipRowRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  // The card nearest the rail's left edge is the active one.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) {
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const start = rail.getBoundingClientRect().left + Number.parseFloat(getComputedStyle(rail).paddingLeft);
      let best = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const [i, el] of [...rail.children].entries()) {
        const d = Math.abs(el.getBoundingClientRect().left - start);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the active chip in view in its own (scrollable) row.
  useEffect(() => {
    const row = chipRowRef.current;
    const chip = chipRefs.current[active];
    if (!(row && chip)) {
      return;
    }
    const r = row.getBoundingClientRect();
    const c = chip.getBoundingClientRect();
    if (c.left < r.left || c.right > r.right - 32) {
      row.scrollBy({ left: c.left - r.left - 16, behavior: reduced() ? "auto" : "smooth" });
    }
  }, [active]);

  const go = (i: number) => {
    const rail = railRef.current;
    const card = rail?.children[i] as HTMLElement | undefined;
    if (!(rail && card)) {
      return;
    }
    const behavior = reduced() ? "auto" : "smooth";
    rail.scrollBy({ left: card.getBoundingClientRect().left - rail.getBoundingClientRect().left - Number.parseFloat(getComputedStyle(rail).paddingLeft), behavior });
    // Bar stuck under the header with the card's top scrolled past: bring the card back under the bar.
    const bar = barRef.current;
    if (bar && getComputedStyle(bar).position === "sticky") {
      const barBottom = bar.getBoundingClientRect().bottom;
      const top = rail.getBoundingClientRect().top;
      if (top < barBottom) {
        window.scrollBy({ top: top - barBottom - 8, behavior });
      }
    }
  };

  return (
    <div>
      <div
        ref={barRef}
        className="sticky top-[var(--header-pinned)] z-20 -mx-4 bg-canvas-warm px-4 pt-2.5 pb-2 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-3 after:bg-linear-to-b after:from-canvas-warm after:to-transparent after:content-[''] sm:-mx-6 sm:px-6"
      >
        <div
          ref={chipRowRef}
          role="group"
          aria-label={label}
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pr-10 pb-1 [mask-image:linear-gradient(to_right,#000_calc(100%-32px),transparent)] [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              type="button"
              aria-controls={c.id}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 text-small whitespace-nowrap transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue",
                i === active ? "border-lithon-blue bg-lithon-blue text-white" : "border-line bg-canvas text-ink-2 hover:border-ink hover:text-ink"
              )}
            >
              {c.chip}
            </button>
          ))}
        </div>
      </div>

      <section
        ref={railRef}
        aria-label={`${label}: swipe for more`}
        className="-mx-4 mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pt-1 pb-6 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c, i) => (
          <article
            key={c.id}
            id={c.id}
            data-replay-root=""
            aria-roledescription="card"
            aria-label={`${i + 1} of ${cards.length}: ${c.title}`}
            className={cn("flex shrink-0 snap-start flex-col overflow-hidden rounded-media bg-canvas shadow-card", wide ? "w-[92%] sm:w-[72%]" : "w-[86%] sm:w-[62%]")}
          >
            {c.media}
            <div className="px-5 pt-5 pb-5">
              <h3 className="text-heading-3 text-balance text-ink">{c.title}</h3>
              {c.text}
              {c.foot && <div className="pt-5">{c.foot}</div>}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
