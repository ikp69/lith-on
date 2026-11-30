"use client";

import Image from "next/image";
import { type CSSProperties, type Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { gsap } from "@/animations/gsap-register";
import { prefersReducedMotion } from "@/components/motion/motion-env";
import { VoltyBubble } from "./VoltyBubble";
import { hasHeroLeft, summonVolty, VOLTY_HERO_LEFT_EVENT, VOLTY_PANEL_EVENT, type VoltyPanelDetail } from "./volty-events";
import { isSafari, LAND_HANDOFF } from "./volty-media";
import type { VoltyTip } from "./volty-script";

/** A place on the page VOLTY can fly to and point at. */
export type RoamSpot = {
  id: string;
  /** CSS selector of the element he points at; its text extent is used, so headings work well. */
  selector: string;
  tip: VoltyTip;
};

export type VoltyRoamerHandle = {
  /** Fly to the next visible spot (or wander if none is on screen). */
  next: () => void;
  /** Replay the sky landing at his home corner. */
  land: () => void;
  /** Fly up and off the screen, then call onGone. */
  leave: () => void;
};

type Props = {
  /** Headings he may fly to and point at. Empty (the default): he stays on the bottom edge. */
  spots?: RoamSpot[];
  /** Homepage cinematic hero: stay hidden until VOLTY jumps out of the city image. */
  waitForHero?: boolean;
  /** A tip to say once, in a bubble above his head, when he is next on screen and idle. */
  say?: VoltyTip | null;
  onSayDone?: () => void;
  /** Wander and point on his own every few seconds (off under reduced motion). */
  autoRoam?: boolean;
  onGone?: () => void;
  ref?: Ref<VoltyRoamerHandle>;
};

type Look = "landing" | "idle" | "power" | "point-left" | "point-right" | "thinking" | "standing";
type Point = { x: number; y: number };
type BubbleState = { tip: VoltyTip; style: CSSProperties };

// Source canvases (data-sources/VOLTY/VOLTY-web-assets). Landing and idle share a width and
// bottom edge, and the landing ends 2.6 s into the idle cycle, so the hand-off is seamless.
const IDLE = { w: 840, h: 900 };
const LAND = { w: 840, h: 1320 };
// Power pose (fist raised), keyed from VOLTY-MP4.mp4. Drawn at the idle clip's scale with the
// same foot line, so it shares IDLE's px-per-unit: render at h * POWER.h / IDLE.h.
const POWER = { w: 820, h: 884, ms: 5000 };
const POSES = {
  "point-left": { src: "/images/volty/poses/volty-point-left.webp", w: 544, h: 800 },
  "point-right": { src: "/images/volty/poses/volty-point-right.webp", w: 544, h: 800 },
  thinking: { src: "/images/volty/poses/volty-thinking.webp", w: 319, h: 800 },
  standing: { src: "/images/volty/poses/volty-standing.webp", w: 800, h: 1118 },
} as const;
/** Pose cut-outs are cropped tight; the video canvas has headroom. Tune if the swap looks off. */
const POSE_SCALE = 0.86;
/** The pointing hand sits about 30% down from the top of the pose. */
const HAND_FROM_TOP = 0.3;
const HEADER_CLEARANCE = 96;
const DOCK_CLEARANCE = 96;
const EDGE = 16;
const BUBBLE_W = 280;
const POINT_MS = 9000;
const THINK_MS = 2400;

const NO_SPOTS: RoamSpot[] = [];
const SAY_MS = 9000;

const LABEL = "VOLTY, Lith-On's energy guide. Open next steps";

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max));
const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

function figureHeight() {
  return window.matchMedia("(min-width: 640px)").matches ? 220 : 120;
}

/** The box his text content occupies, so he points at the words, not the full-width block. */
function contentRect(el: Element): DOMRect {
  const range = document.createRange();
  range.selectNodeContents(el);
  const r = range.getBoundingClientRect();
  return r.width > 0 ? r : el.getBoundingClientRect();
}

function onScreen(r: DOMRect) {
  return r.top >= HEADER_CLEARANCE && r.bottom <= window.innerHeight - 40 && r.width > 0;
}

