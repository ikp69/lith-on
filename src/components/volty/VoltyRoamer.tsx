"use client";

import Image from "next/image";
import { type CSSProperties, type Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { gsap } from "@/animations/gsap-register";
import { prefersReducedMotion } from "@/components/motion/motion-env";
import { VoltyBubble, type VoltyBubbleTail } from "./VoltyBubble";
import {
  hasHeroLeft,
  summonVolty,
  VOLTY_HERO_LEFT_EVENT,
  VOLTY_PANEL_EVENT,
  type VoltyHeroExit,
  type VoltyHeroLeftDetail,
  type VoltyPanelDetail,
} from "./volty-events";
import { preloadChat } from "./volty-chat";
import { isSafari, LAND_HANDOFF } from "./volty-media";
import { onPageVoltiesChange, pageVoltyElement, pickPageVolty, showPageVolty } from "./volty-stage";
import { hasPowered, markPowered } from "./volty-storage";
import { HOME_CHOICE_TIP, type VoltyTip } from "./volty-script";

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
  /**
   * Stand still at the bottom-right corner (owner, 8 Dec 2026): no wandering, no hops to
   * page poses or out of the homepage hero, no sky landing, no dragging. He fades in and out
   * in place; a click still opens the panel.
   */
  stationary?: boolean;
  /**
   * Stay where he stands (owner, 17 Dec 2026): bottom right, or wherever the visitor last
   * dropped him. No hops onto page poses or off them; while a pose is on screen he fades out
   * in place and fades back in at the same spot. Dragging still works.
   */
  stayPut?: boolean;
  /**
   * Phones and tablets, every page (owner, 30 Dec 2026): he rests small and upright, tucked into
   * the bottom-right corner. A tap opens the chat straight away; he grows to his
   * usual size only to say a tip, and shrinks back after a few idle seconds.
   * Use with `stationary`; unlike plain stationary, he still hops onto page poses and back.
   */
  peek?: boolean;
  onGone?: () => void;
  ref?: Ref<VoltyRoamerHandle>;
};

type Look = "landing" | "idle" | "flight" | "power" | "point-left" | "point-right" | "thinking" | "standing";
type Point = { x: number; y: number };
type BubbleState = { tip: VoltyTip; style: CSSProperties; tail: VoltyBubbleTail };

// Source canvases (data-sources/VOLTY/VOLTY-web-assets). Landing and idle share a width and
// bottom edge. "idle" is the hands-on-hips stance (owner, 8 Dec 2026: volty-stance-loop, made
// from VOLTY-hero-stance.mp4, eased forward and back like a pendulum so it loops without a jump), drawn
// on the same 840×900 canvas with the same head, feet and face centre as the old fist-raise loop.
// The landing crossfades into it. "flight" is the old fist-raise loop, kept only for the hop out
// of the homepage hero, which starts on the hero's exact frame of that clip.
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
// Where his figure sits inside the idle clip's 840×900 canvas (alpha bounds across the loop),
// and where heads sit in the page pose cut-outs. The hand-off lines up heads and body centres.
const IDLE_FIGURE_TOP = 64 / 900;
const IDLE_FIGURE_CX = 456 / 840;
const POSE_FIGURE_TOP = 0.05;
/**
 * Hand-back from a page pose: an arcing hop from the perch to his bottom-right corner.
 * Duration and arc height grow with the distance, within these bounds.
 */
const HOP_HOME_MIN_S = 0.7;
const HOP_HOME_MAX_S = 1.1;
const HOP_HOME_MAX_ARC = 140;
/** The pointing hand sits about 30% down from the top of the pose. */
const HAND_FROM_TOP = 0.3;
const HEADER_CLEARANCE = 96;
/** Space kept clear at the right edge while he wanders or points (demos only). */
const DOCK_CLEARANCE = 40;
/**
 * His home spot: the gap from the right edge to his canvas (owner, 30 Dec 2026: tight to the corner).
 * Negative because the canvas has empty margins; his body stands about 25px from the edge.
 */
const HOME_INSET = -12;
/** How often his corner spot is checked against the bottom bar (it can change while he is mid-hop). */
const SPOT_MS = 500;
const EDGE = 16;
const BUBBLE_W = 300;
/** Space between the bubble and his head, room for the tail. */
const BUBBLE_GAP = 16;
const POINT_MS = 9000;
const THINK_MS = 2400;

const NO_SPOTS: RoamSpot[] = [];
const SAY_MS = 9000;

const LABEL = "VOLTY, Lith-On's energy guide. Chat with Lith-On";
/** Peek: how long he stays grown after a tip before tucking back to the edge. */
const PEEK_GROWN_MS = 5000;
/** Peek: his resting size in the corner. */
const PEEK_SCALE = 0.62;
/** Peek: how far right the small figure sits from his usual spot, so its canvas touches the right edge. */
const peekShiftFor = (boxW: number) => HOME_INSET + boxW / 2 - (boxW * PEEK_SCALE) / 2;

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

