import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { HOME_PRODUCTS } from "@/data/home-products";
import { HOME_CALCULATOR } from "@/data/navigation";
import { PRODUCTS_DATA } from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/products",
  title: "Lithium Battery Storage Products | Lith-On Bharat Energy",
  description:
    "Battery energy storage systems from 10 kWh to 10 MWh for business and utilities, and lithium batteries and inverters for homes and shops.",
});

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
    // Heights as on the BESS catalogue lineup (ProductsLineup); not to scale.
    images: [
      { src: "/images/vivek/products/lithon-50-angle-left-square-trim.webp", w: 1078, h: 1443, height: "72%", grow: "flex-1", name: "Lith-On-50", meta: "50 kWh" },
      { src: "/images/vivek/products/magna-ci-260-angle-square-trim.webp", w: 1046, h: 1402, height: "92%", grow: "flex-1", name: "Lith-On 1 MWh", meta: "1 MWh" },
      { src: "/images/vivek/products/max-20hc-front-wide-trim.webp", w: 1631, h: 861, height: "66%", grow: "flex-[1.9]", name: "Max-20HC-5000", meta: "5 MWh" },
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
    // Heights follow the home-range lineup rule (HomeRangeLineup): 0.5 + 0.4 × real height / 1,477 mm, so order is kept; not to scale.
    images: [
      { src: "/images/products/home/1kw-battery/front.webp", w: 1252, h: 837, height: "63%", grow: "flex-1", name: "1 kW retrofit battery", meta: "H 275 mm · 12.8 V" },
      { src: "/images/products/home/2kva-3kva-inbuilt/front-v2.webp", w: 1194, h: 1264, height: "68%", grow: "flex-1", name: "2 kVA inverter + battery", meta: "H 565 mm · Wall mount" },
      { src: "/images/products/home/5kw-premium/front-v2.webp", w: 793, h: 1268, height: "71%", grow: "flex-1", name: "5 kW Premium battery", meta: "H 670 mm · 48 V / 51.2 V" },
    ],
  },
];

const MORE = [
  { label: "Datasheets and downloads", href: "/resources" },
  { label: "Savings calculator", href: "/calculator" },
  HOME_CALCULATOR,
  { label: "Warranty and support", href: "/warranty-and-support" },
  { label: "Become a dealer", href: "/distributor" },
];

export default function ProductsHubPage() {
  return (
    <div className="bg-canvas">
      {/* Hero */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <LineReveal as="h1" lines={["Battery storage for", "business and homes"]} className="text-display-l text-ink lg:col-span-7" />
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
                    {/* Lineup panel, built like the BESS catalogue lineup: one floor line, name under each product */}
                    <span className="block overflow-hidden rounded-media bg-surface px-[4%] pt-[6%] pb-4 sm:px-[5%] sm:pb-5">
                      <span className="flex aspect-[4/3] gap-[3%] sm:aspect-[16/9] sm:gap-[4%]">
                        {d.images.map((img, j) => (
                          <span key={img.src} className={`flex h-full min-w-0 flex-col ${img.grow}`}>
                            <span className="relative block min-h-0 flex-1 bg-surface">
                              <Image
                                src={img.src}
                                alt=""
                                width={img.w}
                                height={img.h}
                                priority={i === 0 && j === 1}
                                sizes="(min-width: 768px) 16vw, 30vw"
                                style={{ height: img.height }}
                                className="absolute bottom-0 left-1/2 w-auto max-w-full -translate-x-1/2 object-contain object-bottom mix-blend-multiply origin-bottom transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                              />
                            </span>
                            <span className="mt-3 block min-h-16 text-center text-[11px] leading-tight font-[500] text-ink sm:min-h-9 sm:text-[12px] lg:text-small">
                              {img.name}
                              <span className="tabular mt-0.5 block font-normal text-ink-2">{img.meta}</span>
                            </span>
                          </span>
                        ))}
                      </span>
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
        variant="image"
        title={["Not sure which system you need?"]}
        lead="Our Noida engineers size systems and battery packs to your load profile, from a single cabinet to a multi-container site."
        primary={{ label: "Talk to an engineer", href: "/contact?type=assessment" }}
        secondary={{ label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF }}
        slides={[
          { src: "/images/deck/container-field.webp", alt: "Three white Lith-On containerised storage units on a grass field under a blue sky" },
          { src: "/images/vivek/products/max-20hc-solar-wind-sunset.webp", alt: "A Lith-On 20-foot storage container among solar panels and wind turbines at sunset" },
          { src: "/images/vivek/banners/solutions-container-warehouse-dusk.webp", alt: "A Lith-On storage container outside a warehouse at dusk" },
        ]}
      />
    </div>
  );
}
