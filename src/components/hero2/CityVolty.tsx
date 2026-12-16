"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/animations/gsap-register";
import { preloadChat } from "@/components/volty/volty-chat";
import { announceHeroLeft, CITY_CINEMATIC_QUERY, claimHero, summonVolty } from "@/components/volty/volty-events";
import { isSafari, LAND_HANDOFF } from "@/components/volty/volty-media";
import { playThud } from "@/components/volty/volty-sound";

/**
 * VOLTY's homepage entrance: he dives in from the top of the city image and
 * lands on the central plaza with a thud, then idles there.
 * Rendered inside the hero's camera layer, so positions are fractions of the
 * city render and he moves and scales with the map; the opening window clips
 * him, so he appears from inside the image.
 *
 * Starts as soon as the plaza is on screen (on load, or after a little scroll).
 * Once the visitor scrolls into the tour he jumps out of the image and the
 * companion (VoltyRoamer) takes over at the bottom of the screen.
 * Desktop cinematic hero only; everywhere else the companion lands as usual.
 */

/** Plaza centre in the city render (fractions of width and height). Tune here if he misses the plaza. */
const PLAZA = { x: 0.515, y: 0.64 };
/** His standing height as a share of the render's height. */
const HEIGHT = 0.15;
/** Feet touch the plaza this far into the sky-landing clip (measured from its frames). */
const THUD_AT = 0.58;
/** Scrolled this share of a screen into the hero: he jumps out to the bottom of the screen. */
const LEAVE_AT = 0.45;
const START_DELAY = 500;
/** Longest he waits on screen for the companion to take over before hiding anyway. */
const RELEASE_MS = 700;

type Stage = "waiting" | "landing" | "idle" | "gone";

