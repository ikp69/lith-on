"use client";

import { animate, inView } from "motion";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { DURATION, EASE_OUT, motionEnabled } from "@/components/motion/motion-env";
import { cn } from "@/lib/utils";

interface CycleStep {
  id: string;
  /** Short time-of-day chip on the image. */
  when: string;
  title: string;
  body: string;
  /** Supporting facts, each from a source already on the site (see the comment on STEPS). */
  points: string[];
  image: { src: string; alt: string; width: number; height: number };
}

/**
 * Copy: the three steps from the Lith-On business deck, slide 5 (content/deck-content.md
 * "How solar shifting works"); points from the /solutions solar-shifting chapter
 * (Invertis figures, >95% round-trip, EMS self-consumption mode), deck-content.md
 * EMS functions (renewable firming, zero feed-in, universities deck p.6) and the
 * owner-confirmed <20 ms cutover. Images: the three crops of one generated day-to-night scene
 * (public/images/vivek/home-story). Each crop is an exact third of
 * home-story-wide.webp, so side by side at equal width they rejoin as one picture.
 */
const STEPS: CycleStep[] = [
  {
    id: "generate",
    when: "Day",
    title: "Daytime solar generation",
    body: "Solar panels turn sunlight into electricity and power the facility directly. Midday surplus is kept instead of exported cheaply.",
    points: ["Renewable firming smooths solar output into steady supply.", "At Invertis University, 900 kWp of rooftop solar works with a 1.04 MW Lith-On battery."],
    image: {
      src: "/images/vivek/home-story/home-story-1-solar-day.webp",
      alt: "Ground-mounted solar panels in morning sun, with a line of energy running toward the battery",
      width: 641,
      height: 1080,
    },
  },
  {
    id: "store",
    when: "Surplus",
    title: "Smart energy storage",
    body: "Solar the facility cannot use during the day charges the battery system.",
    points: [
      "The energy management system’s solar self-consumption mode schedules charge and discharge automatically.",
      "Round-trip efficiency above 95%, so little of the stored solar is lost.",
      "Zero feed-in control keeps solar from exporting where export is not allowed.",
    ],
    image: {
      src: "/images/vivek/home-story/home-story-2-battery-dusk.webp",
      alt: "A Lith-On battery cabinet taking in energy from the solar array",
      width: 642,
      height: 1080,
    },
  },
  {
    id: "discharge",
    when: "Peak & outage",
    title: "Strategic battery discharge",
    body: "The battery supplies the stored power in the evening, when tariffs are highest, and during grid outages.",
    points: ["Grid-to-battery cutover in under 20 ms when the grid fails.", "At Invertis, annual energy cost fell from ₹4.14 Cr with diesel generators to ₹1.88 Cr with storage and solar."],
    image: {
      src: "/images/vivek/home-story/home-story-3-home-night.webp",
      alt: "The building lit at night on power from the battery",
      width: 639,
      height: 1080,
    },
  },
];

/** One soft ease for every width, gap, corner and text change (easeOutQuart-like, no overshoot). */
const EASE = "ease-[cubic-bezier(0.25,1,0.5,1)]";

/**
 * The solar-plus-storage cycle as an expanding three-tile row (proposed 21 Dec
 * 2026, review on /design-system#SolarCycle; design.md §13 "Expanding tiles").
 *
 * Desktop, at rest: the three tiles sit at equal width with no gap and square
 * inner corners, so they read as one day-to-night picture. The row is at least
 * 16:9, so every crop is trimmed top and bottom only, by the same amount, and
 * the seams line up. Hover, focus or press a tile: the row splits (12px gaps,
 * all corners round), that tile widens and shows its line, the others narrow.
 * Pointer or focus leaving the row puts it back together. 900 ms, soft ease-out.
 * Phones and tablets: a swipe row (scroll-snap, the next tile peeks in), every tile open,
 * picture on top and dark text below on the pale blue `wash` ground (design.md §11),
 * so the copy never covers the image. Bullet points are desktop only.
 *
 * Entrance (once): the row rises in as one piece, then the three captions rise
 * in left to right. Nothing loops. Reduced motion: no entrance, instant changes.
 */
