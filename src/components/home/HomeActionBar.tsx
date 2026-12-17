"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HOME_WHATSAPP_MESSAGE, whatsappLink } from "@/data/home-products";

const HOME_WHATSAPP = whatsappLink(HOME_WHATSAPP_MESSAGE);
const focusCls = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

/**
 * Homepage, phones and tablets only: one action per
 * audience pinned to the bottom of the screen once the hero's own buttons have
 * scrolled away, hidden again over the footer (as MobileQuoteBar on product
 * pages). Business: request sizing (/contact). Home: WhatsApp, pre-filled
 * (design.md §2a: the home range has no form). While it shows,
 * `html[data-quote-bar]` lifts VOLTY above it. Without JavaScript it never
 * appears; the page's own actions remain.
 */
export function HomeActionBar({ watchId }: { watchId: string }) {
  const [heroGone, setHeroGone] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    const footer = document.querySelector("footer");
    const heroIo = new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0));
    const footIo = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
    if (target) {
      heroIo.observe(target);
    }
    if (footer) {
      footIo.observe(footer);
    }
    return () => {
      heroIo.disconnect();
      footIo.disconnect();
    };
  }, [watchId]);

  const shown = heroGone && !footerVisible;

  useEffect(() => {
    const root = document.documentElement;
    if (shown && window.matchMedia("(width < 1024px)").matches) {
      root.setAttribute("data-quote-bar", "");
    } else {
      root.removeAttribute("data-quote-bar");
    }
    return () => root.removeAttribute("data-quote-bar");
  }, [shown]);

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas transition-transform duration-[250ms] ease-out motion-reduce:transition-none lg:hidden ${shown ? "translate-y-0" : "translate-y-full"}`}
    >
      <nav aria-label="Quick actions" className="container-site grid grid-cols-2 gap-2 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <Link
          href="/contact?type=assessment"
          className={`flex min-h-13 items-center justify-center gap-2 rounded-full bg-lithon-red-ink px-3 text-white transition-[background-color,scale] duration-150 hover:bg-lithon-red-ink-hover active:scale-[0.96] motion-reduce:transition-none ${focusCls}`}
        >
          <span className="flex flex-col items-start leading-tight">
            <span className="text-[12px] font-[500] text-white/80">For business</span>
            <span className="text-small font-[600]">Get sizing</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
        <a
          href={HOME_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex min-h-13 items-center justify-center gap-2 rounded-full border border-line-strong px-3 text-ink transition-[background-color,scale] duration-150 hover:bg-surface active:scale-[0.96] motion-reduce:transition-none ${focusCls}`}
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-lithon-blue" aria-hidden="true" />
          <span className="flex flex-col items-start leading-tight">
            <span className="text-[12px] font-[500] text-ink-3">On WhatsApp</span>
            <span className="text-small font-[600]">Home backup</span>
          </span>
          <span className="sr-only"> for a home or shop (opens in a new tab)</span>
        </a>
      </nav>
    </div>
  );
}
