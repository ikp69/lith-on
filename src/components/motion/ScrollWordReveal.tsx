"use client";

import { type ElementType, Fragment, useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap-register";
import { prefersReducedMotion } from "./motion-env";

const WHITESPACE = /\s+/;

export interface ScrollWordPart {
  text: string;
  /** Classes for this part's words, e.g. a colour for a second, accent sentence. */
  className?: string;
}

interface ScrollWordRevealProps {
  /** The statement: a plain string, or parts that each carry their own classes. */
  text: string | ScrollWordPart[];
  /** Element to render. Defaults to p. */
  as?: ElementType;
  className?: string;
  /** Opacity of words not yet reached. Default 0.15. */
  dim?: number;
}

/**
 * M10 Scroll word reveal (approved 23 Dec 2026, design.md §13; preview on /design-system#WordReveal).
 * A statement whose words brighten one after another as it scrolls up the
 * screen, tied to the scroll position (scrub), so scrolling back dims them again.
 *
 * Safe by default: the server renders every word at full opacity; the dimming is
 * applied only after hydration and never under reduced motion. Words are inline
 * spans with real spaces, so screen readers and copied text read the sentence
 * normally. Use for one statement per page at most.
 */
export function ScrollWordReveal({ text, as: Tag = "p", className, dim = 0.15 }: ScrollWordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const parts: ScrollWordPart[] = typeof text === "string" ? [{ text }] : text;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      return;
    }
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const tween = gsap.fromTo(
      words,
      { opacity: dim },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 60%", scrub: 0.4 },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(words, { clearProps: "opacity" });
    };
  }, [dim]);

  return (
    <Tag ref={ref} className={className}>
      {parts.map((part, p) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static, ordered content
        <Fragment key={p}>
          {p > 0 && " "}
          {part.text
            .trim()
            .split(WHITESPACE)
            .map((word, w) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static, ordered content
              <Fragment key={w}>
                {w > 0 && " "}
                <span data-word="" className={`will-change-[opacity] ${part.className ?? ""}`}>
                  {word}
                </span>
              </Fragment>
            ))}
        </Fragment>
      ))}
    </Tag>
  );
}
