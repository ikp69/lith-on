"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, X } from "lucide-react";
import { WHATSAPP_URL } from "@/components/ui/WhatsAppButton";
import { prefersReducedMotion } from "@/components/motion/motion-env";
import { VoltyPanelArrival } from "./VoltyPanelArrival";
import type { VoltyTip } from "./volty-script";
import { TOLL_FREE_HREF } from "@/lib/phone";

type Props = {
  tip: VoltyTip;
  /** VOLTY dives in from above (he just flew off-screen as the roaming guide). */
  arrive?: boolean;
  quiet: boolean;
  /** Omit to hide the tips switch (tips are off sitewide, VoltyCompanion SHOW_TIPS). */
  onToggleQuiet?: () => void;
  muted: boolean;
  onToggleMuted: () => void;
  onNavigate: () => void;
};

/**
 * The panel VOLTY opens: page-specific next steps plus direct lines to the
 * team. Non-modal Radix dialog, so the page stays usable and Escape closes it.
 * The body is the slot a future chatbot will occupy.
 */
export function VoltyPanel({ tip, arrive = false, quiet, onToggleQuiet, muted, onToggleMuted, onNavigate }: Props) {
  // The panel only renders on the client after a click, so reading the media query here is safe.
  const reducedMotion = prefersReducedMotion();
  const rowClass =
    "group flex min-h-12 items-center justify-between gap-3 border-b border-line py-2 text-small font-[500] text-ink transition-colors last:border-b-0 hover:text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

  return (
    <Dialog.Portal>
      <Dialog.Content
        aria-describedby="volty-panel-message"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed right-4 bottom-24 z-50 flex max-h-[calc(100dvh-8rem)] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-media border border-line bg-canvas shadow-popover transition-[opacity,transform] duration-300 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none sm:right-6 sm:bottom-28"
      >
        <div className="relative flex h-40 shrink-0 justify-center overflow-hidden bg-surface-blue-grey">
          {/* Transparent hands-on-hips loop (10 s, seamless). It only exists while the panel is open. */}
          {arrive && !reducedMotion ? (
            <VoltyPanelArrival />
          ) : (
            <Image
              src={reducedMotion ? "/images/volty/poses/volty-wave.webp" : "/images/volty/volty-stance-loop.webp"}
              alt=""
              width={reducedMotion ? 425 : 261}
              height={reducedMotion ? 800 : 280}
              unoptimized={!reducedMotion}
              loading="eager"
              className="mt-3 h-[230px] w-auto max-w-none"
            />
          )}
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close VOLTY"
              className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink-2 shadow-hairline hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </Dialog.Close>
        </div>

        <div className="scroll-soft overflow-y-auto px-5 pt-4 pb-5">
          <Dialog.Title className="text-heading-3 text-ink">
            VOLTY <span className="text-small font-[400] text-ink-3">· Lith-On&apos;s energy guide</span>
          </Dialog.Title>
          <p id="volty-panel-message" className="mt-2 text-small text-ink-2">
            {tip.message}
          </p>

          <nav aria-label="VOLTY suggestions" className="mt-3">
            {tip.actions.map((action) =>
              action.external ? (
                <a key={action.href} href={action.href} className={rowClass}>
                  {action.label}
                  <ArrowRight className="h-4 w-4 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-lithon-blue" aria-hidden="true" />
                </a>
              ) : (
                <Link key={action.href} href={action.href} onClick={onNavigate} className={rowClass}>
                  {action.label}
                  <ArrowRight className="h-4 w-4 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-lithon-blue" aria-hidden="true" />
                </Link>
              )
            )}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center rounded-full border border-line text-small font-[500] text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
            >
              WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={TOLL_FREE_HREF}
              className="flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line text-small font-[500] text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call us
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5">
            {onToggleQuiet && (
              <button
                type="button"
                onClick={onToggleQuiet}
                aria-pressed={quiet}
                className="min-h-11 text-label text-ink-3 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-lithon-blue"
              >
                {quiet ? "Let VOLTY share page tips again" : "Stop VOLTY's pop-up tips"}
              </button>
            )}
            <button
              type="button"
              onClick={onToggleMuted}
              aria-pressed={muted}
              className="min-h-11 text-label text-ink-3 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-lithon-blue"
            >
              {muted ? "Turn VOLTY's sounds on" : "Mute VOLTY's sounds"}
            </button>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