const isCinematic = () => window.matchMedia(CITY_CINEMATIC_QUERY).matches;
const subscribeCinematic = (onChange: () => void) => {
  const mq = window.matchMedia(CITY_CINEMATIC_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const subscribeNever = () => () => undefined;
const serverFalse = () => false;

export function CityVolty() {
  const rootRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const landRef = useRef<HTMLVideoElement>(null);
  const idleRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<Stage>("waiting");
  const [stage, setStageState] = useState<Stage>("waiting");
  // Hydration-safe: the server (and the hydration pass) see `false`, then the browser value.
  const enabled = useSyncExternalStore(subscribeCinematic, isCinematic, serverFalse);
  const safari = useSyncExternalStore(subscribeNever, isSafari, serverFalse);

  const setStage = (next: Stage) => {
    stageRef.current = next;
    setStageState(next);
  };

  // Start when the plaza is on screen; leave once the visitor scrolls into the tour.
  useEffect(() => {
    const root = rootRef.current;
    if (!(enabled && root)) {
      return;
    }
    const leaveLine = () => window.innerHeight * LEAVE_AT;
    const goneQuietly = () => {
      setStage("gone");
      announceHeroLeft();
    };
    // Arrived mid-page (reload, back button): skip the entrance.
    if (window.scrollY > leaveLine()) {
      goneQuietly();
      return;
    }
    claimHero();

    let startTimer: number | null = null;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && stageRef.current === "waiting" && startTimer === null) {
          startTimer = window.setTimeout(() => setStage("landing"), START_DELAY);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(root);

    const onScroll = () => {
      const now = stageRef.current;
      if (window.scrollY <= leaveLine() || now === "gone") {
        return;
      }
      window.removeEventListener("scroll", onScroll);
      if (now === "waiting") {
        if (startTimer !== null) {
          window.clearTimeout(startTimer);
        }
        goneQuietly();
        return;
      }
      // Standing on the plaza: the companion takes over in the same spot, size and idle frame,
      // and hops down to his corner, so it reads as one VOLTY leaving the image.
      // He stays visible until the companion is ready to show (release), at most RELEASE_MS.
      const r = root.getBoundingClientRect();
      if (now === "idle" && r.height > 0 && r.bottom > 0) {
        stageRef.current = "gone";
        let released = false;
        const release = () => {
          if (!released) {
            released = true;
            setStage("gone");
          }
        };
        window.setTimeout(release, RELEASE_MS);
        announceHeroLeft({
          measure: () => {
            const box = rootRef.current?.getBoundingClientRect();
            return box && box.height > 0 ? { feetX: box.left + box.width / 2, feetY: box.bottom, height: box.height } : null;
          },
          idleTime: idleRef.current?.currentTime ?? 0,
          release,
        });
        return;
      }
      // Still diving in: jump up and out of the image, then the companion lands from the sky.
      gsap.to(figureRef.current, {
        yPercent: -70,
        autoAlpha: 0,
        duration: 0.45,
        ease: "power2.in",
        onComplete: goneQuietly,
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (startTimer !== null) {
        window.clearTimeout(startTimer);
      }
      // Leaving the homepage: let the companion know he is free.
      if (stageRef.current !== "gone") {
        announceHeroLeft();
      }
    };
  }, [enabled]);

  // Landing: play the dive, thud on touchdown, then hand off to the idle loop.
  // (No power pose here: design.md §18 keeps it off page load.)
  useEffect(() => {
    if (stage !== "landing") {
      return;
    }
    const thud = window.setTimeout(() => {
      playThud();
      gsap.fromTo(dustRef.current, { scale: 0.3, autoAlpha: 0.5 }, { scale: 1.6, autoAlpha: 0, duration: 0.6, ease: "power2.out" });
      gsap.fromTo(figureRef.current, { scaleY: 0.94, scaleX: 1.04 }, { scaleY: 1, scaleX: 1, duration: 0.45, ease: "back.out(3)" });
    }, THUD_AT * 1000);
    if (safari) {
      const t = window.setTimeout(() => setStage("idle"), LAND_HANDOFF * 1000);
      return () => {
        window.clearTimeout(thud);
        window.clearTimeout(t);
      };
    }
    const video = landRef.current;
    const toIdle = () => {
      const idle = idleRef.current;
      if (idle) {
        idle.currentTime = LAND_HANDOFF;
        idle.play().catch(() => null);
      }
      setStage("idle");
    };
    video?.addEventListener("ended", toIdle);
    video?.play().catch(toIdle);
    return () => {
      window.clearTimeout(thud);
      video?.removeEventListener("ended", toIdle);
    };
  }, [stage, safari]);

  /** Click: leap up out of the image and open the Lith-On chat. */
  const openPanel = () => {
    preloadChat();
    gsap.to(figureRef.current, {
      yPercent: -70,
      autoAlpha: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        setStage("gone");
        summonVolty({ open: true, arrive: true, chat: true });
      },
    });
  };

  if (!enabled || stage === "gone") {
    return null;
  }

  const visible = stage !== "waiting";
  const media = "pointer-events-none absolute bottom-0 left-1/2 max-w-none -translate-x-1/2";
  const landStyle = { width: "100%", aspectRatio: "840 / 1320", height: "auto" };

  return (
    <div
      ref={rootRef}
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{ left: `${PLAZA.x * 100}%`, top: `${PLAZA.y * 100}%`, height: `${HEIGHT * 100}%`, aspectRatio: "840 / 900" }}
    >
      {/* Dust ring where he lands */}
      <div
        ref={dustRef}
        aria-hidden="true"
        className="invisible absolute bottom-[-4%] left-[20%] h-[10%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgb(15_23_42/0.35),transparent)] opacity-0"
      />
      <div ref={figureRef} className="absolute inset-0" style={{ transformOrigin: "50% 100%" }}>
        {visible && (
          <div
            aria-hidden="true"
            className="absolute bottom-[-3%] left-[30%] h-[6%] w-[40%] rounded-full bg-[radial-gradient(closest-side,rgb(15_23_42/0.25),transparent)]"
          />
        )}
        {safari ? (
          <>
            {stage === "landing" && <Image src="/images/volty/volty-sky-landing.webp" alt="" width={480} height={754} unoptimized priority className={media} style={landStyle} />}
            {stage === "idle" && <Image src="/images/volty/volty-idle-480.webp" alt="" width={480} height={514} unoptimized className={media} style={{ width: "100%", height: "100%" }} />}
          </>
        ) : (
          <>
            <video ref={landRef} muted playsInline preload="auto" aria-hidden="true" className={media} style={{ ...landStyle, opacity: stage === "landing" ? 1 : 0 }}>
              <source src="/videos/volty/volty-sky-landing.webm" type="video/webm" />
            </video>
            <video ref={idleRef} muted playsInline loop preload="auto" aria-hidden="true" className={media} style={{ width: "100%", height: "100%", opacity: stage === "idle" ? 1 : 0 }}>
              <source src="/videos/volty/volty-idle.webm" type="video/webm" />
            </video>
          </>
        )}
        {visible && (
          <button
            type="button"
            onClick={openPanel}
            aria-label="VOLTY, Lith-On's energy guide. Chat with Lith-On"
            className="absolute inset-x-[22%] top-[8%] bottom-0 cursor-pointer rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          />
        )}
      </div>
    </div>
  );
}
