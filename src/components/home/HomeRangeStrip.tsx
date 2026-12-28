import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_CALCULATOR, HOME_NAV, HOME_RANGE_HREF } from "@/data/navigation";

/**
 * Home-range row under the business product rail on the homepage, so the
 * products section shows both audiences (design.md, "Two audiences"). Uses
 * the same four families and copy as the mega-menu and /products/home.
 */

export function HomeRangeStrip() {
  return (
    <Reveal>
      <section aria-labelledby="home-range-strip-title" className="mt-14 grid gap-8 rounded-media bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
        <div className="lg:col-span-4">
          <p className="text-label text-ink-3">For homes &amp; shops</p>
          <h3 id="home-range-strip-title" className="mt-2 text-heading-3 text-ink">
            Lithium batteries and inverters
          </h3>
          <p className="mt-3 max-w-[42ch] text-body text-ink-2">Power backup for homes, shops and small offices: replace a lead-acid battery, add backup or store solar.</p>
          <Link
            href={HOME_RANGE_HREF}
            className="group/ov mt-5 inline-flex min-h-10 items-center gap-2 text-body font-[500] text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          >
            See the home range
            <ArrowRight className="h-4 w-4 transition-transform group-hover/ov:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
          <Link
            href={HOME_CALCULATOR.href}
            className="group/ov flex min-h-10 w-fit items-center gap-2 text-body font-[500] text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
          >
            {HOME_CALCULATOR.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/ov:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:col-span-8">
          {HOME_NAV.map((h) => (
            <li key={h.href} className="min-w-0">
              <Link href={h.href} className="group/p block rounded-media focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue">
                <span className="relative flex aspect-square items-center justify-center overflow-hidden rounded-media bg-canvas">
                  {h.image && (
                    <Image
                      src={h.image}
                      alt=""
                      width={240}
                      height={240}
                      sizes="(max-width: 640px) 45vw, 200px"
                      className="h-[72%] w-auto object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/p:scale-[1.04] motion-reduce:transition-none"
                    />
                  )}
                </span>
                <span className="mt-3 block text-body leading-snug font-[500] text-ink group-hover/p:text-lithon-blue">{h.label}</span>
                {h.meta && <span className="tabular mt-0.5 block text-small text-ink-2">{h.meta}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
