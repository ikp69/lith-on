"use client";

import Image from "next/image";
import { type ReactNode, useId, useState } from "react";
import { ActiveOnView } from "@/components/motion/ActiveOnView";
import { cn } from "@/lib/utils";

export interface Hotspot {
  id: string;
  /** Marker position as a percentage of the image width and height (0–100). */
  x: number;
  y: number;
  title: string;
  /** One or two sentences; every figure must trace to LITHON_DATA_VAULT.md. */
  text: ReactNode;
}

interface HotspotFigureProps {
  /** A genuine Lith-On photograph or cut-out (design.md §12), never a render presented as real. */
  image: { src: string; alt: string; width: number; height: number };
  points: Hotspot[];
  caption?: ReactNode;
  /** Show the photo on a light surface with `object-contain` (product cut-outs). */
  cutout?: boolean;
  /** Image column on the left (default) or right from 1024px. */
  imageSide?: "left" | "right";
  className?: string;
}

/**
 * An annotated product photograph (docs/REDESIGN_PLAN.md §0.3).
 * - Numbered markers sit on the real hardware; the numbered notes beside it
 *   carry the content, so the figure reads fully without the markers.
 * - Markers are buttons: hovering, focusing or pressing one highlights its
 *   note (and pressing a note's number does the reverse via the same state).
 * - M7: markers scale in once, staggered, when the figure enters view.
 *   Server, no-JS and reduced-motion output shows them in place.
 */
export function HotspotFigure({ image, points, caption, cutout = false, imageSide = "left", className }: HotspotFigureProps) {
  const [active, setActive] = useState<string | null>(null);
  const uid = useId();
  const noteId = (id: string) => `${uid}-${id}`;
  // Never past native size (design.md §12), and never taller than 640px, so a portrait cabinet stays beside its notes.
  const frameWidth = Math.round(Math.min(image.width * (cutout ? 0.75 : 1), (640 * image.width) / image.height));

  return (
    <div className={cn("grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-6", className)}>
      <ActiveOnView className={cn("relative lg:col-span-7", imageSide === "right" && "lg:order-2 lg:col-start-6")}>
        <figure>
        {/* Cut-outs sit on a padded surface; the inner box is the marker coordinate space and never exceeds 75% of the native width (design.md §12: never stretch past native size). */}
        <div className={cn("overflow-hidden rounded-media", cutout && "bg-surface px-6 py-10 sm:px-10 lg:py-14")}>
        <div className="relative mx-auto" style={{ maxWidth: `min(100%, ${frameWidth}px)` }}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={`(max-width: 640px) 90vw, ${frameWidth}px`}
            className={cn("h-auto w-full", cutout && "mix-blend-multiply")}
          />
          {points.map((p, i) => {
            const on = active === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-describedby={noteId(p.id)}
                aria-pressed={on}
                aria-label={`${i + 1}: ${p.title}`}
                onClick={() => setActive(on ? null : p.id)}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                className={cn(
                  "tabular absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-small font-[600]",
                  "scale-0 group-data-[active=true]:scale-100 motion-safe:transition-[scale,background-color,color,border-color] motion-safe:duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:scale-100",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue",
                  on ? "border-lithon-blue bg-lithon-blue text-on-dark" : "border-line-strong bg-canvas text-ink shadow-hairline hover:border-lithon-blue"
                )}
                style={{ left: `${p.x}%`, top: `${p.y}%`, transitionDelay: `${i * 90}ms` }}
              >
                <span aria-hidden="true">{i + 1}</span>
              </button>
            );
          })}
        </div>
        </div>
        {caption && <figcaption className="mt-3 text-small text-ink-3">{caption}</figcaption>}
        </figure>
      </ActiveOnView>

      <ol className={cn("border-t border-line lg:col-span-5", imageSide === "right" ? "lg:order-1 lg:col-span-4" : "lg:col-start-8")}>
        {points.map((p, i) => {
          const on = active === p.id;
          return (
            <li key={p.id} id={noteId(p.id)} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5">
              <span
                aria-hidden="true"
                className={cn("tabular text-small font-[600] motion-safe:transition-colors", on ? "text-lithon-blue" : "text-ink-3")}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className={cn("text-heading-3 motion-safe:transition-colors", on ? "text-lithon-blue" : "text-ink")}>{p.title}</p>
                <div className="mt-1 text-small text-ink-2">{p.text}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
