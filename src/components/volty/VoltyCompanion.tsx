"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { openChat } from "./volty-chat";
import { VoltyPanel } from "./VoltyPanel";
import { VoltyRoamer } from "./VoltyRoamer";
import { announcePanel, CITY_CINEMATIC_QUERY, VOLTY_SUMMON_EVENT, type VoltySummonDetail } from "./volty-events";
import { HOME_CHOICE_TIP, tipForPath, type VoltyTip } from "./volty-script";
import { hasSeenTip, isMuted, isQuiet, markTipSeen, setMutedStored, setQuietStored } from "./volty-storage";

const TIP_DELAY = 3500;
/**
 * Owner, 23 Dec 2026: hide VOLTY's tip bubbles ("energy guide" pop-ups) sitewide.
 * He still lands, can be dragged, and opens the chat when clicked. Set to true to bring the tips back.
 */
const SHOW_TIPS = false;

const subscribeNever = () => () => undefined;
/** True only in the browser, so VOLTY (sized from the viewport) never renders on the server. */
const useIsClient = () =>
  useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );

const PHONE_QUERY = "(width < 1024px)";
const subscribePhone = (onChange: () => void) => {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const usePhone = () =>
  useSyncExternalStore(
    subscribePhone,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false
  );

/**
 * VOLTY, Lith-On's mascot, on every page (mounted in the root layout).
 *
 * - He lands from the sky at the bottom-right of the screen and stands there,
 *   hands on hips (owner, 8 Dec 2026: no wandering). Drag him anywhere; on the
 *   first drop of a visit he raises a fist once, then stands again.
 *   He hops over to a page pose of him when one comes on screen (volty-stage.ts).
 * - Once per page type per session he says the page's tip in a bubble
 *   (switched off by SHOW_TIPS, owner 23 Dec 2026).
 * - Click him: he flies off the top and the Lith-On chatbot opens (volty-chat.ts).
 *   If it cannot load, the panel opens instead (next steps, WhatsApp, call).
 *   His bubble's "More options" opens the panel. He lands back when either closes.
 * - Homepage cinematic hero: he first lands inside the city image (CityVolty)
 *   and only appears down here once he jumps out of it.
 * - Visitors can silence tips and sounds; reduced motion gets a still pose.
 * Specified in design.md §18.
 */
export function VoltyCompanion() {
  const pathname = usePathname();
  const isClient = useIsClient();
  const isPhone = usePhone();
  const isHome = pathname === "/";
  // Phones and tablets, every page (owner, 30 Dec 2026): he rests small in the corner, at one size per screen.
  const peek = isPhone;
  // The phone homepage's tip asks "business or home?".
  const tip = isHome && isPhone ? HOME_CHOICE_TIP : tipForPath(pathname);
  const [say, setSay] = useState<{ path: string; tip: VoltyTip } | null>(null);
  const [open, setOpen] = useState(false);
  const [chatting, setChatting] = useState(false);
  const [arrive, setArrive] = useState(false);
  const [quiet, setQuiet] = useState(() => typeof window !== "undefined" && isQuiet());
  const [muted, setMuted] = useState(() => typeof window !== "undefined" && isMuted());

  const waitForHero = isClient && isHome && window.matchMedia(CITY_CINEMATIC_QUERY).matches;

  const setPanelOpen = useCallback((next: boolean) => {
    setOpen(next);
    announcePanel(next);
    if (!next) {
      setArrive(false);
      setChatting(false);
    }
  }, []);

  // The page's tip, once per page type per session, unless the visitor silenced him.
  useEffect(() => {
    if (!SHOW_TIPS || isQuiet() || hasSeenTip(tip.id)) {
      return;
    }
    // Marked seen only once the bubble actually shows (sayDone): on the homepage it waits for the hero to scroll past.
    const t = window.setTimeout(() => setSay({ path: pathname, tip }), TIP_DELAY);
    return () => window.clearTimeout(t);
  }, [pathname, tip]);

  const tipRef = useRef(tip);
  useEffect(() => {
    tipRef.current = tip;
  }, [tip]);

  // summonVolty() from anywhere on the site.
  useEffect(() => {
    const onSummon = (event: Event) => {
      const detail = (event as CustomEvent<VoltySummonDetail>).detail;
      if (detail?.open === false) {
        if (!SHOW_TIPS) {
          return;
        }
        setSay({ path: window.location.pathname, tip: tipRef.current });
        return;
      }
      setArrive(Boolean(detail?.arrive));
      if (detail?.chat) {
        // VOLTY stays away while the chat is open; it closes from its own header or Escape.
        setChatting(true);
        setPanelOpen(true);
        openChat(Boolean(detail?.arrive), () => setPanelOpen(false)).catch(() => setChatting(false));
        return;
      }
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
      {isClient && (
        <VoltyRoamer
          // Remount between the homepage and other pages, so he waits for the hero on "/" and lands fresh elsewhere.
          key={`${isHome ? "home" : "site"}${peek ? "-peek" : ""}`}
          waitForHero={waitForHero}
          // Owner, 8 Dec 2026: no wandering along the bottom edge; he stands at the bottom right.
          autoRoam={false}
          // He hops onto page poses and back (design.md §18 hand-off). Phones and tablets: no drag or sky landing, but he still hops to poses.
          stationary={peek}
          peek={peek}
          say={say?.path === pathname ? say.tip : null}
          onSayDone={sayDone}
        />
      )}

      {open && !chatting && (
        <VoltyPanel
          tip={tip}
          arrive={arrive}
          quiet={quiet}
          onToggleQuiet={SHOW_TIPS ? toggleQuiet : undefined}
          muted={muted}
          onToggleMuted={toggleMuted}
          onNavigate={() => setPanelOpen(false)}
        />
      )}
    </Dialog.Root>
  );
}
