import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/**
 * PRD-01 lineup: the four catalogue families on one floor line, ordered by
 * capacity, rising in sequence (M1, 90 ms stagger). Vivek renders with their
 * own white background, trimmed (`*-trim.webp`) and blended into the panel.
 * Captioned "not to scale".
 */
const LINEUP = [
  { slug: "lithon-50", name: "Lith-On-50", capacity: "50 kWh", src: "/images/vivek/products/lithon-50-angle-left-square-trim.webp", w: 1078, h: 1443, height: "62%", grow: "flex-1" },
  { slug: "ci-261", name: "Lith-On C&I", capacity: "261 kWh", src: "/images/vivek/products/lt215-front-square-trim.webp", w: 841, h: 1420, height: "86%", grow: "flex-1" },
  { slug: "lithon-1mwh", name: "Lith-On 1 MWh", capacity: "1 MWh", src: "/images/vivek/products/magna-ci-260-angle-square-trim.webp", w: 1046, h: 1402, height: "84%", grow: "flex-1" },
  { slug: "max-20hc", name: "Max-20HC-5000", capacity: "5 MWh", src: "/images/vivek/products/max-20hc-front-wide-trim.webp", w: 1631, h: 861, height: "74%", grow: "flex-[2.2]" },
];

export function ProductsLineup() {
  return (
    <figure>
      <div className="overflow-hidden rounded-media bg-surface">
        <ul className="mx-auto grid max-w-[1180px] grid-cols-3 gap-x-3 gap-y-6 px-4 pt-6 pb-4 sm:flex sm:aspect-[21/9] sm:gap-[3%] sm:px-[4%] sm:pt-[3%] sm:pb-[3%]">
          {LINEUP.map((p, i) => (
            <li key={p.slug} className={`min-w-0 sm:h-auto ${p.slug === "max-20hc" ? "col-span-3 h-36" : "h-44"} ${p.grow}`}>
              <Reveal delay={0.15 + i * 0.09} distance={32} className="h-full">
                <Link
                  href={`/products/${p.slug}`}
                  className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
                >
                  {/* Image area: every product stands on the same floor line */}
                  <span className="relative min-h-0 flex-1 bg-surface">
                    <Image
                      src={p.src}
                      alt=""
                      width={p.w}
                      height={p.h}
                      priority={i < 2}
                      sizes="(min-width: 1024px) 30vw, 40vw"
                      style={{ height: p.height }}
                      className="absolute bottom-0 left-1/2 w-auto max-w-full -translate-x-1/2 object-contain object-bottom mix-blend-multiply origin-bottom transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-3 block min-h-10 text-center text-[12px] leading-tight font-[500] text-ink sm:mt-4 sm:text-small">
                    {p.name}
                    <span className="tabular mt-0.5 block font-normal text-ink-2">{p.capacity}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-small text-ink-3">The four catalogue families, ordered by capacity. Not to scale.</figcaption>
    </figure>
  );
}
