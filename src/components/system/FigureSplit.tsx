import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FigureSplitProps {
  /** The section opener, usually a stacked `SectionIntro` (not `split`). */
  intro: ReactNode;
  /** The large figure (an Anatomy figure, diagram or photo). */
  figure: ReactNode;
  /** Facts that sit under the intro in the side column. */
  children?: ReactNode;
  /** Which side the figure sits on, from 1024px. */
  figureSide?: "left" | "right";
  /**
   * Cap the figure from the screen height (`.fit-screen`): `ratio` is the width / height of the part that scales,
   * `reserve` the px of section height that does not (padding, controls, caption).
   */
  fit?: { ratio: number; reserve: number };
  /** Columns (of 12) for the intro and facts; the figure takes the rest. 6 suits figures capped by `fit`, 5 wide ones. */
  sideSpan?: 5 | 6;
  className?: string;
}

/** Static class names per layout (Tailwind needs them written out). */
const LAYOUT = {
  5: { side: "lg:col-span-5", figure: "lg:col-span-7", left: { figure: "lg:col-start-1", side: "lg:col-start-8" }, right: { side: "lg:col-start-1", figure: "lg:col-start-6" } },
  6: { side: "lg:col-span-6", figure: "lg:col-span-6", left: { figure: "lg:col-start-1", side: "lg:col-start-7" }, right: { side: "lg:col-start-1", figure: "lg:col-start-7" } },
} as const;

/**
 * A heading beside, not above, a large figure (design.md §6, "One section, one screen"). From 1024px: the intro and
 * facts share a side column (6 or 5 of 12), vertically centred on the figure, so the heading block no longer pushes
 * the figure below the fold. Phones: intro, figure, facts, in that order.
 */
export function FigureSplit({ intro, figure, children, figureSide = "left", fit, sideSpan = 6, className }: FigureSplitProps) {
  const layout = LAYOUT[sideSpan];
  const place = layout[figureSide];
  const fitStyle = fit ? ({ "--fit-ratio": fit.ratio, "--fit-reserve": `${fit.reserve}px` } as CSSProperties) : undefined;
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-10 lg:gap-y-0", className)}>
      {/* The intro's own bottom margin is dropped: the grid gap (phones) or the facts below (desktop) set the spacing. */}
      <div className={cn("lg:row-start-2 [&>*]:mb-0", layout.side, place.side)}>{intro}</div>
      <div className={cn("lg:row-span-4 lg:row-start-1 lg:self-center", layout.figure, place.figure)}>
        <div className={fit ? "fit-screen" : undefined} style={fitStyle}>
          {figure}
        </div>
      </div>
      {children ? <div className={cn("lg:row-start-3 lg:mt-6", layout.side, place.side)}>{children}</div> : null}
    </div>
  );
}