/** Where his feet rest: the bottom edge, above a mobile bottom bar when one shows (globals.css lifts the dock by 76px). */
function groundY() {
  const lifted = document.documentElement.hasAttribute("data-quote-bar") && window.innerWidth < 1024;
  return window.innerHeight - 8 - (lifted ? 76 : 0);
}

function homePoint(boxW: number): Point {
  return { x: window.innerWidth - DOCK_CLEARANCE - boxW / 2, y: groundY() };
}

/** Where he stands to point at a target: beside it, hand level with its middle. */
function standPoint(r: DOMRect, h: number): { at: Point; side: "left" | "right" } | null {
  const poseH = h * POSE_SCALE;
  const poseW = (poseH * POSES["point-left"].w) / POSES["point-left"].h;
  const vw = window.innerWidth;
  const gap = 6;
  let side: "left" | "right" | null = null;
  if (r.right + gap + poseW + EDGE <= vw - DOCK_CLEARANCE / 2) {
    side = "right";
  } else if (r.left - gap - poseW - EDGE >= 0) {
    side = "left";
  }
  if (!side) {
    return null;
  }
  const x = side === "right" ? r.right + gap + poseW / 2 : r.left - gap - poseW / 2;
  const y = clamp(r.top + r.height / 2 + poseH * (1 - HAND_FROM_TOP), poseH + EDGE, window.innerHeight - 8);
  return { at: { x, y }, side };
}

/** Bubble above his head, or beside him (away from the target) when there is no room above. */
function bubbleStyle(at: Point, h: number, side: "left" | "right" | null): CSSProperties {
  const vw = window.innerWidth;
  const top = at.y - h * POSE_SCALE;
  if (top > 220 || !side) {
    return { left: clamp(at.x - BUBBLE_W / 2, EDGE, vw - BUBBLE_W - EDGE), bottom: window.innerHeight - top + 8 };
  }
  const poseHalf = (h * POSE_SCALE * POSES["point-left"].w) / POSES["point-left"].h / 2;
  const left = side === "right" ? at.x + poseHalf + 8 : at.x - poseHalf - BUBBLE_W - 8;
  return { left: clamp(left, EDGE, vw - BUBBLE_W - EDGE), top: clamp(top, HEADER_CLEARANCE, window.innerHeight - 200) };
}

/**
 * VOLTY as a roaming, Clippy-style guide: lands from the sky, idles, then hops
 * in arcs around the screen to stand beside a section heading and point at it
 * with that section's tip. Drag him anywhere; click and he flies off the top
 * of the screen and dives into the VOLTY panel; he lands back on the page when it closes.
 * Reduced motion: still poses, instant moves, no wandering.
 *
 * Live on every page via VoltyCompanion (owner, 30 Nov 2026); design.md §18. With no spots
 * (the live default) he stays on the bottom edge of the screen.
 */
