"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { isSafari, LAND_HANDOFF } from "./volty-media";

// Same footprint as the panel's idle image (230 px tall, 12 px from the top of the header).
// The landing canvas shares the idle clip's width and foot line, so it is taller and starts
// above the header; overflow-hidden on the header makes him drop in from out of view.
const TOP = 12;
const IDLE_H = 230;
const IDLE_W = Math.round((IDLE_H * 840) / 900);
const LAND_H = Math.round((IDLE_W * 1320) / 840);
const DIVE_DELAY = 150;

type Stage = "wait" | "landing" | "idle";

/**
 * VOLTY dives into the panel header from above (the sky-landing clip), then
 * crossfades into his hands-on-hips loop (owner, 8 Dec 2026). Used when the roaming VOLTY has just flown off
 * the top of the screen. Only mounted on the client, without reduced motion.
 */
export function VoltyPanelArrival() {
  const [stage, setStage] = useState<Stage>("wait");
  const [safari] = useState(isSafari);
  const landRef = useRef<HTMLVideoElement>(null);
  const idleRef = useRef<HTMLVideoElement>(null);

  // A short beat of empty sky, so the dive reads as the same VOLTY arriving.
  useEffect(() => {
    const t = window.setTimeout(() => setStage("landing"), DIVE_DELAY);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (stage !== "landing") {
      return;
    }
    if (safari) {
      const t = window.setTimeout(() => setStage("idle"), LAND_HANDOFF * 1000);
      return () => window.clearTimeout(t);
    }
    const land = landRef.current;
    if (!land) {
      return;
    }
    const onEnded = () => {
      const idle = idleRef.current;
      if (idle) {
        idle.currentTime = 0;
        idle.play().catch(() => null);
      }
      setStage("idle");
    };
    land.addEventListener("ended", onEnded);
    land.play().catch(onEnded);
    return () => land.removeEventListener("ended", onEnded);
  }, [stage, safari]);

  const base = "pointer-events-none absolute left-1/2 max-w-none -translate-x-1/2 transition-opacity duration-300";
  const landStyle = { top: TOP + IDLE_H - LAND_H, width: IDLE_W, height: LAND_H };
  const idleStyle = { top: TOP, width: IDLE_W, height: IDLE_H };

  if (safari) {
    return (
      <>
        {stage === "landing" && <Image src="/images/volty/volty-sky-landing.webp" alt="" width={480} height={754} unoptimized priority className={base} style={landStyle} />}
        {stage === "idle" && <Image src="/images/volty/volty-stance-loop.webp" alt="" width={261} height={280} unoptimized className={base} style={idleStyle} />}
      </>
    );
  }

  return (
    <>
      <video ref={landRef} muted playsInline preload="auto" aria-hidden="true" className={base} style={{ ...landStyle, opacity: stage === "landing" ? 1 : 0 }}>
        <source src="/videos/volty/volty-sky-landing.webm" type="video/webm" />
      </video>
      <video ref={idleRef} muted playsInline loop preload="auto" aria-hidden="true" className={base} style={{ ...idleStyle, opacity: stage === "idle" ? 1 : 0 }}>
        <source src="/videos/volty/volty-stance-loop.webm" type="video/webm" />
      </video>
    </>
  );
}
