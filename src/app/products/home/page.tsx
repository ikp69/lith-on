import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BackupFinder } from "@/components/home-range/BackupFinder";
import { ClientNames } from "@/components/home-range/ClientNames";
import { HomeRangeLineup } from "@/components/home-range/HomeRangeLineup";
import { HomeRangeStats } from "@/components/home-range/HomeRangeStats";
import { HomeRangeBrowser } from "@/components/home-range/HomeRangeBrowser";
import { CellLab } from "@/components/figures/cell-lab/figure";
import { LeadAcidBand } from "@/components/home-range/LeadAcidBand";
import { PremiumTeardown } from "@/components/home-range/PremiumTeardown";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/system/Button";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { MediaFrame } from "@/components/system/MediaFrame";
import { SectionIntro } from "@/components/system/SectionIntro";
import { HOME_WHATSAPP_MESSAGE, whatsappLink } from "@/data/home-products";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/products/home",
  title: "Lithium Batteries & Inverters for Homes and Shops | Lith-On",
  description:
    "Lith-On LiFePO4 batteries, inverters with built-in batteries and solar hybrid inverters for homes, shops and small offices. 6,000+ cycles and a 5-year warranty.",
});

/**
 * /products/home: the home and small-business range (design.md, "Two
 * audiences"). Consumer language, appliances and hours instead of kWh and
 * tariffs; WhatsApp and phone as the actions (no form and no "buy" button:
 * owner, 7 Dec 2026). No prices. Data: src/data/home-products.ts.
 */

const GUIDE = [
  { need: "I already have an inverter", answer: "Replace its lead-acid battery with a lithium retrofit battery, in 12 V, 24 V and 48 V.", href: "#batteries", to: "Lithium batteries" },
  { need: "I need backup and have no inverter", answer: "An inverter with a built-in lithium battery, 1 to 3 kVA, in one wall-mount unit.", href: "#built-in", to: "Inverters with built-in battery" },
  { need: "I have solar, or plan to add it", answer: "A hybrid inverter stores solar, runs through power cuts and exports the surplus to the grid.", href: "#hybrid-battery", to: "Hybrid inverters" },
  { need: "I need to run ACs or a bigger load", answer: "A 5 to 10 kVA off-grid inverter with a 5 to 12 kW lithium battery.", href: "#off-grid", to: "Off-grid inverters" },
];

const link = "text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm";

