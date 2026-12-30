import Image from "next/image";
import type { CSSProperties } from "react";
import { PhotoReveal } from "@/components/motion/PhotoReveal";
import { HOME_SCENE_FRAME, type ProductScene, SceneFigure } from "@/components/products/ProductDetailParts";
import { Lightbox, LightboxTrigger } from "@/components/system/Lightbox";
import type { HomeDiagram } from "@/data/home-products";
import { cn } from "@/lib/utils";

/** Scenes that sit beside the diagram; the rest go in a row below. */
const BESIDE = 2;

function DiagramFigure({ diagram, sizes }: { diagram: HomeDiagram; sizes: string }) {
  return (
    <PhotoReveal>
      {/* Same frame as the scenes, so a row lines up; the 16:9 picture is centred in it and loses a sliver at each side. */}
      <div className={cn("group/photo @container relative overflow-hidden rounded-media bg-canvas", HOME_SCENE_FRAME)}>
        <div data-photo-zoom="" className="absolute inset-0">
          <div style={{ "--hover-zoom": 1.03 } as CSSProperties} className="photo-hover-zoom absolute inset-y-0 left-1/2 aspect-video -translate-x-1/2">
            <Image src={diagram.src} alt={diagram.alt} fill sizes={sizes} className="object-cover" />
            {/* The alt text and caption carry the same information, so the labels are hidden from screen readers, and where the picture is too narrow for them. */}
            <div aria-hidden="true" className="hidden @min-[22rem]:block">
              {diagram.labels.map((label) => (
                <span key={label.text} className="absolute text-[0.75rem] leading-4 font-[500] whitespace-nowrap text-ink @xl:text-small" style={{ left: `${label.x}%`, top: `${label.y}%` }}>
                  {label.text}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-media border border-line" aria-hidden="true" />
        <LightboxTrigger index={0} name={diagram.alt} />
      </div>
      <figcaption className="mt-3 max-w-[65ch] text-small text-ink-2">{diagram.caption}</figcaption>
    </PhotoReveal>
  );
}

/**
 * How a home product connects to solar, the grid and the home, with scenes of it in
 * place (owner request, 30 Dec 2026; design.md §12 "Home connection diagrams").
 */
export function ProductConnections({ diagram, scenes = [] }: { diagram: HomeDiagram; scenes?: readonly ProductScene[] }) {
  const beside = scenes.slice(0, BESIDE);
  const below = scenes.slice(BESIDE);
  const alone = scenes.length === 0;
  return (
    <section aria-labelledby="pdp-connections" className="section-tight">
      <div className={cn("container-site", alone && "grid lg:grid-cols-12 lg:items-center lg:gap-6")}>
        <h2 id="pdp-connections" className={cn("mb-8 text-heading-2 text-ink", alone && "lg:col-span-4 lg:mb-0")}>
          How it connects
        </h2>
        <div className={cn(alone && "lg:col-span-8")}>
          <Lightbox items={[diagram, ...scenes]} label="How it connects">
            {/* One row of three from 1024px; on tablets the diagram takes the full width with the two scenes under it. */}
            <div className={cn("grid gap-x-6 gap-y-8", !alone && "sm:grid-cols-2 lg:grid-cols-3")}>
              <div className={cn(!alone && "sm:col-span-2 lg:col-span-1")}>
                <DiagramFigure diagram={diagram} sizes={alone ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 36vw, 100vw"} />
              </div>
              {beside.map((scene, i) => (
                <SceneFigure key={scene.src} scene={scene} index={i + 1} order={i + 1} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
            {below.length > 0 && (
              <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {below.map((scene, i) => (
                  <SceneFigure key={scene.src} scene={scene} index={i + 1 + BESIDE} order={i} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                ))}
              </div>
            )}
          </Lightbox>
        </div>
      </div>
    </section>
  );
}
