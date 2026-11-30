import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * VOLTY still poses (transparent, 800 px tall masters in public/images/volty/poses,
 * from data-sources/VOLTY/VOLTY-web-assets). Size him with a height class;
 * width follows the pose's aspect ratio.
 *
 * Where each pose goes (design.md §18):
 * sitting → perched on product photos · point-left/right → at a form or result ·
 * thumbs-up → form success · thinking → FAQs · shrug → 404 / no results · wave → greeting.
 */
const POSES = {
  sitting: { w: 561, h: 800 },
  "point-left": { w: 544, h: 800 },
  "point-right": { w: 544, h: 800 },
  "thumbs-up": { w: 619, h: 800 },
  thinking: { w: 319, h: 800 },
  shrug: { w: 586, h: 800 },
  wave: { w: 425, h: 800 },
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
  const { w, h } = POSES[pose];
  const displayWidth = Math.round((displayHeight * w) / h);
  return (
    <Image
      src={`/images/volty/poses/volty-${pose}.webp`}
      alt={alt}
      width={w}
      height={h}
      priority={priority}
      sizes={`${displayWidth}px`}
      draggable={false}
      className={cn("pointer-events-none w-auto select-none", className)}
    />
  );
}
