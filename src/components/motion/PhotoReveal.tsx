"use client";

import { inView } from "motion";
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { motionEnabled, STAGGER } from "./motion-env";

/**
 * M11 Photo reveal: as a photo scrolls into view it fades in while the picture inside its
 * frame settles from 1.16 to its normal size, once. Mark the part that zooms with
 * `data-photo-zoom`, inside a clipped frame. `order` staggers photos in the same row.
 * Visible without JavaScript and under reduced motion (globals.css, "M11").
 */
export function PhotoReveal({ children, order = 0, className }: { children: ReactNode; order?: number; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }
    if (!motionEnabled()) {
      el.setAttribute("data-revealed", "");
      return;
    }
    el.setAttribute("data-armed", ""); // cancels the CSS failsafe; we drive it now
    return inView(el, () => el.setAttribute("data-revealed", ""), { amount: 0.2 });
  }, []);

  return (
    <figure ref={ref} data-photo-reveal="" style={{ "--photo-delay": `${order * STAGGER.items}s` } as CSSProperties} className={className}>
      {children}
    </figure>
  );
}
