"use client";

import { useEffect, useRef } from "react";

/**
 * A 2px Lith-On Blue line under the header that fills left to right as the
 * visitor reads the element `targetId` (docs/REDESIGN_PLAN.md Phase 3, blog).
 * scaleX only, driven by scroll position (not a timed animation), one rAF per
 * frame. At rest, and without JavaScript, it has zero width, so nothing is
 * hidden behind a script. Decorative: progress is not announced.
 */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const el = bar.current;
    if (!(target && el)) {
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = target.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / travel));
      // Tailwind v4 scale-x-* sets the CSS "scale" property, so drive that (a transform would multiply with it)
      el.style.scale = `${p} 1`;
    };
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-(--header-pinned) z-40 h-0.5">
      <span ref={bar} className="block h-full origin-left scale-x-0 bg-lithon-blue" />
    </div>
  );
}
