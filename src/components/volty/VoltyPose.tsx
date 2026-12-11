"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { isPageVoltyShown, registerPageVolty, subscribeShown } from "./volty-stage";

/**
 * VOLTY still poses (transparent, 800 px tall masters in public/images/volty/poses,
 * from data-sources/VOLTY/VOLTY-web-assets). Size him with a height class;
 * width follows the pose's aspect ratio.
 *
 * Where each pose goes (design.md §18):
 * sitting → perched on product photos · point-left/right → at a form or result ·
 * thumbs-up → form success · thinking → FAQs · shrug → 404 / no results · wave → greeting.
 *
 * One VOLTY on screen at a time: a pose stays hidden until the roaming companion
 * hops over and hands the screen to it (volty-stage.ts), and hides while the panel is open.
 */
// cx: the figure's horizontal centre as a share of the image width (measured from the alpha
// channel); the roaming VOLTY lines up with it when he hands over. Heads sit ~5% from the top.
const POSES = {
  sitting: { w: 561, h: 800, cx: 0.5 },
  "point-left": { w: 544, h: 800, cx: 0.69 },
  "point-right": { w: 544, h: 800, cx: 0.3 },
  "thumbs-up": { w: 619, h: 800, cx: 0.49 },
  thinking: { w: 319, h: 800, cx: 0.45 },
  shrug: { w: 586, h: 800, cx: 0.5 },
  wave: { w: 425, h: 800, cx: 0.51 },
} as const;

export type VoltyPoseName = keyof typeof POSES;

type Props = {
  pose: VoltyPoseName;
  /** Height (and any placement) classes, e.g. "h-40". */
  className?: string;
  /** Rendered height in CSS px at its largest, used to pick the image size. */
  displayHeight?: number;
  /** Decorative by default; pass text only when VOLTY carries meaning on his own. */
  alt?: string;
  priority?: boolean;
};

export function VoltyPose({ pose, className, displayHeight = 200, alt = "", priority = false }: Props) {
  const { w, h, cx } = POSES[pose];
  const displayWidth = Math.round((displayHeight * w) / h);
  const id = useId();
  const ref = useRef<HTMLImageElement>(null);
  const shown = useSyncExternalStore(
    subscribeShown,
    () => isPageVoltyShown(id),
    () => false
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }
    return registerPageVolty(id, el);
  }, [id]);

  return (
    <Image
      ref={ref}
      src={`/images/volty/poses/volty-${pose}.webp`}
      alt={alt}
      aria-hidden={shown ? undefined : true}
      width={w}
      height={h}
      priority={priority}
      sizes={`${displayWidth}px`}
      draggable={false}
      data-volty-cx={cx}
      className={cn(
        "pointer-events-none w-auto select-none transition-[opacity,scale] duration-[250ms] ease-out motion-reduce:transition-none",
        shown ? "scale-100 opacity-100" : "scale-[0.98] opacity-0",
        className
      )}
      style={{ transformOrigin: "50% 100%" }}
    />
  );
}
