import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/**
 * Homepage, phones and tablets only: the two audience
 * doors as a "Which are you?" choice right under the hero, before the proof
 * figures, so a home buyer finds their door on the second screen. Desktop keeps
 * HomeAudienceSplit after the stat band (design.md §2a).
 *
 * Marked `data-volty-hero`: VOLTY's tip waits until the doors have scrolled
 * past, so his "business or home?" question never repeats them on screen.
 */

const DOORS = [
  {
    id: "business",
    label: "For business & utilities",
    title: "My factory, campus, hospital or housing society",
    text: "Diesel bills, peak demand charges, storing solar.",
    cta: "Business storage",
    href: "/products/battery-energy-storage-systems",
    image: { src: "/images/vivek/products/magna-ci-260-angle-square-trim.webp", width: 480, height: 480 },
  },
  {
    id: "home",
    label: "For homes & shops",
    title: "My home, shop or small office",
    text: "Power cuts, inverter battery, solar at home. 5-year warranty.",
    cta: "Home range",
    href: "/products/home",
    image: { src: "/images/products/home/2kva-3kva-inbuilt/front-v2.webp", width: 1194, height: 1264 },
  },
];

export function HomeAudienceDoors() {
  return (
    <section aria-labelledby="audience-doors-title" data-volty-hero="" className="bg-canvas pb-2 lg:hidden">
      <div className="container-site">
        <h2 id="audience-doors-title" className="text-heading-2 text-ink">
          Which are you?
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {DOORS.map((d) => (
            <li key={d.id}>
              <Link
                href={d.href}
                className="group grid h-full grid-cols-[1fr_auto] items-center gap-4 rounded-media bg-surface p-5 transition-colors active:bg-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
              >
                <span className="min-w-0">
                  <span className="block text-label text-ink-3">{d.label}</span>
                  <span className="mt-1.5 block text-heading-3 text-balance text-ink">{d.title}</span>
                  <span className="mt-2 block text-small text-pretty text-ink-2">{d.text}</span>
                  <span className="mt-4 inline-flex min-h-6 items-center gap-1.5 text-small font-[600] text-lithon-blue">
                    {d.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </span>
                <span className="relative block h-24 w-20 shrink-0">
                  <Image src={d.image.src} alt="" fill sizes="80px" className="object-contain object-bottom mix-blend-multiply" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
