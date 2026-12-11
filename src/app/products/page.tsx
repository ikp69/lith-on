import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { HOME_PRODUCTS } from "@/data/home-products";
import { PRODUCTS_DATA } from "@/data/products";

export const metadata: Metadata = {
  title: "Lithium Battery Storage Products | Lith-On Bharat Energy",
  description:
    "Battery energy storage systems from 10 kWh to 10 MWh for business and utilities, and lithium batteries and inverters for homes and shops.",
  alternates: { canonical: "/products" },
};

/**
 * /products: the hub (design.md, "Two audiences"). Two doors, one per buyer
 * group, so neither reads the other's products: business and utility storage
 * at /products/battery-energy-storage-systems, the home range at
 * /products/home. Keeps the #home-small-business anchor older links use.
 */

const DOORS = [
  {
    id: "business",
    label: "For business & utilities",
    title: "Battery energy storage systems",
    text: "For factories, campuses, hospitals, housing societies and utilities. From 10 kWh rack modules to 10 MWh containers, sized by our engineers to your load and tariff.",
    facts: [`${PRODUCTS_DATA.length} systems`, "10 kWh to 10 MWh", "10-year warranty"],
    href: "/products/battery-energy-storage-systems",
    cta: "Explore storage systems",
    images: [
      { src: "/images/products/catalogue/lithon-50.webp", w: 845, h: 1126, height: "58%" },
      { src: "/images/products/catalogue/magna-ci-260.webp", w: 709, h: 1044, height: "80%" },
      { src: "/images/products/catalogue/max-20hc-5000.webp", w: 1048, h: 672, height: "62%" },
    ],
  },
  {
    id: "home-small-business",
    label: "For homes & shops",
    title: "Lithium batteries and inverters",
    text: "Power backup for homes, shops and small offices: replace a lead-acid battery, add backup for power cuts or store your solar.",
    facts: [`${HOME_PRODUCTS.length} products`, "LiFePO4 cells", "5-year warranty"],
    href: "/products/home",
    cta: "Explore the home range",
    images: [
      { src: "/images/products/home/bat-1kw.webp", w: 720, h: 635, height: "40%" },
      { src: "/images/products/home/ib-2.webp", w: 592, h: 720, height: "72%" },
      { src: "/images/products/home/bat-prem.webp", w: 413, h: 720, height: "66%" },
    ],
  },
];

const MORE = [
  { label: "Datasheets and downloads", href: "/resources" },
  { label: "Savings calculator", href: "/calculator" },
  { label: "Warranty and support", href: "/warranty-and-support" },
  { label: "Become a dealer", href: "/distributor" },
];

export default function ProductsHubPage() {
  return (
    <div className="bg-canvas">
      {/* Hero */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <LineReveal as="h1" lines={["Lithium storage for", "business and for homes"]} className="text-display-l text-ink lg:col-span-7" />
          <p className="text-lead text-ink-2 lg:col-span-5">Choose the range that fits you. Each has its own products, specifications and support.</p>
        </div>
      </section>

      {/* Two doors */}
      <section aria-label="Product ranges" className="pb-20 lg:pb-28">
        <div className="container-site">
          <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {DOORS.map((d, i) => (
              <li key={d.id} id={d.id} className="scroll-mt-24">
                <Reveal delay={i * 0.09} className="h-full">
                  <Link
                    href={d.href}
                    className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue"
                  >
                    <span className="relative flex aspect-[16/10] items-end justify-center gap-[6%] overflow-hidden rounded-media bg-surface px-[8%]">
                      {d.images.map((img, j) => (
                        <span key={img.src} className="relative flex h-full min-w-0 flex-1 items-end border-b border-line-strong">
                          <Image
                            src={img.src}
                            alt=""
                            width={img.w}
                            height={img.h}
                            priority={i === 0 && j === 1}
                            sizes="(min-width: 768px) 16vw, 30vw"
                            style={{ height: img.height }}
                            className="mx-auto w-auto max-w-full object-contain object-bottom mix-blend-multiply origin-bottom transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                          />
                        </span>
                      ))}
                    </span>
                    <span className="mt-6 block text-label text-ink-3">{d.label}</span>
                    <span className="mt-2 block text-heading-1 text-balance text-ink group-hover:text-lithon-blue">{d.title}</span>
                    <span className="mt-3 block max-w-[52ch] text-body text-ink-2">{d.text}</span>
                    <span className="tabular mt-4 flex flex-wrap gap-x-4 gap-y-1 text-small text-ink-3">
                      {d.facts.map((f) => (
                        <span key={f}>{f}</span>
                      ))}
                    </span>
                    <span className="mt-6 inline-flex items-center gap-2 text-body font-[500] text-lithon-blue">
                      {d.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <nav aria-label="Product resources" className="mt-14 border-t border-line pt-5">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {MORE.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="inline-flex min-h-11 items-center text-small text-ink-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <ClosingCTA
        variant="split"
        title={["Not sure which system you need?"]}
        lead="Our Noida engineers size systems and battery packs to your load profile, from a single cabinet to a multi-container site."
        primary={{ label: "Talk to an engineer", href: "/contact?type=assessment" }}
        secondary={{ label: "Call +91 70000 13009", href: "tel:+917000013009" }}
        image={{ src: "/images/deck/container-field.webp", alt: "Three white Lith-On containerised storage units on a grass field under a blue sky", illustrative: true }}
      />
    </div>
  );
}
