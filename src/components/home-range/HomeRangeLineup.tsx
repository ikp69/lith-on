import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_PRODUCTS, HOME_SCALE_MM, homeProduct } from "@/data/home-products";

/**
 * /products/home hero lineup, built like the BESS catalogue lineup
 * (ProductsLineup): products on one floor line in a surface panel, name and
 * rating under each, rising in sequence. Sizes keep the real order of heights
 * (src/data/home-products.ts) but are enlarged so small units stay legible
 * (owner, 19 Dec 2026); each caption gives the real height.
 */
const ITEMS = [
  { id: "3kva-inbuilt", src: "/images/products/home/ib-3.webp", w: 619, h: 720, label: "3 kVA inverter + battery", meta: "Wall mount" },
  { id: "5kw-premium", src: "/images/products/home/bat-prem.webp", w: 413, h: 720, label: "5 kW Premium battery", meta: "48 V / 51.2 V" },
  { id: "3kw-hybrid-battery", src: "/images/products/home/hy-s1.webp", w: 479, h: 720, label: "3.6 kW hybrid + battery", meta: "Grid export" },
  { id: "10kw-hybrid-battery", src: "/images/products/home/hy-l.webp", w: 393, h: 720, label: "10 kW hybrid + battery", meta: "Grid export" },
];

/** Image height = BASE + SPAN × (real height / tallest home product): 1,477 mm fills 90%, 565 mm about 65%. */
const BASE = 0.5;
const SPAN = 0.4;

export function HomeRangeLineup() {
  return (
    <figure>
      <div className="overflow-hidden rounded-media bg-surface">
        <ul className="mx-auto grid max-w-[1180px] grid-cols-2 gap-x-3 gap-y-6 px-4 pt-6 pb-4 sm:flex sm:aspect-[21/9] sm:gap-[3%] sm:px-[4%] sm:pt-[3%] sm:pb-[3%]">
          {ITEMS.map((item, i) => {
            const p = homeProduct(item.id);
            const ratio = p?.size ? p.size.h / HOME_SCALE_MM : 1;
            const height = `${((BASE + SPAN * ratio) * 100).toFixed(1)}%`;
            return (
              <li key={item.id} className="h-64 min-w-0 flex-1 sm:h-auto">
                <Reveal delay={0.15 + i * 0.09} distance={32} className="h-full">
                  <a
                    href={`#${item.id}`}
                    className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
                  >
                    {/* Image area: every product stands on the same floor line */}
                    <span className="relative min-h-0 flex-1 bg-surface">
                      <Image
                        src={item.src}
                        alt=""
                        width={item.w}
                        height={item.h}
                        priority={i > 1}
                        sizes="(min-width: 1024px) 20vw, 40vw"
                        style={{ height }}
                        className="absolute bottom-0 left-1/2 w-auto max-w-full -translate-x-1/2 object-contain object-bottom mix-blend-multiply origin-bottom transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-3 block min-h-10 text-center text-[12px] leading-tight font-[500] text-ink sm:mt-4 sm:text-small">
                      {item.label}
                      <span className="tabular mt-0.5 block font-normal text-ink-2">
                        {p?.size ? `H ${p.size.h.toLocaleString("en-IN")} mm · ` : ""}
                        {item.meta}
                      </span>
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-3 text-small text-ink-3">
        Four of the {HOME_PRODUCTS.length} home-range products. Not to scale; real heights are under each product.
      </figcaption>
    </figure>
  );
}
