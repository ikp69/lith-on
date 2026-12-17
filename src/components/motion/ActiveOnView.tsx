"use client";

import { inView } from "motion";
import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { motionEnabled } from "./motion-env";
import { replayOnView } from "./replay-on-view";

/**
 * M7 trigger for CSS-driven diagrams. Renders a `group` with
 * data-active="true" so the server, no-JS and reduced-motion output shows the
 * final state. On the client, if the element starts below the fold, it is
 * reset to "false" and set back to "true" once when it enters view.
 * Children animate with `group-data-[active=true]:` classes. `delay` (ms)
 * waits that long after it enters view before starting. `replay` resets it
 * each time it leaves view and plays it again on return (swipe cards).
 */
export function ActiveOnView({ children, className, amount = 0.35, delay = 0, replay = false }: { children: ReactNode; className?: string; amount?: number; delay?: number; replay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!(el && motionEnabled())) {
      return;
    }
    if (replay) {
      let timer = 0;
      el.dataset.active = "false";
      const stop = replayOnView(
        el,
        () => {
          timer = window.setTimeout(() => {
            el.dataset.active = "true";
          }, delay);
        },
        () => {
          window.clearTimeout(timer);
          el.dataset.active = "false";
        }
      );
      return () => {
        stop();
        window.clearTimeout(timer);
        el.dataset.active = "true";
      };
    }
    if (el.getBoundingClientRect().top < window.innerHeight) {
      return;
    }
    el.dataset.active = "false";
    let timer = 0;
    const stop = inView(
      el,
      () => {
        timer = window.setTimeout(() => {
          el.dataset.active = "true";
        }, delay);
      },
      { amount }
    );
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [amount, delay, replay]);

  return (
    <div ref={ref} data-active="true" className={cn("group", className)}>
      {children}
    </div>
  );
}
