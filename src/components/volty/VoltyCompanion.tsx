"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { VoltyPanel } from "./VoltyPanel";
import { VoltyRoamer } from "./VoltyRoamer";
import { announcePanel, CITY_CINEMATIC_QUERY, VOLTY_SUMMON_EVENT, type VoltySummonDetail } from "./volty-events";
import { tipForPath, type VoltyTip } from "./volty-script";
import { hasSeenTip, isMuted, isQuiet, markTipSeen, setMutedStored, setQuietStored } from "./volty-storage";

const TIP_DELAY = 3500;

const subscribeNever = () => () => undefined;
/** True only in the browser, so VOLTY (sized from the viewport) never renders on the server. */
const useIsClient = () =>
  useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );

/**
 * VOLTY, Lith-On's mascot, on every page (mounted in the root layout).
 *
 * - He lands from the sky at the bottom-right of the screen and stands there,
 *   hands on hips (owner, 8 Dec 2026: no wandering). Drag him anywhere; on the
 *   first drop of a visit he raises a fist once, then stands again.
 *   He hops over to a page pose of him when one comes on screen (volty-stage.ts).
 * - Once per page type per session he says the page's tip in a bubble.
 * - Click him: he flies off the top and dives into the panel (next steps,
 *   WhatsApp, call; the future chatbot slot). He lands back when it closes.
 * - Homepage cinematic hero: he first lands inside the city image (CityVolty)
 *   and only appears down here once he jumps out of it.
 * - Visitors can silence tips and sounds; reduced motion gets a still pose.
 * Specified in design.md §18.
 */
export function VoltyCompanion() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const tip = tipForPath(pathname);
  const [say, setSay] = useState<{ path: string; tip: VoltyTip } | null>(null);
  const [open, setOpen] = useState(false);
  const [arrive, setArrive] = useState(false);
  const [quiet, setQuiet] = useState(() => typeof window !== "undefined" && isQuiet());
  const [muted, setMuted] = useState(() => typeof window !== "undefined" && isMuted());

  const isHome = pathname === "/";
  const waitForHero = isClient && isHome && window.matchMedia(CITY_CINEMATIC_QUERY).matches;

  const setPanelOpen = useCallback((next: boolean) => {
    setOpen(next);
    announcePanel(next);
    if (!next) {
      setArrive(false);
    }
  }, []);

  // The page's tip, once per page type per session, unless the visitor silenced him.
  useEffect(() => {
    if (isQuiet() || hasSeenTip(tip.id)) {
      return;
    }
    // Marked seen only once the bubble actually shows (sayDone): on the homepage it waits for the hero to scroll past.
    const t = window.setTimeout(() => setSay({ path: pathname, tip }), TIP_DELAY);
    return () => window.clearTimeout(t);
  }, [pathname, tip]);

  // summonVolty() from anywhere on the site.
  useEffect(() => {
    const onSummon = (event: Event) => {
      const detail = (event as CustomEvent<VoltySummonDetail>).detail;
      if (detail?.open === false) {
        setSay({ path: window.location.pathname, tip: tipForPath(window.location.pathname) });
        return;
      }
      setArrive(Boolean(detail?.arrive));
      setPanelOpen(true);
    };
    window.addEventListener(VOLTY_SUMMON_EVENT, onSummon);
    return () => window.removeEventListener(VOLTY_SUMMON_EVENT, onSummon);
  }, [setPanelOpen]);

  const sayRef = useRef(say);
  useEffect(() => {
    sayRef.current = say;
  }, [say]);
  const sayDone = useCallback(() => {
    if (sayRef.current) {
      markTipSeen(sayRef.current.tip.id);
    }
    setSay(null);
  }, []);

  const toggleQuiet = () => {
    const next = !quiet;
    setQuiet(next);
    setQuietStored(next);
    if (next) {
      setSay(null);
    }
  };

  const toggleMuted = () => {
    const next = !muted;
    setMuted(next);
    setMutedStored(next);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setPanelOpen} modal={false}>
      {/* html[data-quote-bar] lifts the dock above mobile bottom bars (globals.css). */}
      <div
        data-float-dock=""
        className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 transition-transform duration-[250ms] ease-out motion-reduce:transition-none sm:right-6 sm:bottom-6"
      >
        <WhatsAppButton suppressed={open} />
      </div>

      {isClient && (
        <VoltyRoamer
          // Remount between the homepage and other pages, so he waits for the hero on "/" and lands fresh elsewhere.
          key={isHome ? "home" : "site"}
          waitForHero={waitForHero}
          // Owner, 8 Dec 2026: no wandering along the bottom edge; he stands at the bottom right.
          autoRoam={false}
          say={say?.path === pathname ? say.tip : null}
          onSayDone={sayDone}
        />
      )}

      {open && (
        <VoltyPanel
          tip={tip}
          arrive={arrive}
          quiet={quiet}
          onToggleQuiet={toggleQuiet}
          muted={muted}
          onToggleMuted={toggleMuted}
          onNavigate={() => setPanelOpen(false)}
        />
      )}
    </Dialog.Root>
  );
}
