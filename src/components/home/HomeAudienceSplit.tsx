import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Homepage two-door band (design.md, "Two audiences"): sends business and
 * utility buyers to the storage catalogue and home and shop buyers to the
 * home range, so neither reads the other's products. Light, hairline split,
 * text links only (the page's primary action stays in the hero).
 */

const DOORS = [
  {
    id: "business",
    label: "For business & utilities",
    title: "Battery storage from 10 kWh to 10 MWh",
    text: "For factories, campuses, hospitals, housing societies and utilities. Sized by our engineers to your load and tariff.",
    href: "/products/battery-energy-storage-systems",
    cta: "Explore business storage",
    image: { src: "/images/vivek/products/magna-ci-260-angle-square-trim.webp", alt: "Lith-On 1 MWh all-in-one outdoor storage system", width: 480, height: 480 },
  },
  {
    id: "home",
    label: "For homes & shops",
    title: "Lithium batteries and inverters",
    text: "Power backup for homes, shops and small offices: replace a lead-acid battery, add backup or store solar. 5-year warranty.",
    href: "/products/home",
    cta: "Explore the home range",
    image: { src: "/images/products/home/2kva-3kva-inbuilt/front-v2.webp", alt: "Lith-On 2 kVA inverter with built-in lithium battery", width: 1194, height: 1264 },
  },
];

export function HomeAudienceSplit() {
  return (
    <section aria-labelledby="audience-title" className="section-tight bg-canvas lg:pt-0">
      <div className="container-site">
        <h2 id="audience-title" className="sr-only">
          Products for business and for homes
        </h2>
        <Reveal>
          <ul className="grid border-y border-line md:grid-cols-2">
            {DOORS.map((d, i) => (
              <li key={d.id} className={i === 0 ? "border-b border-line md:border-r md:border-b-0" : undefined}>
                <Link
                  href={d.href}
                  className={`group grid grid-cols-[1fr_auto] items-center gap-6 py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue lg:py-10 ${i === 0 ? "md:pr-8" : "md:pl-8"}`}
                >
                  <span className="min-w-0">
                    <span className="block text-label text-ink-3">{d.label}</span>
                    <span className="mt-2 block text-heading-2 text-balance text-ink group-hover:text-lithon-blue">{d.title}</span>
                    <span className="mt-3 block max-w-[46ch] text-body text-ink-2">{d.text}</span>
                    <span className="mt-5 inline-flex items-center gap-2 text-small font-[500] text-lithon-blue">
                      {d.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="relative block h-32 w-24 shrink-0 sm:h-40 sm:w-32">
                    <Image
                      src={d.image.src}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-contain object-bottom mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
