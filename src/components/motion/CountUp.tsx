"use client";

import { animate, inView } from "motion";
import { useEffect, useRef } from "react";
import { DURATION, EASE_OUT, prefersReducedMotion } from "./motion-env";
import { replayOnView } from "./replay-on-view";

interface CountUpProps {
  value: number;
  decimals?: number;
  /** Locale used for grouping separators (en-IN gives 1,00,000). */
  locale?: string;
  className?: string;
  /** Seconds to wait after the number enters view before counting. */
  delay?: number;
  /** Count again from zero each time it comes back into view (swipe cards). */
  replay?: boolean;
}

function format(n: number, decimals: number, locale: string) {
  return n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/**
 * M3 Count-up. The final value is server-rendered (correct for SEO, no-JS and
 * reduced motion). Counting only happens for numbers that start below the
 * fold, so a visible number never jumps back to zero.
 */
export function CountUp({ value, decimals = 0, locale = "en-IN", className, delay = 0, replay = false }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      return;
    }
    if (replay) {
      let run: { stop: () => void } | undefined;
      el.textContent = format(0, decimals, locale);
      const stop = replayOnView(
        el,
        () => {
          run = animate(0, value, {
            duration: DURATION.deliberate,
            delay,
            ease: EASE_OUT,
            onUpdate: (v) => {
              el.textContent = format(v, decimals, locale);
            },
          });
        },
        () => {
          run?.stop();
          el.textContent = format(0, decimals, locale);
        }
      );
      return () => {
        stop();
        run?.stop();
        el.textContent = format(value, decimals, locale);
      };
    }
    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) {
      return;
    }
    el.textContent = format(0, decimals, locale);
    const stop = inView(el, () => {
      animate(0, value, {
        duration: DURATION.deliberate,
        delay,
        ease: EASE_OUT,
        onUpdate: (v) => {
          el.textContent = format(v, decimals, locale);
        },
      });
    }, { amount: 0.6 });
    return () => {
      stop();
      el.textContent = format(value, decimals, locale);
    };
  }, [value, decimals, locale, delay, replay]);

  return (
    <span ref={ref} className={className}>
      {format(value, decimals, locale)}
    </span>
  );
}
