"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images: readonly CarouselImage[];
  /** Accessible name of the carousel, e.g. "Lith-On-50 views". */
  label: string;
  /**
   * What sits behind the arrows and dots. "stage": grey arrows and a blue dot, for product cut-outs
   * on a light stage. "photo": white arrows and dots over a soft edge scrim, for photographs.
   */
  tone?: "stage" | "photo";
  /** Slide to the next image every `interval` ms. Stops while hovered or focused, and under reduced motion. */
  autoplay?: boolean;
  /**
   * "cutout": white-background product shot, shown whole and blended into the stage.
   * "cover": photo fills the frame. "contain": photo shown whole, never cropped.
   */
  fit?: "cutout" | "cover" | "contain";
  interval?: number;
  priority?: boolean;
  sizes?: string;
  /**
   * Applied to the root. The root fills its parent: give the parent a size (e.g. an aspect ratio).
   * If something covers the frame's left edge, set `--edge-left` to move the left arrow clear of it.
   */
  className?: string;
  /** Extra classes on each image, e.g. padding for cut-outs. */
  imageClassName?: string;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const reducedSnapshot = () => window.matchMedia(REDUCED_QUERY).matches;
/** On the server, assume reduced motion: no autoplay until the client knows. */
const reducedServerSnapshot = () => true;

/** Mouse drag: how far (px) counts as a swipe to the next slide; less springs back. */
const DRAG_THRESHOLD = 40;
/** How long (ms) the track must rest on the copy of the first slide before it jumps to the real one. */
const REST_MS = 120;

/** Bare chevron near the frame's edge: a 44px target with nothing drawn behind it. */
const edgeControl =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 motion-reduce:transition-none";
const edgeTone = {
  stage: "text-ink-3/75 hover:text-lithon-blue focus-visible:outline-lithon-blue",
  photo: "text-white/90 hover:text-white focus-visible:outline-white",
};
const dotTone = {
  stage: { on: "bg-lithon-blue", off: "bg-ink-3/40" },
  photo: { on: "bg-white", off: "bg-white/50" },
};

/**
 * Several images in one frame (design-system: #ProductCarousel): thin arrows near the edges, small
 * dots at the bottom, swipe on touch and trackpad, drag with a mouse.
 * It loops (owner, 30 Dec 2026): a copy of the first slide sits after the last one, so moving on from the
 * last slide keeps going the same way; once at rest on the copy, the track jumps unseen to the real first slide.
 */
