import Image from "next/image";

/**
 * Hero line-up for /products/home, as in the product catalogue prototype
 * (data-sources/lith-on-reco, .stage/.lineup): four studio cut-outs standing
 * on a light floor band, overlapping slightly. Heights are to scale (real heights in
 * src/data/home-products.ts: 805, 565, 670 and 1,477 mm).
 */

const LINEUP = [
  { src: "/images/products/home/hy-s1-v2.webp", w: 479, h: 720, height: "54.5%", z: "z-[1]", alt: "Lith-On 3.6 kW hybrid inverter with built-in battery, black" },
  { src: "/images/products/home/ib-3.webp", w: 619, h: 720, height: "38.3%", z: "z-[2]", alt: "Lith-On 3 kVA inverter with built-in battery, white" },
  { src: "/images/products/home/bat-prem.webp", w: 413, h: 720, height: "45.4%", z: "z-[3]", alt: "Lith-On 5 kW Premium wall-mount battery, white" },
  { src: "/images/products/home/hy-l-v2.webp", w: 393, h: 720, height: "100%", z: "z-[2]", alt: "Lith-On 10 kW hybrid inverter with built-in battery, black" },
];

export function HeroLineup() {
  return (
    <div className="relative mx-auto w-full max-w-[720px] px-[4%]">
      {/* Height follows the column width (the four cut-outs are ≈2.1× wider than tall), so it never overflows the text. */}
      <div className="relative flex aspect-[24/10] items-end justify-center">
        {LINEUP.map((p, i) => (
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={p.w}
            height={p.h}
            priority={i === 2}
            sizes="(max-width: 1024px) 28vw, 160px"
            style={{ height: p.height }}
            className={`relative -mx-[2%] w-auto drop-shadow-[0_14px_16px_rgb(17_24_39/0.18)] ${p.z}`}
          />
        ))}
      </div>
      <div className="-mx-[4%] -mt-[6%] h-[14%] min-h-10 rounded-media bg-surface" aria-hidden="true" />
    </div>
  );
}
