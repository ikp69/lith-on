"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { homeProduct } from "@/data/home-products";
import { cn } from "@/lib/utils";

/**
 * Proposed /products/home hero visual (19 Dec 2026, review on /design-system):
 * the four products overlapping in one group on the surface stage, tallest at
 * the back, like a retail banner. Sizes are composed, not to scale (the real
 * heights are in the legend). The legend under the stage names each product;
 * hovering or focusing a name brings that product forward and dims the rest.
 */
const ITEMS = [
  // Back row first: later items paint in front.
  { id: "10kw-hybrid-battery", src: "/images/products/home/hy-l-v2.webp", w: 393, h: 720, x: 46, height: 86, bottom: 8, label: "10 kW hybrid + battery", meta: "Grid export" },
  { id: "3kw-hybrid-battery", src: "/images/products/home/hy-s1-v2.webp", w: 479, h: 720, x: 64, height: 64, bottom: 9, label: "3.6 kW hybrid + battery", meta: "Grid export" },
  { id: "5kw-premium", src: "/images/products/home/bat-prem.webp", w: 413, h: 720, x: 33, height: 60, bottom: 5, label: "5 kW Premium battery", meta: "48 V / 51.2 V" },
  { id: "3kva-inbuilt", src: "/images/products/home/ib-3.webp", w: 619, h: 720, x: 53, height: 47, bottom: 3, label: "3 kVA inverter + battery", meta: "Wall mount" },
];

/** Legend order: smallest to largest, as on the rest of the page. */
const LEGEND = ["3kva-inbuilt", "5kw-premium", "3kw-hybrid-battery", "10kw-hybrid-battery"];

export function HomeHeroCluster() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <figure>
      <div className="relative isolate aspect-[16/11] overflow-hidden rounded-media bg-surface sm:aspect-[21/9]">
        {/* Soft floor the group stands on */}
        <div aria-hidden="true" className="absolute inset-x-[14%] bottom-[3%] h-[10%] rounded-[50%] bg-ink/10 blur-2xl" />
        {ITEMS.map((item, i) => (
          <div
            key={item.id}
            className="absolute -translate-x-1/2"
            style={{ left: `${item.x}%`, bottom: `${item.bottom}%`, height: `${item.height}%`, zIndex: active === item.id ? 10 : i + 1 }}
          >
            <Reveal delay={0.12 + i * 0.1} distance={28} className="h-full">
              <Image
              src={item.src}
              alt=""
              width={item.w}
              height={item.h}
              sizes="(min-width: 1024px) 24vw, 45vw"
              className={cn(
                "h-full w-auto drop-shadow-product-lift transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-bottom motion-reduce:transition-none",
                active && active !== item.id && "opacity-35",
                active === item.id && "scale-[1.04]"
              )}
              />
            </Reveal>
          </div>
        ))}
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
        {LEGEND.map((id, n) => {
          const item = ITEMS.find((x) => x.id === id);
          const p = homeProduct(id);
          if (!item) {
            return null;
          }
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onMouseEnter={() => setActive(id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(id)}
                onBlur={() => setActive(null)}
                className={cn(
                  "group flex gap-3 border-t-2 pt-3 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue motion-reduce:transition-none",
                  active === id ? "border-lithon-blue" : "border-line"
                )}
              >
                <span className="tabular text-small text-ink-3">{String(n + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block text-small font-[500] text-ink group-hover:text-lithon-blue">{item.label}</span>
                  <span className="tabular block text-small text-ink-2">
                    {p?.size ? `H ${p.size.h.toLocaleString("en-IN")} mm · ` : ""}
                    {item.meta}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-small text-ink-3">Four of the home-range products, grouped. Not to scale; real heights are in the list.</figcaption>
    </figure>
  );
}
