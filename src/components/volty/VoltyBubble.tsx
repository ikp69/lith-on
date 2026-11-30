"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VoltyTip } from "./volty-script";

type Props = {
  tip: VoltyTip;
  onDismiss: () => void;
  onOpenPanel: () => void;
  className?: string;
};

/**
 * VOLTY's speech bubble: the page's one-line tip, its primary action and a
 * way into the full panel. Fades in once via @starting-style, no loop.
 */
export function VoltyBubble({ tip, onDismiss, onOpenPanel, className }: Props) {
  const primary = tip.actions[0];
  const linkClass =
    "inline-flex min-h-11 items-center gap-1.5 text-small font-[600] text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

  return (
    <div
      className={cn(
        "w-[min(280px,calc(100vw-2rem))] rounded-control border border-line bg-canvas p-4 pr-3 shadow-popover transition-[opacity,transform] duration-300 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-label font-[600] tracking-wide text-lithon-blue uppercase">VOLTY</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss VOLTY's tip"
          className="-mt-2 -mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-3 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <p className="-mt-1 pr-1 text-small text-ink-2">{tip.message}</p>
      <div className="mt-1 flex flex-wrap items-center gap-x-4">
        {primary &&
          (primary.external ? (
            <a href={primary.href} className={linkClass}>
              {primary.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link href={primary.href} onClick={onDismiss} className={linkClass}>
              {primary.label}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ))}
        <button
          type="button"
          onClick={onOpenPanel}
          className="inline-flex min-h-11 items-center text-small font-[500] text-ink-3 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
        >
          More options
        </button>
      </div>
    </div>
  );
}
