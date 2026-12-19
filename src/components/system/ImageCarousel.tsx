"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  /** Accessible name of the carousel, e.g. "Lith-On-50 views". */
  label: string;
  /**
   * "scroll": swipe or scroll between images, with arrows and dots.
   * "fade": images cross-fade on their own every `interval` ms, with a pause button
   * (WCAG 2.2.2) and dots. Reduced motion: no auto-advance.
   */
  mode?: "scroll" | "fade";
  /** "cutout": white-background product shot, shown whole and blended into the stage. "cover": photo fills the frame. */
  fit?: "cutout" | "cover";
  interval?: number;
  priority?: boolean;
  sizes?: string;
  /** Applied to the root. The root fills its parent: give the parent a size (e.g. an aspect ratio). */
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

const control =
  "grid size-9 place-items-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line transition-colors hover:bg-white hover:text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue disabled:opacity-40 motion-reduce:transition-none";

/** Image gallery for product views and scenes (design-system: /design-system/images). */
export function ImageCarousel({
  images,
  label,
  mode = "scroll",
  fit = "cover",
  interval = 5000,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  className,
  imageClassName,
}: ImageCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, reducedSnapshot, reducedServerSnapshot);
  const trackRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  // Scroll mode: the slide nearest the track's centre is the active one.
  useEffect(() => {
    const track = trackRef.current;
    if (mode !== "scroll" || !track) {
      return;
    }
    const onScroll = () => {
      const i = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      setActive(Math.min(Math.max(i, 0), count - 1));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [mode, count]);

  // Fade mode: advance on a timer unless paused, hovered, focused within, or reduced motion.
  useEffect(() => {
    if (mode !== "fade" || paused || hovered || reduced || count < 2) {
      return;
    }
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(id);
  }, [mode, paused, hovered, reduced, count, interval, active]);

  const goTo = useCallback(
    (i: number) => {
      const next = (i + count) % count;
      if (mode === "scroll") {
        const track = trackRef.current;
        track?.scrollTo({ left: next * track.clientWidth, behavior: reduced ? "auto" : "smooth" });
      }
      setActive(next);
    },
    [count, mode, reduced]
  );

  const img = (im: CarouselImage, i: number) => (
    <Image
      src={im.src}
      alt={im.alt}
      fill
      priority={priority && i === 0}
      sizes={sizes}
      className={cn(fit === "cutout" ? "object-contain mix-blend-multiply" : "object-cover", imageClassName)}
    />
  );

  const dots =
    count > 1 ? (
      <div className="flex items-center gap-1.5">
        {images.map((im, i) => (
          <button
            key={im.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show image ${i + 1} of ${count}`}
            aria-current={i === active ? "true" : undefined}
            className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-lithon-blue"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition-all motion-reduce:transition-none",
                i === active ? "w-5 bg-lithon-blue" : "w-1.5 bg-ink-3/40"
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
      {mode === "scroll" ? (
        <div
          ref={trackRef}
          className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
        </div>
      ) : (
        <div className="relative h-full w-full">
          {images.map((im, i) => (
            <figure
              key={im.src}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none",
                i === active ? "opacity-100" : "opacity-0"
              )}
            >
              {img(im, i)}
            </figure>
          ))}
        </div>
      )}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-2 px-3">
          {mode === "scroll" ? (
            <>
              <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous image" className={control}>
                <ChevronLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </button>
              <div className="rounded-full bg-white/85 px-1.5 ring-1 ring-line">{dots}</div>
              <button type="button" onClick={() => goTo(active + 1)} aria-label="Next image" className={control}>
                <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </button>
            </>
          ) : (
            <>
              <div className="rounded-full bg-white/85 px-1.5 ring-1 ring-line">{dots}</div>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  className={control}
                >
                  {paused ? (
                    <Play aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  ) : (
                    <Pause aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  )}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
