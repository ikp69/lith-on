"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/system/Button";

interface MobileQuoteBarProps {
  /** Bold line on the left, e.g. the product name or "Size a system for your site". */
  title: string;
  /** Quiet second line, e.g. the capacity. */
  subtitle?: string;
  /** Button label. */
  label?: string;
  href: string;
  /** Opens in a new tab, e.g. a WhatsApp link. */
  external?: boolean;
  /**
   * id of the hero's action row: the bar appears once that row has scrolled
   * out of view. Without it, the bar appears after the first screen.
   */
  watchId?: string;
}

/**
 * Phones and tablets (below 1024px): an action bar pinned to the bottom of the
 * screen once the hero's own action has scrolled away, hidden again over the
 * footer. Used on product pages (Phase 1) and on Solutions, Industries and
 * Case studies (29 Nov 2026). While it shows, `html[data-quote-bar]` lifts the
 * floating WhatsApp button above it. Without JavaScript it never appears; the
 * page's own actions remain.
 */
export function MobileQuoteBar({ title, subtitle, label = "Request a quote", href, external, watchId }: MobileQuoteBarProps) {
  const [heroGone, setHeroGone] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const target = watchId ? document.getElementById(watchId) : null;
    const footer = document.querySelector("footer");
    const heroIo = target ? new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0)) : null;
    const footIo = footer ? new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting)) : null;
    if (target && heroIo) {
      heroIo.observe(target);
    }
    if (footer && footIo) {
      footIo.observe(footer);
    }
    // No hero to watch: show after the first screen, as the WhatsApp button does.
    const onScroll = () => setHeroGone(window.scrollY > window.innerHeight * 0.9);
    if (!target) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      heroIo?.disconnect();
      footIo?.disconnect();
      window.removeEventListener("scroll", onScroll);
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
      <div className="container-site flex items-center justify-between gap-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-small font-[500] text-ink">{title}</p>
          {subtitle && <p className="tabular truncate text-small text-ink-3">{subtitle}</p>}
        </div>
        <Button href={href} external={external} size="sm" className="shrink-0">
          {label}
        </Button>
      </div>
    </div>
  );
}
