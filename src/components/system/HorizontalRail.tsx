"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap-register";
import { isCoarsePointer, isDesktop, prefersReducedMotion } from "@/components/motion/motion-env";
import { getLenis } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/utils";
import { HEADER_PINNED } from "@/components/layout/header-metrics";

/**
 * Moves the rail to a progress value (0 = start, 1 = end). `smooth: false`
 * jumps immediately (for dragging); `smooth: true` animates (for release / keys).
 */
export type RailSeek = (progress: number, smooth?: boolean) => void;

/** Minimum pinned tail, in px of page scroll, when `tailRatio` is set. */
const MIN_TAIL_PX = 480;

/** Pinned mode: sideways movement (px) before a press becomes a drag rather than a click. */
const DRAG_START_PX = 6;
/** Pinned mode: how quickly the rail catches up with a drag or sideways swipe (Lenis lerp). */
const SIDEWAYS_LERP = 0.25;
/** Pixels per line, for wheels that report whole lines (Firefox with a mouse). */
const WHEEL_LINE_PX = 40;

interface HorizontalRailProps {
  /** Receives a seek function so external controls (e.g. a slider) can drive the rail. */
  controlRef?: RefObject<RailSeek | null>;
  children: ReactNode;
  /** Accessible name for the rail region. */
  label: string;
  /**
   * M5: on desktop (fine pointer, ≥1024px, motion allowed) pin the rail and
   * drive it with vertical scroll. Otherwise it is a native swipe rail.
   * Use for at most one or two rails per page (design.md §13).
   */
  scrollDriven?: boolean;
  /** Item width class applied by the caller on each child; this sets the gap. */
  className?: string;
  /** Optional content shown above the track (e.g. SectionIntro). Pinned with the rail. */
  header?: ReactNode;
  /** Optional content shown below the track (e.g. a progress axis). Pinned with the rail. */
  footer?: ReactNode;
  /**
   * From 1024px the track runs to the window edges instead of clipping at the
   * container, while its first and last items still align with the container.
   */
  bleed?: boolean;
  /**
   * Pinned mode only: extra pinned scroll after the track has finished
   * moving, as a fraction of the track's travel distance. Lets a footer
   * (e.g. an axis marker) finish its own motion before the section unpins.
   */
  tailRatio?: number;
  /**
   * Reports rail progress (0–1, scrubbed). `trackEnd` is the progress at which
   * the track stops moving (1 unless `tailRatio` adds a pinned tail).
   */
  onProgress?: (progress: number, trackEnd: number) => void;
}

/**
 * Horizontal rail (design.md §16).
 * - Phones / reduced motion / scrollDriven=false: native horizontal scroll
 *   with snap, plus previous/next buttons on desktop.
 * - scrollDriven on desktop: the section pins and vertical scroll moves the
 *   track. Keyboard focus on an off-screen item scrolls the page so it comes
 *   into view. Dragging the cards, or swiping sideways on a trackpad, also
 *   moves them, left or right; both simply scroll the page within the pin.
 */