export function ImageCarousel({
  images,
  label,
  tone = "stage",
  autoplay = false,
  fit = "cover",
  interval = 5000,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  className,
  imageClassName,
}: ImageCarouselProps) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, reducedSnapshot, reducedServerSnapshot);
  const trackRef = useRef<HTMLDivElement>(null);
  const count = images.length;
  const draggingRef = useRef(false);

  // The slide nearest the track's centre is the active one.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    let rest = 0;
    const onRest = () => {
      if (!draggingRef.current && count > 1 && track.scrollLeft >= count * track.clientWidth - 2) {
        track.scrollTo({ left: 0, behavior: "instant" });
      }
    };
    const onScroll = () => {
      const i = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      setActive(Math.max(i, 0) % count);
      window.clearTimeout(rest);
      rest = window.setTimeout(onRest, REST_MS);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(rest);
      track.removeEventListener("scroll", onScroll);
    };
  }, [count]);

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) {
        return;
      }
      const width = track.clientWidth;
      if (i < 0) {
        // Back from the first slide: start on its copy after the last one, so the track still moves one slide back.
        track.scrollTo({ left: count * width, behavior: "instant" });
      } else if (i < count && track.scrollLeft > (count - 0.5) * width) {
        // Arriving on the copy: continue from the real first slide.
        track.scrollTo({ left: 0, behavior: "instant" });
      }
      // i === count is the copy of the first slide.
      track.scrollTo({ left: (i < 0 ? count - 1 : i) * width, behavior: reduced ? "instant" : "smooth" });
      setActive((i + count) % count);
    },
    [count, reduced]
  );

  // Autoplay: slide on after `interval`; the timer restarts whenever the slide changes.
  useEffect(() => {
    if (!autoplay || count < 2 || hovered || reduced) {
      return;
    }
    const id = window.setTimeout(() => goTo(active + 1), interval);
    return () => window.clearTimeout(id);
  }, [autoplay, count, hovered, reduced, interval, active, goTo]);

  // Mouse drag: the mouse moves the track itself, one slide per drag.
  // Snapping is off while dragging and settling, or it would fight the pointer.
  const canDrag = count > 1;
  useEffect(() => {
    const track = trackRef.current;
    if (!canDrag || !track) {
      return;
    }
    let start: { x: number; left: number; index: number } | null = null;
    let settleTimer = 0;
    const restoreSnap = () => {
      window.clearTimeout(settleTimer);
      if (!start) {
        track.style.scrollSnapType = "";
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) {
        return;
      }
      window.clearTimeout(settleTimer);
      draggingRef.current = true;
      if (track.scrollLeft >= count * track.clientWidth - 2) {
        track.scrollTo({ left: 0, behavior: "instant" });
      }
      start = { x: e.clientX, left: track.scrollLeft, index: Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)) };
      track.style.scrollSnapType = "none";
      track.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (start) {
        track.scrollLeft = start.left - (e.clientX - start.x);
      }
    };
    const onEnd = (e: PointerEvent) => {
      if (!start) {
        return;
      }
      const moved = e.type === "pointerup" ? start.x - e.clientX : 0;
      const step = Math.abs(moved) > DRAG_THRESHOLD ? Math.sign(moved) : 0;
      const target = Math.min(Math.max(start.index + step, 0), count);
      start = null;
      draggingRef.current = false;
      track.scrollTo({ left: target * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
      // "scrollend" restores snapping; the timer covers a drag that ends exactly on a slide.
      settleTimer = window.setTimeout(restoreSnap, 1000);
    };
    // Stop the browser's own "drag this picture" ghost.
    const onDragStart = (e: DragEvent) => e.preventDefault();
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onEnd);
    track.addEventListener("pointercancel", onEnd);
    track.addEventListener("scrollend", restoreSnap);
    track.addEventListener("dragstart", onDragStart);
    return () => {
      start = null;
      draggingRef.current = false;
      restoreSnap();
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onEnd);
      track.removeEventListener("pointercancel", onEnd);
      track.removeEventListener("scrollend", restoreSnap);
      track.removeEventListener("dragstart", onDragStart);
    };
  }, [canDrag, count, reduced]);

  const imageClass = cn(
    { cutout: "object-contain mix-blend-multiply", cover: "object-cover", contain: "object-contain" }[fit],
    imageClassName
  );
  const img = (im: CarouselImage, i: number) => (
    <Image
      src={im.src}
      alt={im.alt}
      fill
      priority={priority && i === 0}
      sizes={sizes}
      className={imageClass}
    />
  );

  // A "contain" photo can leave blank strips in the frame, where an edge scrim would show as grey
  // bars; there the white arrows and dots carry their own shadow instead.
  const shadow = tone === "photo" && fit === "contain" && "drop-shadow-[0_0_3px_rgb(0_0_0/0.75)]";

  const dots =
    count > 1 ? (
      <div className="flex items-center px-0.5">
        {images.map((im, i) => (
          <button
            key={im.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show image ${i + 1} of ${count}`}
            aria-current={i === active ? "true" : undefined}
            className={cn(
              "grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1",
              tone === "photo" ? "focus-visible:outline-white" : "focus-visible:outline-lithon-blue"
            )}
          >
            <span
              className={cn(
                "block size-1.5 rounded-full transition-colors motion-reduce:transition-none",
                i === active ? dotTone[tone].on : dotTone[tone].off
              )}
            />
          </button>
        ))}
      </div>
    ) : null;

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={cn("relative h-full w-full", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div
        ref={trackRef}
        className={cn(
          "flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          canDrag && "cursor-grab select-none active:cursor-grabbing"
        )}
      >
        {images.map((im, i) => (
          <figure
            key={im.src}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className="relative h-full w-full shrink-0 snap-center"
          >
            {img(im, i)}
          </figure>
        ))}
        {count > 1 && (
          <div aria-hidden="true" className="relative h-full w-full shrink-0 snap-center">
            <Image
              src={images[0].src}
              alt=""
              fill
              // Ready before it can be reached; until then it costs nothing.
              loading={hovered || active > 0 ? "eager" : "lazy"}
              sizes={sizes}
              className={imageClass}
            />
          </div>
        )}
      </div>

      {count > 1 && (
        <>
          {tone === "photo" && fit !== "contain" && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-y-0 left-0 w-[calc(var(--edge-left,0px)+6rem)] bg-gradient-to-r from-ink/45 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>
          )}
          <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous image" className={cn(edgeControl, edgeTone[tone], "left-[var(--edge-left,0.25rem)] sm:left-[var(--edge-left,0.75rem)]")}>
            <ChevronLeft aria-hidden="true" className={cn("size-9", shadow)} strokeWidth={1.25} />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="Next image" className={cn(edgeControl, edgeTone[tone], "right-1 sm:right-3")}>
            <ChevronRight aria-hidden="true" className={cn("size-9", shadow)} strokeWidth={1.25} />
          </button>
          <div className={cn("absolute bottom-3 left-1/2 z-10 -translate-x-1/2", shadow)}>{dots}</div>
        </>
      )}
    </section>
  );
}