export default function HomeRangePage() {
  const whatsapp = whatsappLink(HOME_WHATSAPP_MESSAGE);
  return (
    <div className="bg-canvas">
      <BreadcrumbJsonLd items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Home & small business" }]} />
      {/* Hero, laid out like the BESS catalogue hero: title and actions above a full-width product lineup */}
      <section className="pt-8 pb-16 lg:pt-10 lg:pb-24">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="text-small text-ink-3">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="hover:text-ink">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink-2">
                Home &amp; small business
              </li>
            </ol>
          </nav>
          <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-6">
            <LineReveal
              as="h1"
              onLoad
              lines={["Lithium power backup", "for homes and shops"]}
              emphasisIndex={1}
              emphasisClassName="font-[500] text-lithon-blue"
              className="text-display-l text-ink lg:col-span-7"
            />
            <div className="lg:col-span-5">
              <p className="text-lead text-ink-2">
                Lithium batteries and inverters for homes, shops and small offices. Replace a lead-acid battery, add backup for power cuts, or store your solar.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="#finder" arrow>
                  Open the calculator
                </Button>
                <Button href="#range" variant="tertiary">
                  See the range
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-16">
            <HomeRangeLineup />
          </div>
          <div className="mt-10 lg:mt-12">
            <HomeRangeStats />
          </div>
        </div>
      </section>

      {/* Which one do I need? */}
      <section aria-labelledby="guide-title" className="section">
        <div className="container-site">
          <SectionIntro title={<span id="guide-title">Which one do I need?</span>} lead="Start from where you are today." split className="mb-8 lg:mb-10" />
          <Reveal>
            <ol className="border-t border-line">
              {GUIDE.map((g) => (
                <li key={g.href} className="border-b border-line">
                  <a href={g.href} className="group grid gap-2 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue md:grid-cols-12 md:items-baseline md:gap-6">
                    <span className="text-heading-3 text-ink group-hover:text-lithon-blue md:col-span-4">{g.need}</span>
                    <span className="text-body text-ink-2 md:col-span-5">{g.answer}</span>
                    <span className="inline-flex items-center gap-2 text-small font-[500] text-lithon-blue md:col-span-3 md:justify-end">
                      {g.to}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Backup finder */}
      <section id="finder" aria-labelledby="finder-title" className="section scroll-mt-20 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro
            title={<span id="finder-title">Home &amp; small business calculator</span>}
            lead="What do you want to run in a power cut? Add your appliances and choose how many hours of backup you need. We will suggest a system."
            split
            className="mb-8 lg:mb-10"
          />
          <BackupFinder />
        </div>
      </section>

      {/* The range */}
      <section id="range" aria-labelledby="range-title" className="scroll-mt-20 pt-20 lg:pt-28">
        <div className="container-site">
          <SectionIntro title={<span id="range-title">The home range</span>} lead="Lithium batteries, inverters and solar hybrids, all with LiFePO4 cells." split className="mb-6 lg:mb-8" />
          <HomeRangeBrowser />
          <p className="mt-14 border-t border-line py-6 text-small text-ink-3">Images are representative. Models, specifications and features may change without notice.</p>
        </div>
      </section>

      {/* Lithium vs lead-acid: the page's one dark band (design.md §11) */}
      <LeadAcidBand />

      {/* Inside the 5 kW Premium (owner, 26 Dec 2026; open points in CLAIMS_REVIEW.md item 26), then inside a "typical" LFP cell */}
      <section aria-labelledby="inside-title" className="section-tight">
        <div className="container-site">
          <SectionIntro
            title={<span id="inside-title">What is inside a home battery</span>}
            lead="The 5 kW Premium, taken apart: LiFePO4 cells, a battery management system, a DC breaker and a display, in one wall-mount case."
            split
            className="mb-8 lg:mb-10"
          />
          <PremiumTeardown />
          <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-12">
            <MediaFrame
              src="/images/factory/line/open-pack.webp"
              alt="Open 5 kW Premium battery showing rows of cells joined by metal busbars and sensing wires"
              ratio="5/4"
              sizes="(min-width: 640px) 50vw, 100vw"
              caption="The 5 kW Premium on the assembly line, wired and ready for its cover"
            />
            <MediaFrame
              src="/images/factory/line/finished-pack.webp"
              alt="Technician's hands holding the white front cover, with its round display, on a 5 kW Premium battery"
              ratio="5/4"
              sizes="(min-width: 640px) 50vw, 100vw"
              caption="The front cover and display going on"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="cell-title" className="section-tight bg-canvas-warm">
        <div className="container-site">
          <SectionIntro
            title={<span id="cell-title">What happens inside an LFP cell</span>}
            lead="Charge and discharge a typical lithium iron phosphate cell and watch lithium move between the electrodes."
            split
            className="mb-8 lg:mb-10"
          />
          <div className="mx-auto max-w-[1040px]">
            <CellLab />
          </div>
        </div>
      </section>

      {/* How to buy */}
      <section aria-labelledby="buy-title" className="section-tight">
        <div className="container-site">
          <SectionIntro title={<span id="buy-title">How to buy</span>} className="mb-8" />
          <div className="grid gap-x-6 border-t border-line md:grid-cols-3">
            <div className="border-b border-line py-7 md:border-b-0">
              <h3 className="text-heading-3 text-ink">Talk to us</h3>
              <p className="mt-2 text-body text-ink-2">
                Call{" "}
                <a href={TOLL_FREE_HREF} className={link}>
                  {TOLL_FREE}
                </a>{" "}
                or{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                  message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
                . We will help you choose a model.
              </p>
            </div>
            <div className="border-b border-line py-7 md:border-b-0">
              <h3 className="text-heading-3 text-ink">Buy from a dealer</h3>
              <p className="mt-2 text-body text-ink-2">Lith-On dealers and distributors sell and install the home range. Ask us for the dealer nearest you.</p>
            </div>
            <div className="py-7">
              <h3 className="text-heading-3 text-ink">Sell Lith-On</h3>
              <p className="mt-2 text-body text-ink-2">
                Battery shops, electricians and solar installers can{" "}
                <Link href="/distributor" className={link}>
                  become a Lith-On dealer
                </Link>
                .
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-[72ch] border-t border-line pt-5 text-small text-ink-3">
            Warranty conditions: surge protection (SPD), fuses, earthing and lightning protection must be installed for warranty claims. Inverters are not returnable.
          </p>
        </div>
      </section>

      <ClientNames className="border-t border-line" />

      <ClosingCTA
        variant="inline"
        title={["Not sure which system you need?"]}
        lead="Tell us what you want to run and for how long. We will suggest a model and a dealer near you."
        primary={{ label: "Ask on WhatsApp", href: whatsapp, external: true }}
        secondary={{ label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF }}
      />
    </div>
  );
}