export function HorizontalRail({
  children,
  label,
  scrollDriven = false,
  className,
  header,
  footer,
  bleed = false,
  controlRef,
  tailRatio = 0,
  onProgress,
}: HorizontalRailProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  const onProgressRef = useRef(onProgress);
  const [pinned, setPinned] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  // "03 / 08" counter: the item nearest the current progress, and the item count.
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const items = () => [...track.querySelectorAll<HTMLElement>("[data-rail-item]")];
    setCount(items().length);
    // Arrow keys move focus to the same position in the previous or next item.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") {
        return;
      }
      const list = items();
      const from = (e.target as HTMLElement).closest<HTMLElement>("[data-rail-item]");
      const at = from ? list.indexOf(from) : -1;
      const next = list[at + (e.key === "ArrowRight" ? 1 : -1)];
      const target = next?.querySelector<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])");
      if (at < 0 || !target) {
        return;
      }
      e.preventDefault();
      target.focus({ preventScroll: Boolean(tweenRef.current) });
      if (!tweenRef.current) {
        next.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest", inline: "start" });
      }
    };
    track.addEventListener("keydown", onKey);
    return () => track.removeEventListener("keydown", onKey);
  }, []);

  const report = useCallback((progress: number, trackEnd: number) => {
    const n = trackRef.current?.querySelectorAll("[data-rail-item]").length ?? 0;
    setCurrent(n > 1 ? Math.round(Math.min(1, progress / trackEnd) * (n - 1)) : 0);
    onProgressRef.current?.(progress, trackEnd);
  }, []);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  // Scroll-driven mode (desktop only)
  useEffect(() => {
    if (!scrollDriven || prefersReducedMotion() || isCoarsePointer() || !isDesktop()) {
      return;
    }
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) {
      return;
    }
    // Visible width excludes the viewport's inline padding, so the last item
    // stops aligned with the content edge rather than the window edge.
    const distance = () => {
      const cs = getComputedStyle(viewport);
      const inner = viewport.clientWidth - Number.parseFloat(cs.paddingLeft) - Number.parseFloat(cs.paddingRight);
      return Math.max(0, track.scrollWidth - inner);
    };
    if (distance() < 40) {
      return;
    }
    setPinned(true);
    // Tail is at least MIN_TAIL_PX of scroll so it is noticeable on short tracks.
    const travel = distance();
    const tail = tailRatio > 0 ? Math.max(tailRatio, MIN_TAIL_PX / travel) : 0;
    const trackEnd = 1 / (1 + tail);
    // Track moves over the first 1 unit of the timeline; the optional tail
    // holds the pin while the footer finishes.
    const tween = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        // 16px of air under the shrunk header (design.md §9)
        start: `top top+=${HEADER_PINNED + 16}`,
        end: () => `+=${distance() * (1 + tail)}`,
        pin: true,
        // Lenis already smooths the scroll; a second scrub delay made the rail lag.
        scrub: getLenis() ? true : 0.6,
        invalidateOnRefresh: true,
      },
      onUpdate: () => report(tween.progress(), trackEnd),
    });
    tween.to(track, { x: () => -distance(), ease: "none", duration: 1 });
    if (tail > 0) {
      tween.to({}, { duration: tail });
    }
    tweenRef.current = tween;
    report(tween.progress(), trackEnd);

    // Keyboard: bring focused items into view by scrolling the page.
    const onFocus = (e: FocusEvent) => {
      const st = tween.scrollTrigger;
      const item = (e.target as HTMLElement).closest<HTMLElement>("[data-rail-item]");
      if (!st || !item) {
        return;
      }
      const ratio = Math.min(1, Math.max(0, (item.offsetLeft - 24) / distance())) * trackEnd;
      window.scrollTo({ top: st.start + ratio * (st.end - st.start), behavior: "auto" });
    };
    track.addEventListener("focusin", onFocus);

    // Sideways input: the page's scroll position drives the track one to one, so a
    // sideways distance is added to the scroll position, kept inside the pinned range.
    const clampToPin = (top: number) => {
      const st = tween.scrollTrigger;
      return st ? Math.min(st.end, Math.max(st.start, top)) : top;
    };
    const moveTo = (top: number) => {
      const lenis = getLenis();
      if (lenis) {
        // programmatic: false records the target, so quick successive swipes add up.
        lenis.scrollTo(top, { lerp: SIDEWAYS_LERP, force: true, programmatic: false });
      } else {
        window.scrollTo({ top, behavior: "auto" });
      }
    };
    let press: { id: number; x: number; y: number; top: number; dragging: boolean } | null = null;
    let suppressClick = false;
    const onPointerDown = (e: PointerEvent) => {
      suppressClick = false;
      if (e.button === 0 && e.isPrimary) {
        press = { id: e.pointerId, x: e.clientX, y: e.clientY, top: clampToPin(window.scrollY), dragging: false };
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!press || e.pointerId !== press.id) {
        return;
      }
      const dx = e.clientX - press.x;
      if (!press.dragging) {
        if (e.buttons === 0) {
          press = null;
          return;
        }
        if (Math.abs(dx) < DRAG_START_PX || Math.abs(dx) < Math.abs(e.clientY - press.y)) {
          return;
        }
        press.dragging = true;
        viewport.setPointerCapture(e.pointerId);
      }
      moveTo(clampToPin(press.top - dx));
    };
    const onPointerEnd = () => {
      // A drag that ends on a card must not open it.
      suppressClick = press?.dragging ?? false;
      press = null;
    };
    const onClick = (e: MouseEvent) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) {
        return;
      }
      // Also stops the browser's swipe-to-go-back while over the cards.
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaX * (e.deltaMode === WheelEvent.DOM_DELTA_LINE ? WHEEL_LINE_PX : 1);
      moveTo(clampToPin(clampToPin(getLenis()?.targetScroll ?? window.scrollY) + delta));
    };
    // Stop the browser's own "drag this link or picture" ghost.
    const onDragStart = (e: DragEvent) => e.preventDefault();
    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerEnd);
    viewport.addEventListener("pointercancel", onPointerEnd);
    viewport.addEventListener("click", onClick, true);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("dragstart", onDragStart);

    return () => {
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerEnd);
      viewport.removeEventListener("pointercancel", onPointerEnd);
      viewport.removeEventListener("click", onClick, true);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("dragstart", onDragStart);
      track.removeEventListener("focusin", onFocus);
      tweenRef.current = null;
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
      setPinned(false);
      ScrollTrigger.refresh();
    };
  }, [scrollDriven, tailRatio, report]);

  // External seek: pinned mode scrolls the page within the pin range; native
  // mode scrolls the viewport (snap is paused while dragging).
  useEffect(() => {
    if (!controlRef) {
      return;
    }
    controlRef.current = (progress, smooth = false) => {
      const p = Math.min(1, Math.max(0, progress));
      const animate = smooth && !prefersReducedMotion();
      const st = tweenRef.current?.scrollTrigger;
      if (st) {
        const top = st.start + p * (st.end - st.start);
        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(top, { immediate: !animate, force: true });
        } else {
          window.scrollTo({ top, behavior: animate ? "smooth" : "auto" });
        }
        return;
      }
      const vp = viewportRef.current;
      if (!vp) {
        return;
      }
      vp.style.scrollSnapType = smooth ? "" : "none";
      vp.scrollTo({ left: p * (vp.scrollWidth - vp.clientWidth), behavior: animate ? "smooth" : "auto" });
    };
    return () => {
      controlRef.current = null;
    };
  }, [controlRef]);

  // Native mode: track edges for the prev/next buttons, and report progress
  const updateEdges = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp || tweenRef.current) {
      return;
    }
    setAtStart(vp.scrollLeft < 8);
    setAtEnd(vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 8);
    const max = vp.scrollWidth - vp.clientWidth;
    report(max < 1 ? 0 : Math.min(1, Math.max(0, vp.scrollLeft / max)), 1);
  }, [report]);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  // Back in native mode (e.g. resized below desktop): re-report from the viewport.
  useEffect(() => {
    if (!pinned) {
      updateEdges();
    }
  }, [pinned, updateEdges]);

  const page = (dir: 1 | -1) => {
    const vp = viewportRef.current;
    if (!vp) {
      return;
    }
    vp.scrollBy({ left: dir * vp.clientWidth * 0.8, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section ref={sectionRef} aria-label={label} className="relative">
      {header}
      <div
        ref={viewportRef}
        onScroll={pinned ? undefined : updateEdges}
        // Only the native swipe rail needs Lenis to stand aside; when pinned,
        // wheel over the cards must still drive the page (and the rail).
        data-lenis-prevent={pinned ? undefined : ""}
        className={cn(
          "-mx-4 px-4 sm:-mx-6 sm:px-6",
          bleed && "lg:mx-[calc(50%-50vw)] lg:px-[calc(50vw-50%)] lg:scroll-px-[calc(50vw-50%)]",
          pinned ? "cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing" : "snap-x snap-mandatory overflow-x-auto scroll-px-4 sm:scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        <div ref={trackRef} className={cn("flex w-max gap-4 lg:gap-6", className)}>
          {children}
        </div>
      </div>
      {footer}
      {count > 1 && (pinned || !(atStart && atEnd)) && (
        <div className="mt-6 flex items-center justify-end gap-2">
          <p className="tabular mr-auto text-small text-ink-3 lg:mr-4">
            <span className="sr-only">Item </span>
            <span className="text-ink">{String(current + 1).padStart(2, "0")}</span>
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {String(count).padStart(2, "0")}
          </p>
          {!pinned && (
          <>
          <button
            type="button"
            onClick={() => page(-1)}
            disabled={atStart}
            aria-label={`Previous in ${label}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-line-strong lg:flex text-ink transition-colors hover:border-ink disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => page(1)}
            disabled={atEnd}
            aria-label={`Next in ${label}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-line-strong lg:flex text-ink transition-colors hover:border-ink disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          </>
          )}
        </div>
      )}
    </section>
  );
}

/** Wrap each rail child so snap and keyboard handling work. Set width with className. */
export function RailItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-rail-item="" className={cn("shrink-0 snap-start", className)}>
      {children}
    </div>
  );
}