export function VoltyRoamer({ spots = NO_SPOTS, autoRoam = true, waitForHero = false, say = null, onSayDone, onGone, ref }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const landRef = useRef<HTMLVideoElement>(null);
  const idleRef = useRef<HTMLVideoElement>(null);
  const powerRef = useRef<HTMLVideoElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const posRef = useRef<Point>({ x: 0, y: 0 });
  const roamTimer = useRef<number | null>(null);
  const poseTimer = useRef<number | null>(null);
  const lastSpot = useRef<string | null>(null);
  const holdRef = useRef(false);
  const drag = useRef<{ id: number; start: Point; origin: Point; moved: boolean; lastX: number } | null>(null);
  const suppressClick = useRef(false);

  // Rendered only on the client, after a visitor action, so window is available here.
  const [h, setH] = useState(() => (typeof window === "undefined" ? 220 : figureHeight()));
  const [look, setLook] = useState<Look>("standing");
  const [bubble, setBubble] = useState<BubbleState | null>(null);
  const [safari] = useState(() => typeof window !== "undefined" && isSafari());
  const [reduced] = useState(() => typeof window === "undefined" || prefersReducedMotion());
  const [landKey, setLandKey] = useState(0);
  const [powerKey, setPowerKey] = useState(0);
  /** He is inside the open panel; the roaming figure is hidden until it closes. */
  const [away, setAway] = useState(false);
  const awayRef = useRef(false);
  const bubbleRef = useRef<BubbleState | null>(null);
  useEffect(() => {
    bubbleRef.current = bubble;
  }, [bubble]);

  const boxW = (h * IDLE.w) / IDLE.h;

  const clearTimer = (timer: { current: number | null }) => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const place = useCallback((p: Point) => {
    posRef.current = p;
    gsap.set(rootRef.current, { x: p.x, y: p.y });
  }, []);

  const toIdle = useCallback(() => {
    clearTimer(poseTimer);
    setBubble(null);
    setLook(prefersReducedMotion() ? "standing" : "idle");
  }, []);

  /** Crouch, arc through the air with a lean, squash on landing. */
  const hop = useCallback(
    (to: Point, onLand: () => void) => {
      tlRef.current?.kill();
      const body = bodyRef.current;
      const from = { ...posRef.current };
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      if (prefersReducedMotion() || !body || dist < 4) {
        place(to);
        onLand();
        return;
      }
      setBubble(null);
      setLook("idle");
      const dur = clamp(dist / 900, 0.6, 1.4);
      const arc = Math.min(170, 60 + dist * 0.25);
      const lean = (Math.sign(to.x - from.x) || 1) * 9;
      const p = { t: 0 };
      const tl = gsap.timeline({ onComplete: onLand });
      tl.to(body, { scaleX: 1.06, scaleY: 0.9, duration: 0.14, ease: "power2.out" })
        .to(shadowRef.current, { opacity: 0, scale: 0.4, duration: 0.2 }, "launch")
        .to(body, { scaleX: 0.96, scaleY: 1.05, rotation: lean, duration: 0.2, ease: "power2.out" }, "launch")
        .to(
          p,
          {
            t: 1,
            duration: dur,
            ease: "power1.inOut",
            onUpdate: () => {
              const t = p.t;
              place({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t - arc * 4 * t * (1 - t) });
            },
          },
          "launch"
        )
        .to(body, { rotation: 0, scaleX: 1, scaleY: 1, duration: dur * 0.5, ease: "sine.inOut" }, `launch+=${dur * 0.5}`)
        .to(shadowRef.current, { opacity: 1, scale: 1, duration: 0.2 }, `launch+=${dur - 0.1}`)
        .to(body, { scaleX: 1.07, scaleY: 0.9, duration: 0.09, ease: "power2.in" })
        .to(body, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "back.out(3)" });
      tlRef.current = tl;
    },
    [place]
  );

  const think = useCallback(() => {
    setLook("thinking");
    clearTimer(poseTimer);
    poseTimer.current = window.setTimeout(toIdle, THINK_MS);
  }, [toIdle]);

  /** Raise a fist once (5 s clip), then back to idle. Skipped under reduced motion. */
  const powerUp = useCallback(() => {
    clearTimer(poseTimer);
    if (prefersReducedMotion()) {
      return;
    }
    setBubble(null);
    setLook("power");
    setPowerKey((k) => k + 1);
  }, []);

  const wander = useCallback(() => {
    const vw = window.innerWidth;
    const to = { x: randomBetween(boxW / 2 + EDGE, vw - boxW / 2 - DOCK_CLEARANCE), y: groundY() };
    hop(to, () => {
      const roll = Math.random();
      if (roll < 0.3) {
        think();
      } else if (roll < 0.55) {
        powerUp();
      } else {
        toIdle();
      }
    });
  }, [boxW, hop, think, powerUp, toIdle]);

  const pointAt = useCallback(
    (spot: RoamSpot) => {
      const el = document.querySelector(spot.selector);
      const r = el ? contentRect(el) : null;
      const stand = r && onScreen(r) ? standPoint(r, h) : null;
      if (!stand) {
        return false;
      }
      lastSpot.current = spot.id;
      hop(stand.at, () => {
        setLook(stand.side === "right" ? "point-left" : "point-right");
        setBubble({ tip: spot.tip, style: bubbleStyle(stand.at, h, stand.side) });
        clearTimer(poseTimer);
        poseTimer.current = window.setTimeout(() => {
          if (!holdRef.current) {
            toIdle();
          }
        }, POINT_MS);
      });
      return true;
    },
    [h, hop, toIdle]
  );

  const next = useCallback(() => {
    const candidates = spots.filter((s) => s.id !== lastSpot.current);
    // Shuffle so he doesn't always visit spots in page order.
    for (const spot of [...candidates].sort(() => Math.random() - 0.5)) {
      if (pointAt(spot)) {
        return;
      }
    }
    wander();
  }, [spots, pointAt, wander]);

  const scheduleRoam = useCallback(
    (ms: number) => {
      clearTimer(roamTimer);
      if (!autoRoam || prefersReducedMotion()) {
        return;
      }
      const tick = () => {
        // Busy (hovered, dragged, tab hidden): check again shortly.
        if (holdRef.current || drag.current || awayRef.current || document.hidden) {
          roamTimer.current = window.setTimeout(tick, 3000);
          return;
        }
        next();
        roamTimer.current = window.setTimeout(tick, randomBetween(POINT_MS + 3000, POINT_MS + 7000));
      };
      roamTimer.current = window.setTimeout(tick, ms);
    },
    [autoRoam, next]
  );

  const land = useCallback(() => {
    tlRef.current?.kill();
    clearTimer(poseTimer);
    setBubble(null);
    gsap.set(bodyRef.current, { rotation: 0, scaleX: 1, scaleY: 1, opacity: 1 });
    gsap.set(shadowRef.current, { opacity: 1, scale: 1 });
    place(homePoint(boxW));
    if (prefersReducedMotion()) {
      setLook("standing");
      return;
    }
    setLook("landing");
    setLandKey((k) => k + 1);
    scheduleRoam(LAND_HANDOFF * 1000 + 2500);
  }, [boxW, place, scheduleRoam]);

  const leave = useCallback(() => {
    clearTimer(roamTimer);
    clearTimer(poseTimer);
    setBubble(null);
    tlRef.current?.kill();
    if (prefersReducedMotion()) {
      onGone?.();
      return;
    }
    setLook("idle");
    const from = { ...posRef.current };
    const p = { t: 0 };
    tlRef.current = gsap
      .timeline({ onComplete: () => onGone?.() })
      .to(bodyRef.current, { scaleX: 1.06, scaleY: 0.9, duration: 0.14 })
      .to(shadowRef.current, { opacity: 0, duration: 0.15 }, "up")
      .to(bodyRef.current, { scaleX: 0.92, scaleY: 1.1, rotation: -6, duration: 0.25 }, "up")
      .to(
        p,
        {
          t: 1,
          duration: 0.7,
          ease: "power2.in",
          onUpdate: () => place({ x: from.x - 40 * p.t, y: from.y - (from.y + h * 1.2) * p.t }),
        },
        "up"
      );
  }, [h, onGone, place]);

  const goAway = useCallback(() => {
    awayRef.current = true;
    setAway(true);
  }, []);

  /** Click: launch up off the top of the screen above the panel, then dive into its header. */
  const flyToPanel = useCallback(() => {
    clearTimer(roamTimer);
    clearTimer(poseTimer);
    setBubble(null);
    tlRef.current?.kill();
    if (prefersReducedMotion()) {
      goAway();
      summonVolty({ open: true });
      return;
    }
    setLook("idle");
    const vw = window.innerWidth;
    const panelW = Math.min(360, vw - 32);
    const to = { x: vw - (vw >= 640 ? 24 : 16) - panelW / 2, y: -24 };
    const from = { ...posRef.current };
    const lean = (Math.sign(to.x - from.x) || 1) * 12;
    const p = { t: 0 };
    tlRef.current = gsap
      .timeline({
        onComplete: () => {
          goAway();
          summonVolty({ open: true, arrive: true });
        },
      })
      .to(bodyRef.current, { scaleX: 1.08, scaleY: 0.88, duration: 0.16, ease: "power2.out" })
      .to(shadowRef.current, { opacity: 0, scale: 0.4, duration: 0.15 }, "up")
      .to(bodyRef.current, { scaleX: 0.9, scaleY: 1.12, rotation: lean, duration: 0.25, ease: "power2.out" }, "up")
      .to(
        p,
        {
          t: 1,
          duration: 0.6,
          ease: "power2.in",
          onUpdate: () => place({ x: from.x + (to.x - from.x) * p.t, y: from.y + (to.y - from.y) * p.t }),
        },
        "up"
      );
  }, [goAway, place]);

  const comeBack = useCallback(() => {
    awayRef.current = false;
    setAway(false);
    land();
  }, [land]);

  // Panel closed: he comes back down from the sky. Opened some other way: step aside.
  const panelOpenRef = useRef(false);
  useEffect(() => {
    const onPanel = (event: Event) => {
      const { open } = (event as CustomEvent<VoltyPanelDetail>).detail;
      panelOpenRef.current = open;
      if (open && !awayRef.current) {
        tlRef.current?.kill();
        clearTimer(poseTimer);
        setBubble(null);
        goAway();
      } else if (!open && awayRef.current) {
        comeBack();
      }
    };
    // Homepage: VOLTY jumped out of the city image, so he lands at the bottom
    // (unless he went into the panel, which brings him back when it closes).
    const onHeroLeft = () => {
      if (awayRef.current && !panelOpenRef.current) {
        comeBack();
      }
    };
    window.addEventListener(VOLTY_PANEL_EVENT, onPanel);
    window.addEventListener(VOLTY_HERO_LEFT_EVENT, onHeroLeft);
    return () => {
      window.removeEventListener(VOLTY_PANEL_EVENT, onPanel);
      window.removeEventListener(VOLTY_HERO_LEFT_EVENT, onHeroLeft);
    };
  }, [goAway, comeBack]);

  useImperativeHandle(ref, () => ({ next, land, leave }), [next, land, leave]);

  // First arrival: land, or on the homepage hero wait for VOLTY to leave the image.
  // Again whenever the figure size changes, unless he is away.
  const landRefFn = useRef(land);
  const firstRef = useRef(true);
  useEffect(() => {
    landRefFn.current = land;
  }, [land]);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const first = firstRef.current;
      firstRef.current = false;
      if (first && waitForHero && !hasHeroLeft()) {
        goAway();
      } else if (!awayRef.current) {
        landRefFn.current();
      }
    });
    return () => window.cancelAnimationFrame(frame);
    // waitForHero only matters on the very first frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [h, goAway]);

  // Page tip: a bubble above his head once he is on screen and idle.
  useEffect(() => {
    if (!say || away || (look !== "idle" && look !== "standing") || bubbleRef.current) {
      return;
    }
    const show = window.setTimeout(() => {
      setBubble({ tip: say, style: bubbleStyle(posRef.current, h, null) });
      clearTimer(poseTimer);
      poseTimer.current = window.setTimeout(toIdle, SAY_MS);
      scheduleRoam(SAY_MS + 3000);
      onSayDone?.();
    }, 600);
    return () => window.clearTimeout(show);
  }, [say, away, look, h, toIdle, scheduleRoam, onSayDone]);

  // Landing clip → idle loop.
  useEffect(() => {
    if (look !== "landing") {
      return;
    }
    if (safari) {
      const t = window.setTimeout(() => setLook("idle"), LAND_HANDOFF * 1000);
      return () => window.clearTimeout(t);
    }
    const video = landRef.current;
    if (!video) {
      return;
    }
    const onEnded = () => {
      const idle = idleRef.current;
      if (idle) {
        idle.currentTime = LAND_HANDOFF;
      }
      setLook("idle");
    };
    video.currentTime = 0;
    video.addEventListener("ended", onEnded);
    video.play().catch(onEnded);
    return () => video.removeEventListener("ended", onEnded);
  }, [look, safari, landKey]);

  // Power pose plays once, then idle. Safari shows the animated WebP for the clip's length.
  useEffect(() => {
    if (look !== "power") {
      powerRef.current?.pause();
      return;
    }
    if (safari) {
      const t = window.setTimeout(toIdle, POWER.ms);
      return () => window.clearTimeout(t);
    }
    const video = powerRef.current;
    if (!video) {
      return;
    }
    video.currentTime = 0;
    video.addEventListener("ended", toIdle);
    video.play().catch(toIdle);
    return () => video.removeEventListener("ended", toIdle);
  }, [look, safari, powerKey, toIdle]);

  // Keep the idle loop playing only while it is on screen.
  useEffect(() => {
    const idle = idleRef.current;
    if (!idle || safari) {
      return;
    }
    if (look === "idle") {
      idle.play().catch(() => setLook("standing"));
    } else if (look !== "landing") {
      idle.pause();
    }
  }, [look, safari]);

  // Pointing mode only (bottom-edge mode ignores scrolling).
  // Follow the reader: when scrolling stops, drop the stale pointer and look for a new spot.
  useEffect(() => {
    if (spots.length === 0) {
      return;
    }
    let t: number | null = null;
    const onScroll = () => {
      if (t !== null) {
        window.clearTimeout(t);
      }
      t = window.setTimeout(() => {
        if (drag.current) {
          return;
        }
        if (bubbleRef.current) {
          toIdle();
        }
        scheduleRoam(900);
      }, 250);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (t !== null) {
        window.clearTimeout(t);
      }
    };
  }, [spots.length, scheduleRoam, toIdle]);

  // Stay inside the viewport on resize.
  useEffect(() => {
    const onResize = () => {
      const height = figureHeight();
      if (height !== h) {
        setH(height);
        return;
      }
      const { x, y } = posRef.current;
      place({ x: clamp(x, boxW / 2, window.innerWidth - boxW / 2), y: clamp(y, h, groundY()) });
      setBubble(null);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [h, boxW, place]);

  useEffect(() => {
    if (autoRoam) {
      scheduleRoam(4000);
    } else {
      clearTimer(roamTimer);
    }
  }, [autoRoam, scheduleRoam]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
      clearTimer(roamTimer);
      clearTimer(poseTimer);
    },
    []
  );

  // Drag him anywhere, like Clippy. A press without movement is a click.
  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, start: { x: e.clientX, y: e.clientY }, origin: { ...posRef.current }, moved: false, lastX: e.clientX };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) {
      return;
    }
    const dx = e.clientX - d.start.x;
    const dy = e.clientY - d.start.y;
    if (!d.moved && Math.hypot(dx, dy) < 6) {
      return;
    }
    if (!d.moved) {
      d.moved = true;
      tlRef.current?.kill();
      clearTimer(roamTimer);
      toIdle();
      gsap.to(shadowRef.current, { opacity: 0, duration: 0.15 });
    }
    place({
      x: clamp(d.origin.x + dx, boxW / 2, window.innerWidth - boxW / 2),
      y: clamp(d.origin.y + dy, h * 0.9, window.innerHeight - 8),
    });
    if (!reduced) {
      gsap.to(bodyRef.current, { rotation: clamp((e.clientX - d.lastX) * 1.2, -16, 16), duration: 0.2, overwrite: "auto" });
    }
    d.lastX = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) {
      return;
    }
    e.currentTarget.releasePointerCapture(e.pointerId);
    suppressClick.current = true;
    if (!reduced) {
      gsap
        .timeline()
        .to(bodyRef.current, { rotation: 0, scaleX: 1.06, scaleY: 0.92, duration: 0.1 })
        .to(bodyRef.current, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "back.out(3)" })
        .to(shadowRef.current, { opacity: 1, duration: 0.2 }, 0)
        .call(powerUp);
    }
    scheduleRoam(12_000);
  };

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    flyToPanel();
  };

  const holdProps = {
    onMouseEnter: () => {
      holdRef.current = true;
      if (bubbleRef.current) {
        clearTimer(poseTimer);
      }
    },
    onMouseLeave: () => {
      holdRef.current = false;
      // Only a pointing tip waits on the hover; the power pose and thinking run to their own end.
      if (bubbleRef.current) {
        clearTimer(poseTimer);
        poseTimer.current = window.setTimeout(toIdle, 4000);
      }
    },
  };

  const pose = look === "landing" || look === "idle" || look === "power" ? null : POSES[look];
  const poseH = h * POSE_SCALE;
  const landH = (boxW * LAND.h) / LAND.w;
  const powerH = (h * POWER.h) / IDLE.h;
  const powerW = (powerH * POWER.w) / POWER.h;
  const videoClass = "pointer-events-none absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 transition-opacity duration-150";

  return (
    <>
      <div ref={rootRef} className={`pointer-events-none fixed top-0 left-0 z-40 ${away ? "invisible" : ""}`} style={{ transform: "translate(-9999px, -9999px)" }}>
        {/* Contact shadow on whatever he is standing on. */}
        <div ref={shadowRef} aria-hidden="true" className="absolute top-[-6px] left-[-34px] h-3 w-[68px] rounded-full bg-[radial-gradient(closest-side,rgb(15_23_42/0.22),transparent)]" />
        <div ref={bodyRef} className="absolute -translate-x-1/2 -translate-y-full" style={{ width: boxW, height: h, transformOrigin: "50% 100%" }}>
          <button
            type="button"
            aria-label={LABEL}
            onClick={onClick}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              drag.current = null;
            }}
            className="pointer-events-auto absolute inset-x-[18%] top-[8%] bottom-0 cursor-grab touch-none rounded-control active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
            {...holdProps}
          />
          {!reduced &&
            (safari ? (
              <>
                {look === "landing" && (
                  <Image key={landKey} src="/images/volty/volty-sky-landing.webp" alt="" width={480} height={754} unoptimized priority className={videoClass} style={{ width: boxW, height: landH }} />
                )}
                <Image
                  src="/images/volty/volty-idle-480.webp"
                  alt=""
                  width={480}
                  height={514}
                  unoptimized
                  className={videoClass}
                  style={{ width: boxW, height: h, opacity: look === "idle" ? 1 : 0 }}
                />
                {look === "power" && (
                  <Image key={powerKey} src="/images/volty/volty-power-pose.webp" alt="" width={420} height={452} unoptimized className={videoClass} style={{ width: powerW, height: powerH }} />
                )}
              </>
            ) : (
              <>
                <video
                  ref={landRef}
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className={videoClass}
                  style={{ width: boxW, height: landH, opacity: look === "landing" ? 1 : 0 }}
                >
                  <source src="/videos/volty/volty-sky-landing.webm" type="video/webm" />
                </video>
                <video ref={idleRef} muted playsInline loop preload="auto" aria-hidden="true" className={videoClass} style={{ width: boxW, height: h, opacity: look === "idle" ? 1 : 0 }}>
                  <source src="/videos/volty/volty-idle.webm" type="video/webm" />
                </video>
                <video
                  ref={powerRef}
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className={videoClass}
                  style={{ width: powerW, height: powerH, opacity: look === "power" ? 1 : 0 }}
                >
                  <source src="/videos/volty/volty-power-pose.webm" type="video/webm" />
                </video>
              </>
            ))}
          {pose && (
            <Image
              key={look}
              src={pose.src}
              alt=""
              width={pose.w}
              height={pose.h}
              sizes={`${Math.round((poseH * pose.w) / pose.h)}px`}
              draggable={false}
              className="pointer-events-none absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 select-none drop-shadow-[0_10px_14px_rgb(15_23_42/0.14)] transition-[opacity,scale] duration-200 ease-out starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
              style={{ height: poseH, width: "auto" }}
            />
          )}
        </div>
      </div>

      <div aria-live="polite">
        {bubble && (
          <div className="fixed z-40" style={bubble.style} {...holdProps}>
            <VoltyBubble tip={bubble.tip} onDismiss={toIdle} onOpenPanel={flyToPanel} />
          </div>
        )}
      </div>
    </>
  );
}