/** A page hero marked data-volty-hero (the homepage city hero) is still on screen: tips wait until it has scrolled past. */
function heroOnScreen() {
  for (const el of document.querySelectorAll("[data-volty-hero]")) {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && r.bottom > HEADER_CLEARANCE && r.top < window.innerHeight) {
      return true;
    }
  }
  return false;
}

/** Where his feet rest: the bottom edge, 76px up while a mobile bottom bar (html[data-quote-bar]) shows. */
function groundY() {
  const lifted = document.documentElement.hasAttribute("data-quote-bar") && window.innerWidth < 1024;
  return window.innerHeight - 8 - (lifted ? 76 : 0);
}

function homePoint(boxW: number): Point {
  return { x: document.documentElement.clientWidth - HOME_INSET - boxW / 2, y: groundY() };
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

/**
 * Bubble above his head, or beside him (away from the target) when there is no room above,
 * with its tail pointing at his head. `side` is set while he points at something (a cut-out
 * pose); null while he idles (the idle clip, whose head sits higher and slightly right).
 */
function bubbleStyle(at: Point, h: number, side: "left" | "right" | null): Omit<BubbleState, "tip"> {
  const vw = window.innerWidth;
  const bw = Math.min(BUBBLE_W, vw - 2 * EDGE);
  const top = side ? at.y - h * POSE_SCALE : at.y - h * (1 - IDLE_FIGURE_TOP);
  const headX = side ? at.x : at.x + (IDLE_FIGURE_CX - 0.5) * ((h * IDLE.w) / IDLE.h);
  if (top > 220 || !side) {
    const left = clamp(headX - bw / 2, EDGE, vw - bw - EDGE);
    return {
      style: { left, bottom: window.innerHeight - top + BUBBLE_GAP },
      tail: { edge: "bottom", at: clamp(headX - left, 28, bw - 28) },
    };
  }
  const poseHalf = (h * POSE_SCALE * POSES["point-left"].w) / POSES["point-left"].h / 2;
  const left = side === "right" ? at.x + poseHalf + BUBBLE_GAP : at.x - poseHalf - bw - BUBBLE_GAP;
  return {
    style: { left: clamp(left, EDGE, vw - bw - EDGE), top: clamp(top, HEADER_CLEARANCE, window.innerHeight - 200) },
    tail: { edge: side === "right" ? "left" : "right", at: 30 },
  };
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
export function VoltyRoamer({ spots = NO_SPOTS, autoRoam = true, stationary = false, stayPut = false, peek = false, waitForHero = false, say = null, onSayDone, onGone, ref }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const landRef = useRef<HTMLVideoElement>(null);
  const idleRef = useRef<HTMLVideoElement>(null);
  const flightRef = useRef<HTMLVideoElement>(null);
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
  /** Peek mode: grown to his usual size (saying a tip). */
  const [grown, setGrown] = useState(false);
  const [powerKey, setPowerKey] = useState(0);
  /**
   * The roaming figure is off screen: inside the open panel, waiting for the homepage
   * hero, or handed over to a page pose (one VOLTY on screen, volty-stage.ts).
   */
  const [away, setAway] = useState(true);
  const hereRef = useRef(false);
  /** The visitor dropped him somewhere: leave him there until he next returns to his corner. */
  const droppedRef = useRef(false);
  /** Mid-flight to the panel or to a page pose; the stage is settled again when it ends. */
  const busyRef = useRef(false);
  const panelOpenRef = useRef(false);
  const heroWaitRef = useRef(false);
  /** The page pose that holds the screen. */
  const pageRef = useRef<string | null>(null);
  const bubbleRef = useRef<BubbleState | null>(null);
  useEffect(() => {
    bubbleRef.current = bubble;
  }, [bubble]);

  const boxW = (h * IDLE.w) / IDLE.h;
  const stationaryRef = useRef(stationary);
  useEffect(() => {
    stationaryRef.current = stationary;
  }, [stationary]);
  const stayPutRef = useRef(stayPut);
  useEffect(() => {
    stayPutRef.current = stayPut;
  }, [stayPut]);
  const peekRef = useRef(peek);
  useEffect(() => {
    peekRef.current = peek;
  }, [peek]);
  // Peek: he is drawn inside a wrapper shifted right and scaled to PEEK_SCALE (peekStyle). Hops to and
  // from page poses work in his own coordinates, so they divide sizes by `k` and offsets by `off`.
  const peeking = peek && !grown;
  const peekK = peeking ? PEEK_SCALE : 1;
  const peekOff = peeking ? peekShiftFor(boxW) : 0;
  /** stayPut: where the visitor last dropped him (null: the bottom-right corner). */
  const restRef = useRef<Point | null>(null);
  /** stayPut: he has landed once this visit, so later arrivals fade in where he rests. */
  const landedRef = useRef(false);

  const clearTimer = (timer: { current: number | null }) => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const place = useCallback((p: Point) => {
    posRef.current = p;
    // A timeline can still tick for a frame after he unmounts (the companion remounts him when
    // the phone layout switches on): skip the write instead of tweening a null target.
    if (rootRef.current) {
      gsap.set(rootRef.current, { x: p.x, y: p.y });
    }
  }, []);

  // Unmounting: stop any hop or flight so its callbacks never reach the detached figure.
  useEffect(
    () => () => {
      tlRef.current?.kill();
      tlRef.current = null;
    },
    []
  );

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
    if (prefersReducedMotion() || busyRef.current || !hereRef.current) {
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
        setBubble({ tip: spot.tip, ...bubbleStyle(stand.at, h, stand.side) });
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
        if (holdRef.current || drag.current || !hereRef.current || busyRef.current || document.hidden) {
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
    if (!(bodyRef.current && shadowRef.current)) {
      return;
    }
    clearTimer(poseTimer);
    setBubble(null);
    gsap.set(bodyRef.current, { rotation: 0, scaleX: 1, scaleY: 1, opacity: 1 });
    gsap.set(shadowRef.current, { opacity: 1, scale: 1 });
    const rest = stayPut ? restRef.current : null;
    droppedRef.current = rest !== null;
    place(
      rest
        ? { x: clamp(rest.x, boxW / 2, window.innerWidth - boxW / 2), y: clamp(rest.y, h * 0.9, window.innerHeight - 8) }
        : homePoint(boxW)
    );
    const again = stayPut && landedRef.current;
    landedRef.current = true;
    if (prefersReducedMotion()) {
      setLook("standing");
      return;
    }
    // Stationary, or stayPut after his first landing: fade in where he stands instead of dropping from the sky.
    if (stationary || again) {
      setLook("idle");
      tlRef.current = gsap.timeline().fromTo(bodyRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" });
      return;
    }
    setLook("landing");
    setLandKey((k) => k + 1);
    scheduleRoam(LAND_HANDOFF * 1000 + 2500);
  }, [boxW, h, place, scheduleRoam, stationary, stayPut]);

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
    hereRef.current = false;
    setAway(true);
  }, []);

  /** Clear any flight in progress and put the body back to its resting shape. */
  const stopFlight = useCallback(() => {
    tlRef.current?.kill();
    busyRef.current = false;
    gsap.set(bodyRef.current, { rotation: 0, scaleX: 1, scaleY: 1, opacity: 1 });
  }, []);

  /** Click: launch up off the top of the screen above the panel, then dive into its header. */
  const flyToPanel = useCallback(() => {
    // The chat widget loads during his flight, so it is ready when he arrives.
    preloadChat();
    clearTimer(roamTimer);
    clearTimer(poseTimer);
    setBubble(null);
    stopFlight();
    if (prefersReducedMotion() || stationary) {
      goAway();
      summonVolty({ open: true, chat: true });
      return;
    }
    busyRef.current = true;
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
          busyRef.current = false;
          goAway();
          summonVolty({ open: true, arrive: true, chat: true });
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
  }, [goAway, place, stopFlight, stationary]);

  const comeBack = useCallback(() => {
    hereRef.current = true;
    setAway(false);
    land();
  }, [land]);

  const settleRef = useRef<() => void>(() => undefined);

  /**
   * How to stand on a page pose: his scale at its size, and where his feet go so his
   * head and body centre land on the pose's, so a cross-fade reads as one figure.
   * feet() is measured live, so it follows the pose while the page scrolls.
   */
  const alignTo = useCallback(
    (el: Element) => {
      // The idle clip has headroom; POSE_SCALE maps his drawn height onto a tight cut-out.
      const size = clamp(el.getBoundingClientRect().height / (h * POSE_SCALE), 0.4, 1.4);
      const boxH = h * size;
      const poseCx = Number((el as HTMLElement).dataset.voltyCx ?? 0.5);
      const feet = (): Point => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width * poseCx - (IDLE_FIGURE_CX - 0.5) * boxW * size,
          y: r.top + r.height * POSE_FIGURE_TOP + boxH * (1 - IDLE_FIGURE_TOP),
        };
      };
      return { size, boxH, feet };
    },
    [h, boxW]
  );

  /**
   * A page pose came on screen: hop toward it, shrinking to its size, and fade out
   * as it fades in, so it reads as VOLTY moving there. The pose is tracked while he
   * flies, so scrolling mid-hop still lands him on it.
   */
  const handOff = useCallback(
    (id: string, el: Element) => {
      clearTimer(roamTimer);
      clearTimer(poseTimer);
      setBubble(null);
      stopFlight();
      const finish = () => {
        busyRef.current = false;
        pageRef.current = id;
        // Stay faded out: "invisible" only applies on the next render, so resetting opacity here
        // flashed him back for a frame. land() / slideFrom() restore his shape when he returns.
        goAway();
        // Peek: tuck back to the small size while he is off screen, so he returns from the pose to the corner.
        setGrown(false);
        settleRef.current();
      };
      const body = bodyRef.current;
      if (prefersReducedMotion() || !body) {
        showPageVolty(id);
        finish();
        return;
      }
      busyRef.current = true;
      setLook("idle");
      const { size, feet } = alignTo(el);
      const from = { ...posRef.current };
      // Where his feet go, in his own coordinates (peek: undo the wrapper's shift).
      const target = (): Point => {
        const f = feet();
        return { x: f.x - peekOff, y: f.y };
      };
      const start = target();
      const dist = Math.hypot(start.x - from.x, start.y - from.y);
      const dur = clamp(dist / 1000, 0.7, 1.3);
      const arc = Math.min(200, 80 + dist * 0.2);
      const lean = (Math.sign(start.x - from.x) || 1) * 9;
      const p = { t: 0 };
      tlRef.current = gsap
        .timeline({ onComplete: finish })
        .to(body, { scaleX: 1.06, scaleY: 0.9, duration: 0.14, ease: "power2.out" })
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
              const to = target();
              place({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t - arc * 4 * t * (1 - t) });
            },
          },
          "launch"
        )
        // Settle at full size before the fade, so nothing is still moving while the two overlap.
        .to(body, { scaleX: size / peekK, scaleY: size / peekK, rotation: 0, duration: dur * 0.55, ease: "sine.inOut" }, `launch+=${dur * 0.3}`)
        // Short cross-fade as he arrives, over the same spot, so it reads as one VOLTY sitting down.
        .call(() => showPageVolty(id), [], `launch+=${dur * 0.88}`)
        .to(body, { opacity: 0, duration: 0.22, ease: "power1.inOut" }, `launch+=${dur * 0.9}`);
    },
    [alignTo, goAway, place, stopFlight, peekK, peekOff]
  );

  /**
   * The page pose is scrolling away: the reverse of handOff. He fades in over the pose
   * in the same spot as it fades out, then hops off it in an arc back to his bottom-right
   * corner, growing back to his own size, and lands with a squash. Returns false when the pose
   * is already fully below the screen; the caller then uses the sky landing instead.
   */
  const slideFrom = useCallback(
    (el: Element) => {
      const body = bodyRef.current;
      const { size, boxH, feet: poseFeet } = alignTo(el);
      // In his own coordinates (peek: undo the wrapper's shift; sizes below divide by peekK).
      const feet = (): Point => {
        const f = poseFeet();
        return { x: f.x - peekOff, y: f.y };
      };
      const start = feet();
      if (prefersReducedMotion() || !body || start.y - boxH > window.innerHeight) {
        return false;
      }
      clearTimer(roamTimer);
      clearTimer(poseTimer);
      tlRef.current?.kill();
      busyRef.current = true;
      droppedRef.current = false;
      pageRef.current = null;
      hereRef.current = true;
      setAway(false);
      setBubble(null);
      setLook("idle");
      gsap.set(body, { rotation: 0, scaleX: size / peekK, scaleY: size / peekK, opacity: 0 });
      gsap.set(shadowRef.current, { opacity: 0, scale: 0.4 });
      place(start);
      const p = { t: 0 };
      // Where the hop starts and ends, re-measured as he crouches (the page may have scrolled during the cross-fade).
      const home = homePoint(boxW);
      const dist = Math.hypot(home.x - start.x, home.y - start.y);
      const hopS = clamp(dist / 1100, HOP_HOME_MIN_S, HOP_HOME_MAX_S);
      const lean = (Math.sign(home.x - start.x) || 1) * 8;
      const fall = { from: start, to: home, arc: 0 };
      tlRef.current = gsap
        .timeline({
          onComplete: () => {
            busyRef.current = false;
            toIdle();
            scheduleRoam(6000);
            settleRef.current();
          },
        })
        // Cross-fade in place while crouching, following the pose as the page scrolls; the fade
        // overlaps the start of the drop so a fast scroll doesn't carry the spot away first.
        .to(body, { opacity: 1, duration: 0.2, ease: "power1.out" }, 0)
        .call(() => showPageVolty(null), [], 0.02)
        .to(body, { scaleX: (size * 1.05) / peekK, scaleY: (size * 0.92) / peekK, duration: 0.12, ease: "power2.out", onUpdate: () => place(feet()) }, 0)
        // Then an arcing hop off the perch, over to his corner (owner, 17 Dec 2026).
        .call(
          () => {
            const from = { ...posRef.current };
            fall.from = from;
            fall.to = homePoint(boxW);
            // As high as the distance calls for, but never up under the header.
            const room = from.y - boxH - HEADER_CLEARANCE;
            fall.arc = clamp(Math.min(HOP_HOME_MAX_ARC, 50 + Math.hypot(fall.to.x - from.x, fall.to.y - from.y) * 0.15), 0, room);
          },
          [],
          0.12
        )
        .addLabel("drop", 0.12)
        .to(
          p,
          {
            t: 1,
            duration: hopS,
            ease: "power1.inOut",
            onUpdate: () => {
              const t = p.t;
              place({
                x: fall.from.x + (fall.to.x - fall.from.x) * t,
                y: fall.from.y + (fall.to.y - fall.from.y) * t - fall.arc * 4 * t * (1 - t),
              });
            },
          },
          "drop"
        )
        // Grow back to his own size on the way, leaning into the hop and straightening before he lands.
        .to(body, { scaleX: 1, scaleY: 1, duration: hopS * 0.7, ease: "sine.inOut" }, "drop")
        .to(body, { rotation: lean, duration: hopS * 0.3, ease: "power2.out" }, "drop")
        .to(body, { rotation: 0, duration: hopS * 0.35, ease: "sine.inOut" }, `drop+=${hopS * 0.6}`)
        .to(shadowRef.current, { opacity: 1, scale: 1, duration: 0.2 }, `drop+=${hopS - 0.12}`)
        // Landing squash, as his feet touch the ground.
        .to(body, { scaleX: 1.07, scaleY: 0.9, duration: 0.09, ease: "power2.in" }, `drop+=${hopS - 0.05}`)
        .to(body, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "back.out(3)" }, `drop+=${hopS + 0.04}`);
      return true;
    },
    [alignTo, boxW, place, scheduleRoam, toIdle, peekK, peekOff]
  );

  /**
   * Homepage hero: he was standing on the city plaza when the visitor scrolled on. Start
   * exactly where the hero's VOLTY stands, at its size and idle frame, then hop in an arc
   * down to his corner, growing to his own size, and land with a squash.
   * His idle video needs a moment to seek to the hero's frame; until it has, he stays
   * invisible and follows the hero's spot, and the hero stays on screen (release()).
   */
  const hopFromHero = useCallback(
    (from: VoltyHeroExit) => {
      const body = bodyRef.current;
      const first = from.measure();
      if (prefersReducedMotion() || !body || !first) {
        return false;
      }
      clearTimer(roamTimer);
      clearTimer(poseTimer);
      tlRef.current?.kill();
      busyRef.current = true;
      droppedRef.current = false;
      hereRef.current = true;
      setAway(false);
      setBubble(null);
      setLook("flight");
      const size = clamp(first.height / h, 0.4, 2);
      const start = { x: first.feetX, y: first.feetY };
      const follow = () => {
        const m = from.measure();
        if (m) {
          start.x = m.feetX;
          start.y = m.feetY;
        }
        place(start);
      };
      gsap.set(body, { rotation: 0, scaleX: size, scaleY: size, opacity: 0 });
      gsap.set(shadowRef.current, { opacity: 0, scale: 0.4 });
      place(start);
      const to = homePoint(boxW);
      const dist = Math.hypot(to.x - start.x, to.y - start.y);
      const dur = clamp(dist / 900, 0.8, 1.3);
      const arc = Math.min(160, 60 + dist * 0.2);
      const lean = (Math.sign(to.x - start.x) || 1) * 9;
      const p = { t: 0 };
      const tl = gsap
        .timeline({
          paused: true,
          onComplete: () => {
            busyRef.current = false;
            toIdle();
            scheduleRoam(6000);
            settleRef.current();
          },
        })
        .to(body, { scaleX: size * 1.06, scaleY: size * 0.9, duration: 0.14, ease: "power2.out" })
        .to(body, { scaleX: size * 0.96, scaleY: size * 1.05, rotation: lean, duration: 0.2, ease: "power2.out" }, "launch")
        .to(
          p,
          {
            t: 1,
            duration: dur,
            ease: "power1.inOut",
            onUpdate: () => {
              const t = p.t;
              place({ x: start.x + (to.x - start.x) * t, y: start.y + (to.y - start.y) * t - arc * 4 * t * (1 - t) });
            },
          },
          "launch"
        )
        .to(body, { rotation: 0, scaleX: 1, scaleY: 1, duration: dur * 0.6, ease: "sine.inOut" }, `launch+=${dur * 0.35}`)
        .to(shadowRef.current, { opacity: 1, scale: 1, duration: 0.2 }, `launch+=${dur - 0.1}`)
        .to(body, { scaleX: 1.07, scaleY: 0.9, duration: 0.09, ease: "power2.in" }, `launch+=${dur}`)
        .to(body, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "back.out(3)" }, `launch+=${dur + 0.09}`);
      tlRef.current = tl;

      // Swap once his video shows the hero's frame (seeks can take a few hundred ms).
      let done = false;
      let frame = 0;
      const track = () => {
        follow();
        frame = window.requestAnimationFrame(track);
      };
      const go = () => {
        if (done) {
          return;
        }
        done = true;
        window.cancelAnimationFrame(frame);
        from.release();
        // Stopped meanwhile (panel opened, dragged): the hero still hands over, nothing plays.
        if (tlRef.current !== tl) {
          return;
        }
        follow();
        gsap.set(body, { opacity: 1 });
        tl.play();
      };
      const flight = flightRef.current;
      if (flight && !safari) {
        flight.addEventListener("seeked", go, { once: true });
        flight.currentTime = from.idleTime;
        window.setTimeout(go, 500);
        track();
      } else {
        go();
      }
      return true;
    },
    [boxW, h, place, safari, scheduleRoam, toIdle]
  );

  /**
   * Decide who is on screen: the roaming VOLTY, a page pose, or neither (panel open,
   * homepage hero still holding him). Runs whenever any of those change.
   */
  const settle = useCallback(() => {
    if (drag.current || busyRef.current) {
      return;
    }
    const target = pickPageVolty(pageRef.current);
    const blocked = panelOpenRef.current || heroWaitRef.current;
    // Stationary or stayPut: no hop onto a page pose or slide off it; he just steps aside while it shows.
    // Peek (phones and tablets) is stationary but still hops onto poses and back (owner, 17 Dec 2026).
    const holdStill = (stationaryRef.current && !peekRef.current) || stayPutRef.current;
    if (target !== pageRef.current && holdStill) {
      pageRef.current = target;
    } else if (target !== pageRef.current) {
      const el = target ? pageVoltyElement(target) : null;
      if (target && el && hereRef.current && !blocked) {
        handOff(target, el);
        return;
      }
      // The pose he was sitting as is scrolling away: slide down from its spot, not from the sky.
      const prevEl = pageRef.current ? pageVoltyElement(pageRef.current) : null;
      if (!target && prevEl && !hereRef.current && !blocked && slideFrom(prevEl)) {
        return;
      }
      pageRef.current = target;
    }
    // Also restores the claim after a route change remounts a pose under the same id.
    showPageVolty(pageRef.current);
    const belongsHere = !(blocked || pageRef.current);
    if (belongsHere && !hereRef.current) {
      comeBack();
    } else if (!belongsHere && hereRef.current) {
      clearTimer(poseTimer);
      setBubble(null);
      stopFlight();
      goAway();
    }
  }, [handOff, slideFrom, comeBack, goAway, stopFlight]);

  const hopFromHeroRef = useRef(hopFromHero);
  useEffect(() => {
    settleRef.current = settle;
    hopFromHeroRef.current = hopFromHero;
  }, [settle, hopFromHero]);

  // Panel opened or closed, the homepage hero let him go, or a page pose scrolled in or out.
  useEffect(() => {
    const onPanel = (event: Event) => {
      panelOpenRef.current = (event as CustomEvent<VoltyPanelDetail>).detail.open;
      // Opened some other way mid-hop: drop the hop, he steps aside.
      if (panelOpenRef.current && busyRef.current && hereRef.current) {
        stopFlight();
      }
      settleRef.current();
    };
    const onHeroLeft = (event: Event) => {
      heroWaitRef.current = false;
      const from = (event as CustomEvent<VoltyHeroLeftDetail>).detail?.from;
      const free = !(panelOpenRef.current || hereRef.current || busyRef.current || drag.current || pageRef.current);
      // Standing on the plaza: hop down from there instead of landing from the sky.
      if (from && free && !stationaryRef.current && !pickPageVolty(null) && hopFromHeroRef.current(from)) {
        return;
      }
      from?.release();
      settleRef.current();
    };
    // Short wait before moving onto a pose, so a fast scroll past one doesn't send him back and forth.
    // Leaving one reacts at once, so he can slide down from its spot while it is still on screen.
    let t: number | null = null;
    const onStage = () => {
      if (t !== null) {
        window.clearTimeout(t);
        t = null;
      }
      const leaving = pageRef.current !== null && pickPageVolty(pageRef.current) !== pageRef.current;
      if (leaving) {
        settleRef.current();
        return;
      }
      t = window.setTimeout(() => settleRef.current(), 200);
    };
    const offStage = onPageVoltiesChange(onStage);
    window.addEventListener(VOLTY_PANEL_EVENT, onPanel);
    window.addEventListener(VOLTY_HERO_LEFT_EVENT, onHeroLeft);
    window.addEventListener("resize", onStage);
    return () => {
      offStage();
      window.removeEventListener(VOLTY_PANEL_EVENT, onPanel);
      window.removeEventListener(VOLTY_HERO_LEFT_EVENT, onHeroLeft);
      window.removeEventListener("resize", onStage);
      if (t !== null) {
        window.clearTimeout(t);
      }
      // Leaving the page: give the screen back, no pose stays claimed.
      showPageVolty(null);
    };
  }, [stopFlight]);

  useImperativeHandle(ref, () => ({ next, land, leave }), [next, land, leave]);

  // First arrival: land, unless the homepage hero holds him or a page pose already has the screen.
  // Again whenever the figure size changes, if he is on screen.
  const landRefFn = useRef(land);
  const firstRef = useRef(true);
  useEffect(() => {
    landRefFn.current = land;
  }, [land]);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (firstRef.current) {
        firstRef.current = false;
        heroWaitRef.current = waitForHero && !hasHeroLeft();
        settleRef.current();
      } else if (hereRef.current && !busyRef.current) {
        landRefFn.current();
      }
    });
    return () => window.cancelAnimationFrame(frame);
    // waitForHero only matters on the very first frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [h]);

  // Page tip: a bubble above his head once he is on screen and idle.
  useEffect(() => {
    if (!say || away || (look !== "idle" && look !== "standing") || bubbleRef.current) {
      return;
    }
    let show = 0;
    const tryShow = () => {
      // Mid-hop (from the hero, off a page pose or wandering): wait until he has landed.
      // Homepage: wait until the hero has scrolled off the screen.
      if (busyRef.current || tlRef.current?.isActive() || heroOnScreen()) {
        show = window.setTimeout(tryShow, 300);
        return;
      }
      if (peek) {
        setGrown(true);
      }
      setBubble({ tip: say, ...bubbleStyle(posRef.current, h, null) });
      clearTimer(poseTimer);
      poseTimer.current = window.setTimeout(toIdle, SAY_MS);
      scheduleRoam(SAY_MS + 3000);
      onSayDone?.();
    };
    show = window.setTimeout(tryShow, 600);
    return () => window.clearTimeout(show);
  }, [say, away, look, h, toIdle, scheduleRoam, onSayDone, peek]);

  // Peek: tuck back to the edge a few seconds after the last tap or tip.
  useEffect(() => {
    if (!(peek && grown) || bubble) {
      return;
    }
    // Not mid-hop: the wrapper's resize would pull him off his arc (handOff tucks him back once he is off screen).
    const t = window.setTimeout(() => {
      if (!busyRef.current) {
        setGrown(false);
      }
    }, PEEK_GROWN_MS);
    return () => window.clearTimeout(t);
  }, [peek, grown, bubble]);

  /**
   * Standing in his corner, on every page (owner, 30 Dec 2026): he follows a bottom bar
   * (html[data-quote-bar]) up and down, and otherwise stays put and visible while the page scrolls.
   * Not while he is held, mid-hop, wandering, or standing where the visitor dropped him.
   */
  useEffect(() => {
    if (autoRoam) {
      return;
    }
    const check = () => {
      if (document.hidden || !rootRef.current || !hereRef.current || busyRef.current || drag.current || droppedRef.current) {
        return;
      }
      const home = homePoint(boxW);
      if (Math.hypot(home.x - posRef.current.x, home.y - posRef.current.y) > 1) {
        posRef.current = home;
        gsap.to(rootRef.current, { ...home, duration: prefersReducedMotion() ? 0 : 0.25, ease: "power2.out", overwrite: "auto" });
      }
    };
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-quote-bar"] });
    const timer = window.setInterval(check, SPOT_MS);
    return () => {
      mo.disconnect();
      window.clearInterval(timer);
    };
  }, [autoRoam, boxW]);

  // Landing clip → stance loop (a 300 ms crossfade; the landing ends in the old fist-raise pose).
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
        idle.currentTime = 0;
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
    const flight = flightRef.current;
    if (look === "flight") {
      flight?.play().catch(() => null);
    } else {
      flight?.pause();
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
      if (!(autoRoam || droppedRef.current || busyRef.current)) {
        place(homePoint(boxW));
        setBubble(null);
        return;
      }
      const { x, y } = posRef.current;
      place({ x: clamp(x, boxW / 2, window.innerWidth - boxW / 2), y: clamp(y, h, groundY()) });
      setBubble(null);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [h, boxW, place, autoRoam]);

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
    if (e.button !== 0 || stationary) {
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
      // Grabbed mid-hop toward a page pose: cancel the hand-off; the drop decides again.
      stopFlight();
      showPageVolty(pageRef.current);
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
    restRef.current = { ...posRef.current };
    droppedRef.current = true;
    if (!reduced) {
      gsap
        .timeline()
        .to(bodyRef.current, { rotation: 0, scaleX: 1.06, scaleY: 0.92, duration: 0.1 })
        .to(bodyRef.current, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "back.out(3)" })
        .to(shadowRef.current, { opacity: 1, duration: 0.2 }, 0)
        // A page pose on screen takes over now (powerUp then skips); otherwise the fist raise,
        // only on the first drop of the visit (owner, 8 Dec 2026). Later drops go straight to the stance.
        .call(() => {
          settleRef.current();
          if (!hasPowered()) {
            markPowered();
            powerUp();
          }
        });
    } else {
      settleRef.current();
    }
    scheduleRoam(12_000);
  };

  const onClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    // Peek (phones) too: one tap opens the chat straight away (owner, 17 Dec 2026).
    flyToPanel();
  };

  // Pivot at his feet: shrink and slide right, so his small figure stands tight in the corner.
  const peekStyle: CSSProperties = {
    transform: peeking ? `translate(${peekOff}px, 0) scale(${PEEK_SCALE})` : "none",
    transformOrigin: "0 0",
    transition: reduced ? undefined : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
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

  const pose = look === "landing" || look === "idle" || look === "flight" || look === "power" ? null : POSES[look];
  const poseH = h * POSE_SCALE;
  const landH = (boxW * LAND.h) / LAND.w;
  const powerH = (h * POWER.h) / IDLE.h;
  const powerW = (powerH * POWER.w) / POWER.h;
  const videoClass = "pointer-events-none absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 transition-opacity duration-300";

  return (
    <>
      <div ref={rootRef} className={`pointer-events-none fixed top-0 left-0 z-40 ${away ? "invisible" : ""}`} style={{ transform: "translate(-9999px, -9999px)" }}>
        <div className="absolute top-0 left-0" style={peekStyle}>
        {/* Contact shadow on whatever he is standing on. */}
        <div ref={shadowRef} aria-hidden="true" className="absolute top-[-6px] left-[-34px] h-3 w-[68px] rounded-full bg-[radial-gradient(closest-side,rgb(15_23_42/0.22),transparent)]" />
        <div ref={bodyRef} className="absolute -translate-x-1/2 -translate-y-full" style={{ width: boxW, height: h, transformOrigin: "50% 100%" }}>
          <button
            type="button"
            aria-label={LABEL}
            data-volty-button=""
            onClick={onClick}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              drag.current = null;
              settleRef.current();
            }}
            className={`pointer-events-auto absolute inset-x-[18%] top-[8%] bottom-0 rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue ${stationary ? "cursor-pointer" : "cursor-grab touch-none active:cursor-grabbing"}`}
            {...holdProps}
          />
          {!reduced &&
            (safari ? (
              <>
                {look === "landing" && (
                  <Image key={landKey} src="/images/volty/volty-sky-landing.webp" alt="" width={480} height={754} unoptimized priority className={videoClass} style={{ width: boxW, height: landH }} />
                )}
                <Image
                  src="/images/volty/volty-stance-loop-480.webp"
                  alt=""
                  width={480}
                  height={514}
                  unoptimized
                  className={videoClass}
                  style={{ width: boxW, height: h, opacity: look === "idle" ? 1 : 0 }}
                />
                {look === "flight" && (
                  <Image src="/images/volty/volty-idle-480.webp" alt="" width={480} height={514} unoptimized className={videoClass} style={{ width: boxW, height: h }} />
                )}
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
                  <source src="/videos/volty/volty-stance-loop.webm" type="video/webm" />
                </video>
                {/* Only the homepage hands over from the hero, so only it loads the old clip. */}
                {waitForHero && (
                  <video ref={flightRef} muted playsInline loop preload="auto" aria-hidden="true" className={videoClass} style={{ width: boxW, height: h, opacity: look === "flight" ? 1 : 0 }}>
                    <source src="/videos/volty/volty-idle.webm" type="video/webm" />
                  </video>
                )}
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
      </div>

      <div aria-live="polite">
        {bubble && (
          <div className="fixed z-40" style={bubble.style} {...holdProps}>
            <VoltyBubble key={bubble.tip.id} tip={bubble.tip} tail={bubble.tail} onDismiss={toIdle} onOpenPanel={flyToPanel} compact={bubble.tip.id === HOME_CHOICE_TIP.id} />
          </div>
        )}
      </div>
    </>
  );
}
