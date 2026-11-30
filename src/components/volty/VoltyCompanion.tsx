"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/components/motion/motion-env";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { VoltyBubble } from "./VoltyBubble";
import { VoltyPanel } from "./VoltyPanel";
import { VOLTY_SUMMON_EVENT, type VoltySummonDetail } from "./volty-events";
import { tipForPath } from "./volty-script";
import { hasIntroduced, hasSeenTip, isQuiet, markIntroduced, markTipSeen, setQuietStored } from "./volty-storage";

type Greeting = {
  /** Route the greeting belongs to; it disappears as soon as the visitor navigates. */
  path: string;
  /** "intro": full-figure entrance (first page of a session, sm and up). "tip": bubble above the launcher. */
  kind: "intro" | "tip";
  animate: boolean;
};

const INTRO_DELAY = 1200;
const TIP_DELAY = 3000;
const INTRO_VISIBLE = 11_000;
const TIP_VISIBLE = 9000;
const RESUME_VISIBLE = 4000;
const LABEL = "Open VOLTY, Lith-On's energy guide";

/**
 * VOLTY, Lith-On's mascot, docked bottom-right on every page.
 *
 * - First page of a session: he slides in (animated WebP, plays once), says
 *   the page's line, then shrinks into the launcher.
 * - Later pages: he waves (2 s loop) beside a one-line tip, once per page type per session.
 * - The launcher opens a panel with next steps and his idle loop (future chatbot slot).
 * - Visitors can silence the pop-ups; reduced motion gets still poses.
 * Approved as a motion exception in design.md §13 and specified in §18.
 */
export function VoltyCompanion() {
  const pathname = usePathname();
  const tip = tipForPath(pathname);
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [open, setOpen] = useState(false);
  const [quiet, setQuiet] = useState(() => typeof window !== "undefined" && isQuiet());
  const dismissTimer = useRef<number | null>(null);
  const pathRef = useRef(pathname);
  const openRef = useRef(false);

  const active = greeting?.path === pathname ? greeting : null;

  const clearDismiss = useCallback(() => {
    if (dismissTimer.current !== null) {
      window.clearTimeout(dismissTimer.current);
      dismissTimer.current = null;
    }
  }, []);

  const scheduleDismiss = useCallback(
    (ms: number) => {
      clearDismiss();
      dismissTimer.current = window.setTimeout(() => setGreeting(null), ms);
    },
    [clearDismiss]
  );

  const dismiss = useCallback(() => {
    clearDismiss();
    setGreeting(null);
  }, [clearDismiss]);

  const setPanelOpen = useCallback(
    (next: boolean) => {
      openRef.current = next;
      setOpen(next);
      if (next) {
        dismiss();
      }
    },
    [dismiss]
  );

  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  // Decide whether VOLTY greets on this page.
  useEffect(() => {
    if (isQuiet()) {
      return;
    }
    const intro = !hasIntroduced();
    if (!(intro || !hasSeenTip(tip.id))) {
      return;
    }
    const show = window.setTimeout(
      () => {
        if (openRef.current) {
          return;
        }
        const kind = intro && window.matchMedia("(min-width: 640px)").matches ? "intro" : "tip";
        markIntroduced();
        markTipSeen(tip.id);
        setGreeting({ path: pathname, kind, animate: !prefersReducedMotion() });
        scheduleDismiss(kind === "intro" ? INTRO_VISIBLE : TIP_VISIBLE);
      },
      intro ? INTRO_DELAY : TIP_DELAY
    );
    return () => window.clearTimeout(show);
  }, [pathname, tip.id, scheduleDismiss]);

  // summonVolty() from anywhere on the site.
  useEffect(() => {
    const onSummon = (event: Event) => {
      const detail = (event as CustomEvent<VoltySummonDetail>).detail;
      if (detail?.open === false) {
        setGreeting({ path: pathRef.current, kind: "tip", animate: false });
        scheduleDismiss(TIP_VISIBLE);
      } else {
        setPanelOpen(true);
      }
    };
    window.addEventListener(VOLTY_SUMMON_EVENT, onSummon);
    return () => window.removeEventListener(VOLTY_SUMMON_EVENT, onSummon);
  }, [scheduleDismiss, setPanelOpen]);

  // Escape dismisses the bubble.
  useEffect(() => {
    if (!active) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, dismiss]);

  useEffect(() => clearDismiss, [clearDismiss]);

  const toggleQuiet = () => {
    const next = !quiet;
    setQuiet(next);
    setQuietStored(next);
  };

  // Keep the greeting on screen while the visitor is reading or tabbing through it.
  const holdProps = {
    onMouseEnter: clearDismiss,
    onMouseLeave: () => scheduleDismiss(RESUME_VISIBLE),
    onFocus: clearDismiss,
    onBlur: (event: React.FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        scheduleDismiss(RESUME_VISIBLE);
      }
    },
  };

  const intro = active?.kind === "intro";
  const tipFigure = active?.kind === "tip";

  return (
    <Dialog.Root open={open} onOpenChange={setPanelOpen} modal={false}>
      {/* Floating dock: WhatsApp stacked above VOLTY. html[data-quote-bar] lifts it above mobile bottom bars (globals.css). */}
      <div
        data-float-dock=""
        className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 transition-transform duration-[250ms] ease-out motion-reduce:transition-none sm:right-6 sm:bottom-6"
        {...holdProps}
      >
        <WhatsAppButton suppressed={Boolean(active) || open} />

        {tipFigure && (
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            aria-label={LABEL}
            className="absolute -right-2.5 -bottom-1.5 h-[150px] w-[84px] rounded-control transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          >
            <Image
              src={active.animate ? "/images/volty/volty-wave.webp" : "/images/volty/poses/volty-wave.webp"}
              alt=""
              width={active.animate ? 222 : 425}
              height={active.animate ? 400 : 800}
              unoptimized={active.animate}
              loading="eager"
              className="pointer-events-none h-full w-full object-contain object-bottom drop-shadow-[0_10px_14px_rgb(15_23_42/0.16)]"
            />
          </button>
        )}
        {intro && (
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            aria-label={LABEL}
            className="absolute right-[13px] -bottom-3 h-[220px] w-[154px] rounded-control transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          >
            <Image
              src={active.animate ? "/images/volty/volty-entrance.webp" : "/images/volty/volty-still.webp"}
              alt=""
              width={670}
              height={480}
              unoptimized
              loading="eager"
              className="pointer-events-none absolute top-0 -left-[60px] h-[220px] w-[307px] max-w-none drop-shadow-[0_12px_18px_rgb(15_23_42/0.18)]"
            />
          </button>
        )}

        <div aria-live="polite">
          {active && (
            <VoltyBubble
              tip={tip}
              onDismiss={dismiss}
              onOpenPanel={() => setPanelOpen(true)}
              className={intro ? "absolute right-[176px] bottom-[120px]" : "absolute right-[84px] bottom-6 w-[min(280px,calc(100vw-7.5rem))]"}
            />
          )}
        </div>

        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={LABEL}
            inert={Boolean(active)}
            className={`relative block h-16 w-16 overflow-hidden rounded-full bg-white shadow-float ring-1 ring-line transition-[opacity,transform] duration-300 ease-out hover:scale-105 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue ${
              active ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <Image src="/images/volty/volty-bust.webp" alt="" width={192} height={192} sizes="64px" className="h-full w-full object-cover" />
          </button>
        </Dialog.Trigger>
      </div>

      {open && <VoltyPanel tip={tip} quiet={quiet} onToggleQuiet={toggleQuiet} onNavigate={() => setPanelOpen(false)} />}
    </Dialog.Root>
  );
}