export function SolarCycleBento({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();
  const split = open !== null;

  useEffect(() => {
    const el = root.current;
    if (!el) {
      return;
    }
    const captions = Array.from(el.querySelectorAll<HTMLElement>("[data-cycle-text]"));

    if (!motionEnabled()) {
      el.setAttribute("data-revealed", "");
      return;
    }
    el.style.animation = "none"; // cancel the CSS failsafe; we drive it now
    for (const c of captions) {
      c.style.opacity = "0";
    }

    return inView(
      el,
      () => {
        animate(el, { opacity: [0, 1], y: [32, 0] }, { duration: DURATION.deliberate, ease: EASE_OUT }).then(() => {
          el.setAttribute("data-revealed", "");
          el.style.transform = "";
        });
        for (const [i, caption] of captions.entries()) {
          animate(caption, { opacity: [0, 1], y: [16, 0] }, { duration: DURATION.relaxed, delay: 0.5 + i * 0.18, ease: EASE_OUT });
        }
      },
      { amount: 0.25 }
    );
  }, []);

  return (
    <div ref={root} data-reveal="" className={cn("relative", className)}>
      {/* The whole scene, behind the tiles on desktop. At rest it fills any
          seam between them (fractional widths, the last pixel of the gap
          closing), so the row always rejoins as one picture. Hidden while split. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 hidden overflow-hidden rounded-media lg:block",
          "transition-opacity motion-reduce:transition-none",
          split ? "opacity-0 duration-150" : "opacity-100 duration-300"
        )}
      >
        <Image src="/images/vivek/home-story/home-story-wide.webp" alt="" width={1920} height={1080} sizes="100vw" quality={80} className="h-full w-full object-cover object-[50%_58%]" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
      </div>
    <ol
      onMouseLeave={() => setOpen(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(null);
        }
      }}
      className={cn(
        "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden",
        "lg:mx-0 lg:snap-none lg:overflow-visible lg:px-0 lg:pb-0",
        "lg:aspect-[16/9] lg:max-h-[clamp(480px,72svh,640px)] lg:w-full lg:flex-row",
        `lg:transition-[column-gap] lg:duration-[900ms] ${EASE} motion-reduce:transition-none`,
        split ? "lg:gap-3" : "lg:gap-0"
      )}
    >
      {STEPS.map((step, i) => {
        const isOpen = open === i;
        const first = i === 0;
        const last = i === STEPS.length - 1;
        const bodyId = `${uid}-${step.id}`;
        return (
          <li
            key={step.id}
            className={cn(
              "group relative isolate flex w-[86%] min-w-0 shrink-0 snap-start flex-col overflow-hidden rounded-media tile-wash sm:w-[58%] lg:block lg:h-auto lg:w-auto lg:shrink lg:basis-0",
              `lg:transition-[flex-grow,border-radius] lg:duration-[900ms] ${EASE} motion-reduce:transition-none`,
              isOpen ? "lg:grow-[2.4]" : "lg:grow",
              // At rest the row is one picture: only its outer corners are round.
              !split && !first && "lg:rounded-l-none",
              !split && !last && "lg:rounded-r-none"
            )}
          >
            {/* Phones and tablets: the picture sits above the text, so no copy covers it.
                Desktop: the picture fills the tile and the text rests on a scrim. */}
            <div className="relative aspect-[4/3] shrink-0 lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
              <Image
                src={step.image.src}
                alt={step.image.alt}
                width={step.image.width}
                height={step.image.height}
                sizes="(min-width: 1024px) 55vw, 100vw"
                quality={80}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover object-[50%_58%]",
                  `transition-transform duration-[1400ms] ${EASE} motion-reduce:transition-none`,
                  isOpen && "lg:scale-[1.03]"
                )}
              />
            </div>
            {/* Scrim behind the text only: black to transparent, max 60% (design.md §6) */}
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 bottom-0 -z-10 hidden h-4/5 bg-gradient-to-t lg:block from-black/60 via-black/40 to-transparent",
                "lg:transition-[height] lg:duration-[900ms] motion-reduce:transition-none",
                isOpen ? "lg:h-4/5" : "lg:h-3/5"
              )}
            />

            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-label text-ink">{step.when}</span>

            {/* The whole tile is the control on desktop; on phones every tile is already open */}
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={bodyId}
              onClick={() => setOpen(i)}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              className="absolute inset-0 hidden cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:block"
            >
              <span className="sr-only">
                Show step {i + 1}, {step.title}
              </span>
            </button>

            <div data-cycle-text="" className="pointer-events-none relative flex items-start gap-3 p-5 text-ink sm:p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block lg:p-7 lg:text-white">
              {/* Phones: number beside the text. Desktop: number above the title. */}
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[13px] font-[600] tabular-nums text-lithon-blue ring-1 ring-line lg:ring-0">
                <span className="sr-only">Step </span>
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
              <h3 className="text-heading-3 text-balance lg:mt-4">{step.title}</h3>
              <div
                className={cn(
                  `grid lg:transition-[grid-template-rows] lg:duration-[900ms] ${EASE} motion-reduce:transition-none`,
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[1fr] lg:grid-rows-[0fr]"
                )}
              >
                <div
                  id={bodyId}
                  className={cn(
                    "min-h-0 overflow-hidden",
                    `lg:transition-[opacity,transform] lg:duration-700 ${EASE} motion-reduce:transition-none`,
                    isOpen ? "lg:translate-y-0 lg:opacity-100 lg:delay-300" : "lg:translate-y-2 lg:opacity-0 lg:delay-0"
                  )}
                >
                  <div className="max-w-[32rem] pt-2">
                    <p className="text-body text-ink-2 lg:text-white/95">{step.body}</p>
                    <ul className="mt-3 hidden space-y-1.5 border-t lg:block border-white/25 pt-3 text-small text-white/85">
                      {step.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-white/80" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
      <p className="mt-3 text-small text-ink-3 lg:hidden">Swipe to see all three steps.</p>
    </div>
  );
}
