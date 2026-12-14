import { ImagePlus, MonitorSmartphone, Video } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhotoNeededProps {
  /** What the real photograph or screen capture should show, e.g. "Noida assembly line, wide shot". */
  subject: string;
  /** Minimum size the supplied file should have, e.g. "2400 × 1500 px, landscape". */
  size?: string;
  /**
   * `photo` (default): a photograph is owed. `screenshot`: a capture of Lith-On's
   * own software (EMS, SCADA, BMS) is owed; owner decision 29 Nov 2026, none exist yet.
   * `video`: a video is owed (customer and partner testimonials, 11 Dec 2026).
   */
  kind?: "photo" | "screenshot" | "video";
  /** CSS aspect ratio such as "16/9". Omit it to size the slot with `className` (e.g. responsive `aspect-*` classes) or `fill`. */
  ratio?: string;
  /** Fill a positioned parent instead of setting its own aspect ratio. */
  fill?: boolean;
  /** Hide the text and keep only the icon, for very small slots. */
  compact?: boolean;
  className?: string;
}

const COPY = {
  photo: { title: "Photo needed", label: "Photograph to be supplied", Icon: ImagePlus },
  screenshot: { title: "Screenshot needed", label: "Software screenshot to be supplied", Icon: MonitorSmartphone },
  video: { title: "Video needed", label: "Video to be supplied", Icon: Video },
} as const;

/**
 * Visible reminder where a photograph or software screenshot is still owed (design.md §12).
 *
 * Used instead of an image that is too small, cropped badly or not genuine.
 * Every instance carries `data-photo-needed` (and `data-kind`), so the full list
 * of open slots is `grep -rn "PhotoNeeded" src`. Replace with `<Image>` or
 * `MediaFrame` once the file arrives.
 */
export function PhotoNeeded({ subject, size, kind = "photo", ratio, fill = false, compact = false, className }: PhotoNeededProps) {
  const { title, label, Icon } = COPY[kind];
  return (
    <div
      data-photo-needed={subject}
      data-kind={kind}
      role="img"
      aria-label={`${label}: ${subject}`}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-media border border-dashed border-line-strong bg-surface p-5 text-center",
        fill && "absolute inset-0 h-full",
        className
      )}
      style={fill || !ratio ? undefined : { aspectRatio: ratio }}
    >
      <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-lithon-blue" strokeWidth={1.5} />
      {!compact && (
        <>
          <span className="text-small font-[500] text-ink">{title}</span>
          <span className="max-w-[32ch] text-small text-ink-2">{subject}</span>
          {size && <span className="text-[12px] text-ink-3">{size}</span>}
        </>
      )}
    </div>
  );
}
