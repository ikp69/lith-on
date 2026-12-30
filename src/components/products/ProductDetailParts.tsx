import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { PhotoReveal } from "@/components/motion/PhotoReveal";
import { Lightbox, LightboxTrigger } from "@/components/system/Lightbox";
import type { SpecGroup } from "@/components/system/SpecSheet";
import { cn } from "@/lib/utils";

/** Pieces shared by the home and business product pages, so "Highlights" and "Specifications" look the same on both. */

/* ---------- Highlights ---------- */

/** The blue Highlights tile: one icon per feature. */
export function HighlightsTile({ items, icon, wide = false, className }: { items: string[]; icon: (text: string) => LucideIcon; wide?: boolean; className?: string }) {
  return (
    <div className={cn("tile-blue relative overflow-hidden rounded-media p-6 lg:p-10", className)}>
      <div className="tile-rings pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <h2 id="pdp-highlights" className="text-heading-2 text-ink">
          Highlights
        </h2>
        <ul className={cn("mt-8 grid gap-x-10 gap-y-6", wide && "lg:grid-cols-2")}>
          {items.map((f) => {
            const Icon = icon(f);
            return (
              <li key={f} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface">
                  <Icon className="h-5 w-5 text-ink" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="pt-1.5 text-body text-ink">{f}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ---------- In place ---------- */

export interface ProductScene {
  src: string;
  alt: string;
  caption: string;
  /** The two lines shown on the photo on hover. */
  title: string;
  detail: string;
}

/** The home scenes' own shape (1660 × 986), so the frame shows the whole picture. */
export const HOME_SCENE_FRAME = "aspect-[830/493]";

/** `index` is the scene's place in the surrounding Lightbox. `frame` is the pictures' own shape, so nothing is cropped. */
export function SceneFigure({ scene, sizes, index, order = 0, frame = HOME_SCENE_FRAME }: { scene: ProductScene; sizes: string; index: number; order?: number; frame?: string }) {
  return (
    <PhotoReveal order={order}>
      <div className={cn("group/photo relative overflow-hidden rounded-media bg-surface", frame)}>
        <div data-photo-zoom="" className="absolute inset-0">
          <Image src={scene.src} alt={scene.alt} fill sizes={sizes} className="photo-hover-zoom object-cover" />
        </div>
        {/* Mouse and keyboard only; the caption below says the same on every device. */}
        <div aria-hidden="true" className="photo-hover-text pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/35 via-45% to-transparent p-4 pr-6 text-white">
          <p className="text-body font-[500]">{scene.title}</p>
          <p className="text-small">{scene.detail}</p>
        </div>
        <LightboxTrigger index={index} name={scene.caption} corner="top" />
      </div>
      <figcaption className="mt-3 text-small text-ink-2">{scene.caption}</figcaption>
    </PhotoReveal>
  );
}

/**
 * Rendered scenes of the product in use (owner approval, 19 and 28 Dec 2026), small and all
 * visible at once (owner request, 28 Dec 2026): two or three side by side, one beside the
 * heading, stacked on phones. Never captioned as a named site.
 */
export function ProductScenes({ scenes, frame }: { scenes?: readonly ProductScene[]; frame?: string }) {
  if (!scenes?.length) {
    return null;
  }
  const single = scenes.length === 1;
  return (
    <section aria-labelledby="pdp-in-place" className="section-tight">
      <div className={cn("container-site", single && "grid lg:grid-cols-12 lg:items-center lg:gap-10")}>
        <h2 id="pdp-in-place" className={cn("mb-8 text-heading-2 text-ink", single && "lg:col-span-4 lg:mb-0")}>
          In place
        </h2>
        <div className={cn(single && "lg:col-span-7 lg:col-start-6")}>
          <Lightbox items={scenes} label="In place">
            <div className={cn("grid gap-x-6 gap-y-8", scenes.length === 2 && "sm:grid-cols-2", scenes.length > 2 && "sm:grid-cols-3")}>
              {scenes.map((scene, i) => (
                <SceneFigure key={scene.src} scene={scene} index={i} order={i} frame={frame} sizes={single ? "(min-width: 1024px) 680px, 100vw" : `(min-width: 640px) ${Math.round(100 / scenes.length)}vw, 100vw`} />
              ))}
            </div>
          </Lightbox>
        </div>
      </div>
    </section>
  );
}

/* ---------- Specifications ---------- */

/** Where the product's body sits in a straight-on front photo, as shares of the photo, so the dimension lines meet its edges. */
export interface FrontPhoto {
  px: [width: number, height: number];
  x: [left: number, right: number];
  y: [top: number, bottom: number];
}

const pct = (n: number) => `${(n * 100).toFixed(2)}%`;
const mm = (n: number) => `${n.toLocaleString("en-IN")} mm`;

interface DimensionFigureProps {
  src: string;
  alt: string;
  photo: FrontPhoto;
  size: { w: number; h: number; d: number };
  weight?: string;
}

/** The front photo with its real width and height drawn on it, like an engineering drawing. */
export function DimensionFigure({ src, alt, photo, size, weight }: DimensionFigureProps) {
  const [w, h] = photo.px;
  const [left, right] = photo.x;
  const [top, bottom] = photo.y;
  return (
    <figure className="rounded-media border border-line bg-canvas p-6">
      <div className="flex justify-center pt-10 pr-24 pl-2">
        {/* Sized by height for tall products and by width for wide ones, so neither overflows. */}
        <div className="relative w-full" style={{ aspectRatio: `${w} / ${h}`, maxWidth: `${Math.round((400 * w) / h)}px` }}>
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-contain" />
          <div className="absolute -top-6 h-3 border-x border-lithon-blue" style={{ left: pct(left), right: pct(1 - right) }}>
            <span className="absolute inset-x-0 top-1/2 h-px bg-lithon-blue" aria-hidden="true" />
            <span className="tabular absolute bottom-full left-1/2 -translate-x-1/2 text-small font-[500] whitespace-nowrap text-lithon-blue">
              <span className="sr-only">Width </span>
              {mm(size.w)}
            </span>
          </div>
          <div className="absolute left-full ml-3 w-3 border-y border-lithon-blue" style={{ top: pct(top), bottom: pct(1 - bottom) }}>
            <span className="absolute inset-y-0 left-1/2 w-px bg-lithon-blue" aria-hidden="true" />
            <span className="tabular absolute top-1/2 left-full ml-2 -translate-y-1/2 text-small font-[500] whitespace-nowrap text-lithon-blue">
              <span className="sr-only">Height </span>
              {mm(size.h)}
            </span>
          </div>
        </div>
      </div>
      <figcaption className="tabular mt-6 flex flex-wrap justify-between gap-x-6 border-t border-line pt-4 text-small text-ink-2">
        <span>Depth {mm(size.d)}</span>
        {weight && <span>Weight {weight}</span>}
      </figcaption>
    </figure>
  );
}

/** Grouped label and value rows, with the group name in a side column from 640px. */
export function SpecLedger({ groups }: { groups: SpecGroup[] }) {
  return groups.map((g) => (
    <section key={g.title} aria-label={g.title} className="grid gap-x-6 border-t border-line-strong py-3 sm:grid-cols-[11rem_1fr]">
      <h3 className="py-2 text-body font-[500] text-lithon-blue">{g.title}</h3>
      <dl>
        {g.rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[2fr_3fr] gap-x-4 border-b border-line py-2 text-body last:border-b-0">
            <dt className="text-ink-2">{label}</dt>
            <dd className="tabular font-[500] text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  ));
}
