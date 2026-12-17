"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { prefersReducedMotion } from "@/components/motion/motion-env";
import { cn } from "@/lib/utils";
import type { VoltyTip } from "./volty-script";

/** Where the speech tail sits: on the bottom edge (he is below) or a side edge (he is beside it), `at` px along it. */
export type VoltyBubbleTail = { edge: "bottom" | "left" | "right"; at: number };

type Props = {
  tip: VoltyTip;
  onDismiss: () => void;
  onOpenPanel: () => void;
  tail?: VoltyBubbleTail;
  className?: string;
  /**
   * Phones on the mobile preview: a narrow bubble, the message on one or two lines
   * and every action as an equal choice pill (no "More options"; tapping VOLTY opens the chat).
   */
  compact?: boolean;
};

/** How long the typing dots show before the tip. */
const TYPING_MS = 900;

const TAIL_CLASS = {
  bottom: "-bottom-[7px] -translate-x-1/2 border-r border-b",
  left: "-left-[7px] -translate-y-1/2 border-b border-l",
  right: "-right-[7px] -translate-y-1/2 border-t border-r",
} as const;

/**
 * VOLTY's speech bubble: the page's one-line tip, its primary action and a way
 * into the full panel. A tail points at him; it grows in once from the tail
 * via @starting-style, shows typing dots for under a second, then the tip.
 */
export function VoltyBubble({ tip, onDismiss, onOpenPanel, tail, className, compact = false }: Props) {
  // A short "typing" beat before the tip, so it reads as him speaking. Skipped under reduced motion.
  // Mounted fresh per tip (keyed by the parent), so this runs once per tip.
  const [typing, setTyping] = useState(() => !prefersReducedMotion());
  useEffect(() => {
    if (!typing) {
      return;
    }
    const t = window.setTimeout(() => setTyping(false), TYPING_MS);
    return () => window.clearTimeout(t);
  }, [typing]);
  const primary = tip.actions[0];
  const primaryClass =
    "group inline-flex min-h-10 items-center gap-1.5 rounded-full bg-lithon-red-ink px-4 text-small font-[600] text-white transition-colors hover:bg-lithon-red-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";
  const arrow = <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />;

  const tailStyle: CSSProperties | undefined = tail && (tail.edge === "bottom" ? { left: tail.at } : { top: tail.at });
  const origin = tail ? `${tail.edge === "bottom" ? `${tail.at}px 100%` : `${tail.edge === "left" ? "0" : "100%"} ${tail.at}px`}` : "50% 100%";

  const choiceClass =
    "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-4 text-small font-[600] text-ink transition-[background-color,scale] duration-150 hover:bg-surface active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue motion-reduce:transition-none";

  if (compact) {
    return (
      <div
        className={cn(
          "relative w-[min(300px,calc(100vw-2rem))] rounded-media border border-line bg-canvas py-3 pr-2 pl-4 shadow-popover transition-[opacity,scale,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-1 starting:scale-95 starting:opacity-0 motion-reduce:transition-none",
          className
        )}
        style={{ transformOrigin: origin }}
      >
        {tail && (
          <span aria-hidden="true" className={cn("absolute h-3.5 w-3.5 rotate-45 border-line bg-canvas", TAIL_CLASS[tail.edge])} style={tailStyle} />
        )}
        <div className="flex items-start justify-between gap-1">
          <p className="pt-1.5 text-small leading-snug text-ink">
            <span className="sr-only">VOLTY says: </span>
            {tip.message}
          </p>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss VOLTY's tip"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2 pr-2">
          {tip.actions.slice(0, 2).map((a) =>
            a.external ? (
              <a key={a.href} href={a.href} className={choiceClass}>
                {a.label}
              </a>
            ) : (
              <Link key={a.href} href={a.href} onClick={onDismiss} className={choiceClass}>
                {a.label}
              </Link>
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative w-[min(300px,calc(100vw-2rem))] rounded-media border border-line bg-canvas px-5 pt-4 pb-4 shadow-popover transition-[opacity,scale,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-1 starting:scale-95 starting:opacity-0 motion-reduce:transition-none",
        className
      )}
      style={{ transformOrigin: origin }}
    >
      {tail && (
        <span aria-hidden="true" className={cn("absolute h-3.5 w-3.5 rotate-45 border-line bg-canvas", TAIL_CLASS[tail.edge])} style={tailStyle} />
      )}
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-small font-[600] text-ink">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lithon-blue" />
          VOLTY <span className="font-[400] text-ink-3">· energy guide</span>
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss VOLTY's tip"
          className="-mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {typing ? (
        <div className="flex h-7 items-center gap-1.5" aria-hidden="true">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="h-1.5 w-1.5 rounded-full bg-ink-3 animate-[volty-typing_900ms_ease-in-out_infinite]"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="motion-safe:animate-[volty-say-in_260ms_ease-out_both]">
          <p className="mt-1.5 text-small leading-relaxed text-ink">{tip.message}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        {primary &&
          (primary.external ? (
            <a href={primary.href} className={primaryClass}>
              {primary.label}
              {arrow}
            </a>
          ) : (
            <Link href={primary.href} onClick={onDismiss} className={primaryClass}>
              {primary.label}
              {arrow}
            </Link>
          ))}
        <button
          type="button"
          onClick={onOpenPanel}
          className="inline-flex min-h-10 items-center text-small font-[500] text-ink-2 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
        >
          More options
        </button>
          </div>
        </div>
      )}
    </div>
  );
}
