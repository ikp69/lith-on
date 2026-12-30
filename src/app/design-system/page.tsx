import type { Metadata } from "next";
import Image from "next/image";
import { MonitoringScreens } from "@/components/warranty/MonitoringScreens";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import {
  BentoGrid,
  BentoTile,
  Button,
  ClosingCTA,
  HorizontalRail,
  HotspotFigure,
  ImageCarousel,
  MediaFrame,
  PageHero,
  PhotoNeeded,
  ProofLedger,
  RailItem,
  ScrollStory,
  SectionIntro,
  SpecSheet,
  StatBand,
} from "@/components/system";
import { ContainerExplode } from "@/components/figures/bess-container/figure";
import { BmsChain } from "@/components/figures/bms-chain/figure";
import { ContainerSafety } from "@/components/figures/container-safety/figure";
import { CutoverFigure } from "@/components/figures/cutover/figure";
import { HomeBatteryTeardown } from "@/components/figures/home-battery/figure";
import { HomeHeroCluster } from "@/components/home-range/HomeHeroCluster";
import { HomeLadder } from "@/components/home-range/HomeLadder";
import { HomeRangeLineup } from "@/components/home-range/HomeRangeLineup";
import { HomeRangeStats } from "@/components/home-range/HomeRangeStats";
import { PremiumTeardown } from "@/components/home-range/PremiumTeardown";
import { WhyExpandingBento } from "@/components/home/WhyExpandingBento";
import { WhyLithOnTabs } from "@/components/home/WhyLithOnTabs";
import { IceBatteryShield } from "@/components/figures/icebattery/figure";
import { LfpCell } from "@/components/figures/lfp-cell/figure";
import { CutoverVisual, CyclesVisual, StackVisual, ThermalVisual } from "@/components/home/EngineeringVisuals";
import { ActiveOnView } from "@/components/motion/ActiveOnView";
import { MicrogridVisual } from "@/components/home/ChallengeVisuals";
import { OfficeMap } from "@/components/contact/OfficeMap";
import { CutoverCompare } from "@/components/technology/CutoverCompare";
import { EmsConsole } from "@/components/technology/EmsConsole";
import { ModeConsole } from "@/components/technology/ModeConsole";
import { SolarCycleBento } from "@/components/system/SolarCycleBento";
import { HOME_PRODUCTS } from "@/data/home-products";
import { PRODUCTS_DATA } from "@/data/products";
import { DieselCompareDemo } from "./DieselCompareDemo";
import { GroundsPreview } from "./GroundsPreview";
import { GroundsV2 } from "./GroundsV2";
import { PatternGrounds } from "./PatternGrounds";
import { StackedCardsDemo } from "./StackedCardsDemo";
import { VoltyRoamDemo } from "./VoltyRoamDemo";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

// Preview data comes from the product record, never typed in here.
const MAGNA = PRODUCTS_DATA.find((p) => p.slug === "ci-261") ?? PRODUCTS_DATA[0];

/** Edge-arrow carousel preview: a tall cabinet, and the widest product as the tightest fit between the arrows. */
const TALL = HOME_PRODUCTS.find((p) => p.slug === "7-5kva-off-grid-inverter");
const WIDE = PRODUCTS_DATA.find((p) => p.slug === "max-20hc");
const SIDE_ARROW_SETS = [
  { name: TALL?.name ?? "", images: TALL?.image ? [{ src: TALL.image, alt: TALL.alt ?? TALL.name }, ...(TALL.gallery ?? [])] : [] },
  { name: WIDE?.name ?? "", images: WIDE?.image ? [WIDE.image, ...(WIDE.gallery ?? [])].map((src, i) => ({ src, alt: `${WIDE.name}, view ${i + 1}` })) : [] },
].filter((set) => set.images.length > 1);

/**
 * Internal component showcase for Phase 1 review (design.md §16).
 * Not linked, not in the sitemap, not indexed. Sample copy uses only
 * figures from LITHON_DATA_VAULT.md.
 */
export const metadata: Metadata = {
  title: "Design system (internal)",
  robots: { index: false, follow: false },
};

const TYPE = [
  ["display-xl", "text-display-xl", "Storage built for heat", "88 / 44px · 300"],
  ["display-l", "text-display-l", "Engineered in Noida", "64 / 36px · 300"],
  ["heading-1", "text-heading-1", "Four product families", "48 / 30px · 400"],
  ["heading-2", "text-heading-2", "Sub-20ms cutover", "32 / 24px · 500"],
  ["heading-3", "text-heading-3", "Lith-On C&I 261 kWh", "22 / 19px · 500"],
  ["lead", "text-lead", "One sentence that sets up the section and stops there.", "20 / 17px · 400"],
  ["body", "text-body", "Running text sits at 17px on desktop and 16px on phones, with a 1.65 line height and a 68-character measure for comfortable reading.", "17 / 16px · 400"],
  ["small", "text-small", "Captions and metadata", "14px · 400"],
  ["label", "text-label", "Label or tab", "13px · 600"],
] as const;

const SWATCHES = [
  ["canvas", "#FFFFFF", "bg-canvas"],
  ["canvas-warm", "#EEF0F3", "bg-canvas-warm"],
  ["surface", "#F3F4F6", "bg-surface"],
  ["line", "#E5E7EB", "bg-line"],
  ["ink", "#111827", "bg-ink"],
  ["ink-2", "#4B5563", "bg-ink-2"],
  ["ink-3", "#646B78", "bg-ink-3"],
  ["red ink", "#C2301E", "bg-lithon-red-ink"],
  ["red", "#F74530", "bg-lithon-red"],
  ["blue", "#0B3388", "bg-lithon-blue"],
  ["stage-dark", "#0E1116", "bg-stage-dark"],
] as const;

const PRODUCTS = [
  { name: "Lith-On-50", capacity: "50 kWh", note: "Modular compact cabinet, scalable", img: "/images/products/lithon-module-clean.png" },
  { name: "Lith-On C&I", capacity: "261 kWh", note: "125 kW outdoor all-in-one cabinet", img: "/images/products/bess-cabinet-clean.png" },
  { name: "Max-20HC-5000", capacity: "5,000 kWh", note: "2.5 MW in a 20-ft high-cube container", img: "/images/products/container-bess-clean.png" },
];

function Block({ id, title, note, children }: { id: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line">
      <div className="container-site pt-16 pb-6">
        <p className="text-label text-ink-3">{id}</p>
        <h2 className="mt-2 text-heading-2 text-ink">{title}</h2>
        <p className="mt-2 text-body text-ink-2 measure">{note}</p>
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="bg-canvas">
      <PageHero
        variant="utility"
        title={["Lith-On design system"]}
        lead="Internal preview of every Phase 1 token, component and motion pattern. Not linked or indexed."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Design system" }]}
        extra={
          <nav aria-label="Showcase sections" className="flex flex-wrap gap-x-5 gap-y-2 text-small">
            {["GroundsV2", "Grounds", "Patterns", "Type", "Colour", "Buttons", "Intros", "Heroes", "Media", "Stats", "Bento", "Anatomy", "BMS", "IceBattery", "Cell", "Safety", "HomeBattery", "Factory", "HomeHero", "HomeLadder", "WhyTabs", "WhyBento2", "Rails", "Modes", "Stacked", "SolarCycle", "Microgrid", "Story", "Closing", "Motion", "WordReveal", "Volty", "Offices", "HomeProductDetails", "DieselCompare"].map((s) => (
              <a key={s} href={`#${s}`} className="text-lithon-blue underline-offset-4 hover:underline">
                {s}
              </a>
            ))}
            <Link href="/design-system/images" className="text-lithon-blue underline-offset-4 hover:underline">
              Image swap review →
            </Link>
          </nav>
        }
      />

      <Block
        id="GroundsV2"
        title="Section grounds v2 (preview)"
        note="Proposed 4 Dec 2026 to lower the site's overall lightness: five light tinted grounds and one deep-blue band, with no dark footer. Not yet in design.md. Switch the trial on to see them on the home page in this browser."
      >
        <GroundsV2 />
      </Block>

      <Block id="Grounds" title="Section grounds" note="Approved 29 Nov 2026. canvas-warm is now #EEF0F3 (cool, 6% under white) and ink-3 is #646B78 so muted text holds 4.5:1 on it. One strong ground (stage-dark, ink or blue) per page body, never right under the hero and never the closing section.">
        <GroundsPreview />
      </Block>

      <Block id="Patterns" title="Pattern grounds" note="Approved 29 Nov 2026. One patterned section per page, via the ground-pattern and pattern-* classes in globals.css (pattern-on-dark on dark grounds, pattern-fade to clear the heading). Never animated, never behind photographs, maps or diagrams.">
        <PatternGrounds />
      </Block>

      <Block id="Type" title="Typography" note="Manrope only. Sizes are fluid between 375px and 1440px. Monospace is reserved for model codes inside spec tables.">
        <div className="container-site pb-16">
          <ul className="divide-y divide-line border-y border-line">
            {TYPE.map(([token, cls, sample, spec]) => (
              <li key={token} className="grid grid-cols-1 gap-2 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-6">
                <span className="text-label text-ink-3 lg:col-span-2">{token}</span>
                <span className={`${cls} text-ink lg:col-span-8 [overflow-wrap:break-word] min-w-0`}>{sample}</span>
                <span className="text-small text-ink-3 lg:col-span-2 lg:text-right">{spec}</span>
              </li>
            ))}
            <li className="grid grid-cols-1 gap-2 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-6">
              <span className="text-label text-ink-3 lg:col-span-2">stat-xl / stat-l</span>
              <span className="tabular text-stat-xl text-ink lg:col-span-8">
                250<span className="ml-1 text-[0.32em] font-[500]">MWh</span>
              </span>
              <span className="text-small text-ink-3 lg:col-span-2 lg:text-right">120 / 64px · tabular</span>
            </li>
          </ul>
          <p className="mt-6 text-small text-ink-3">
            The two-tone headline (one line in Lith-On Blue at weight 500) appears once per page, for its main statement.
          </p>
        </div>
      </Block>

      <Block id="Colour" title="Colour roles" note="Light-first. Red ink for the primary action and one key figure; blue for links and technical highlights; stage-dark for at most one photographic band per page.">
        <div className="container-site grid grid-cols-2 gap-4 pb-16 sm:grid-cols-4 lg:grid-cols-6">
          {SWATCHES.map(([name, hex, cls]) => (
            <div key={name}>
              <div className={`h-20 rounded-control border border-line ${cls}`} />
              <p className="mt-2 text-label text-ink">{name}</p>
              <p className="text-small text-ink-3 tabular">{hex}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block id="Buttons" title="Buttons" note="Three variants, 48px (40px small). Never two filled buttons side by side. Focus rings are blue on light and white on dark.">
        <div className="container-site grid gap-6 pb-16 lg:grid-cols-2">
          <div className="rounded-media border border-line p-8">
            <p className="mb-6 text-label text-ink-3">On light</p>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/contact" arrow>
                Request sizing
              </Button>
              <Button href="/products" variant="secondary">
                View products
              </Button>
              <Button href="/technology" variant="tertiary">
                How IceBattery works
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button size="sm">Small primary</Button>
              <Button variant="secondary" size="sm">
                Small secondary
              </Button>
              <Button disabled>Disabled</Button>
              <Button loading>Sending</Button>
            </div>
          </div>
          <div className="rounded-media bg-stage-dark p-8">
            <p className="mb-6 text-label text-on-dark-2">On dark</p>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/contact" tone="dark" arrow>
                Request sizing
              </Button>
              <Button href="/products" variant="secondary" tone="dark">
                View products
              </Button>
              <Button href="/technology" variant="tertiary" tone="dark">
                How IceBattery works
              </Button>
            </div>
          </div>
        </div>
      </Block>

      <Block id="Intros" title="SectionIntro" note="Heading plus an optional one-sentence lead. No eyebrow pill, no icon. Stacked, split or centred.">
        <div className="container-site space-y-4 pb-10">
          <SectionIntro title="Four product families, one engineering standard" lead="From a 50 kWh cabinet to a 5 MWh container, every system is assembled and tested in Ghaziabad." />
          <SectionIntro split title="Made in a 20,000 sq. ft. plant" lead="250 MWh of annual capacity: 50 MWh of complete BESS and 200 MWh of battery packs." />
          <SectionIntro align="center" title="Proven in the field" lead="500+ MWh deployed across 25+ countries." />
        </div>
      </Block>

      <Block id="Heroes" title="PageHero: four variants" note="Product (homepage, products), Image (solutions, industries, about), Editorial (technology, why Lith-On), Utility (contact, legal).">
        <div className="space-y-10 pb-16">
          <p className="container-site text-label text-ink-3">1 · Product</p>
          <PageHero
            variant="product"
            display="xl"
            title={["Storage that", "keeps running at 60°C"]}
            emphasisLine={1}
            lead="Industrial battery energy storage, engineered and manufactured in Ghaziabad."
            primary={{ label: "Request sizing", href: "/contact" }}
            secondary={{ label: "Explore products", href: "/products" }}
            product={{ src: "/images/products/bess-cabinet-clean.png", alt: "Lith-On C&I 261 kWh outdoor BESS cabinet" }}
            scene={{ src: "/images/hero-sec/scene-industrial.webp", alt: "" }}
            footnote="250 MWh annual capacity · 500+ MWh deployed · 25+ countries"
          />
          <p className="container-site text-label text-ink-3">2 · Image</p>
          <PageHero
            variant="image"
            breadcrumb={[{ label: "Home", href: "/" }, { label: "Industries" }]}
            title={["Storage for the sites", "that cannot go dark"]}
            lead="Hospitals, factories, campuses and high-rises across Delhi-NCR and beyond."
            primary={{ label: "Find your sector", href: "/industries" }}
            image={{ src: "/images/industries/hospital-sector.webp", alt: "Hospital entrance with a BESS enclosure" }}
          />
          <p className="container-site text-label text-ink-3">3 · Editorial</p>
          <PageHero
            variant="editorial"
            breadcrumb={[{ label: "Home", href: "/" }, { label: "Technology" }]}
            title={["Engineered in-house,", "from cell to cloud"]}
            lead="Four technologies that let Lith-On systems run hotter, switch faster and last longer."
            index={[
              { label: "IceBattery® ceramic shield", href: "#IceBattery" },
              { label: "Sub-20ms cutover", href: "#Cutover" },
              { label: "In-house BMS, PCS and EMS", href: "#BMS" },
              { label: "Tier-1 LiFePO4 cells", href: "#Cell" },
            ]}
          />
          <p className="container-site text-label text-ink-3">4 · Utility</p>
          <PageHero
            variant="utility"
            breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
            title={["Talk to our Noida engineers"]}
            lead="Sizing, distribution or warranty support. We reply from the plant."
          />
        </div>
      </Block>

      <Block id="Media" title="MediaFrame" note="Photographs fill and crop; product cut-outs sit whole on the surface stage. Parallax is for full-bleed photography only. Hover zoom applies inside a group (cards, rails).">
        <div className="container-site grid gap-6 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MediaFrame src="/images/industries/industrial-sector.webp" alt="Factory with BESS enclosures" ratio="16/10" parallax caption="Photograph frame with parallax (M6)." />
          </div>
          <div className="lg:col-span-5">
            <MediaFrame src="/images/products/bess-cabinet-clean.png" alt="C&I cabinet" ratio="4/5" cutout caption="Cut-out on the surface stage, never cropped." />
          </div>
        </div>
      </Block>

      <Block id="Stats" title="Stat and StatBand" note="Open band with hairlines, Manrope tabular figures, count-up (M3) for numbers that start below the fold. The dark version is this page's single stage-dark band.">
        <div className="container-site pb-14">
          <StatBand
            stats={[
              { value: 250, unit: "MWh", label: "Annual manufacturing capacity", note: "Ghaziabad plant" },
              { value: 20000, unit: "sq. ft.", label: "Assembly and testing plant" },
              { value: 500, unit: "+ MWh", label: "Deployed globally" },
              { value: 25, unit: "+", label: "Countries" },
            ]}
          />
        </div>
        <div className="bg-stage-dark">
          <div className="container-site section-tight">
            <StatBand
              tone="dark"
              stats={[
                { value: 20, prefix: "<", unit: "ms", label: "Grid-to-island cutover" },
                { value: 8000, unit: "+ cycles", label: "C&I, at 88–90% depth of discharge" },
                { value: 10, unit: "years", label: "Manufacturer warranty" },
              ]}
            />
          </div>
        </div>
      </Block>

      <Block id="Bento" title="BentoGrid" note="Asymmetric tiles instead of equal card rows. Tiles can be plain (no box), warm, surface, dark or media, or since 19 Dec 2026 the gradient tiles wash, tint-red, blue and red (see the next block and design.md §11).">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={7} rows={2} surface="media" wide>
              <MediaFrame src="/images/industries/commercial-sector.webp" alt="Commercial campus with BESS enclosures" fill rounded={false} />
            </BentoTile>
            <BentoTile cols={5} surface="wash">
              <p className="text-label text-ink-3">IceBattery®</p>
              <p className="mt-4 tabular text-stat-l text-ink">15–30°C</p>
              <p className="mt-2 text-body text-ink-2">Lower internal cabinet temperature with a 300–400µm ceramic coating.</p>
            </BentoTile>
            <BentoTile cols={5} surface="plain" className="border-t border-line pt-6">
              <p className="text-label text-ink-3">Plain tile, no box</p>
              <p className="mt-4 text-heading-3 text-ink">In-house BMS, PCS and EMS on one controller.</p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block
        id="BentoGradient"
        title="BentoGrid with gradient tiles"
        note="Approved by the owner 19 Dec 2026 (design.md §11 'Gradient bento tiles'); on /design-system only until each live page is reviewed. Surfaces: wash (pale blue gradient), tint-red (pale warm gradient), blue (deep Lith-On blue gradient) and red (red gradient), with optional decorative rings. At most one blue and one red tile per grid, never side by side or stacked; no red on the blue tile; no button on the red tile. The Anatomy side panels below use the blue tile. Every figure from LITHON_DATA_VAULT.md."
      >
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={4} rows={2} surface="blue" wide className="flex flex-col">
              <p className="text-label text-ink-3">Utility scale</p>
              <h3 className="mt-3 text-heading-2 text-ink">Max-20HC-5000</h3>
              <p className="mt-2 max-w-[32ch] text-body text-ink-2">5,000 kWh and 2.5 MW in one 20-foot high-cube container.</p>
              <div className="relative mt-auto aspect-[4/3] w-full">
                <Image src="/images/vivek/products/max-20hc-angle-square-trim.webp" alt="Max-20HC-5000 battery container, three-quarter view" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-contain object-bottom" />
              </div>
            </BentoTile>
            <BentoTile cols={8} surface="wash" wide className="flex flex-col justify-between gap-8">
              <div aria-hidden="true" className="tile-rings pointer-events-none absolute inset-0" />
              <div className="relative max-w-[40ch]">
                <p className="text-label text-ink-3">IceBattery®</p>
                <h3 className="mt-3 text-heading-2 text-ink">A ceramic coat that keeps the cabinet cool</h3>
                <p className="mt-2 text-body text-ink-2">A 300–400 µm coating reflects sunlight and radiates heat to the sky.</p>
              </div>
              <p className="relative tabular text-stat-l text-lithon-blue">15–30 °C cooler</p>
            </BentoTile>
            <BentoTile cols={4} surface="tint-red" className="flex flex-col justify-between gap-6">
              <p className="text-label text-ink-3">Deployed</p>
              <div>
                <p className="tabular text-stat-l text-ink">500+ MWh</p>
                <p className="mt-2 text-body text-ink-2">Deployed globally, with exports to 25+ countries.</p>
              </div>
            </BentoTile>
            <BentoTile cols={4} surface="red" className="flex flex-col justify-between gap-6">
              <div aria-hidden="true" className="tile-rings pointer-events-none absolute inset-0" />
              <p className="relative text-label text-ink-3">Grid-to-battery cutover</p>
              <div className="relative">
                <p className="tabular text-stat-l text-ink">&lt;20 ms</p>
                <p className="mt-2 text-body text-ink-2">Within one 50 Hz cycle, so servers and pumps keep running.</p>
              </div>
            </BentoTile>
            <BentoTile cols={7} surface="wash" className="flex flex-col justify-between gap-6">
              <p className="text-label text-ink-3">Standards</p>
              <ul className="flex flex-wrap gap-2">
                {["IEC 61508", "IEC 61850", "BIS"].map((s) => (
                  <li key={s} className="rounded-full border border-line bg-white/70 px-4 py-2 text-body text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </BentoTile>
            <BentoTile cols={5} surface="tint-red" className="flex flex-col justify-between gap-6">
              <p className="text-label text-ink-3">Ghaziabad plant</p>
              <div>
                <p className="tabular text-stat-l text-ink">250 MWh</p>
                <p className="mt-2 text-body text-ink-2">Annual production capacity: 50 MWh BESS and 200 MWh battery packs.</p>
              </div>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="Anatomy" title="Anatomy figure: container explode" note="On /technology#cutaway and the homepage engineering tabs since 12 Dec 2026. Isometric explode built with the Anatomy kit (src/components/iso): container, rack, module, cell, with a zoom per level and an idle tour. Counts and energy are computed from the BESS.engineer reference container (CC BY 4.0); the CC BY credit always shows. Full-width and bento previews on /design-system/anatomy.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <ContainerExplode credit="short" />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">Inside the container</p>
              <div>
                <p className="tabular text-stat-l">4,992</p>
                <p className="mt-2 text-body text-white/80">LFP cells in 12 racks, from 5.02 MWh down to one 1 kWh cell in four steps.</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="BMS" title="Anatomy figure: BMS chain" note="On /technology#bms since 12 Dec 2026. One rack and the container controller: module boards (BMU) report to the rack controller (BCU), which reports to the container controller (BAU), the only layer that talks to EMS, PCS, HVAC and fire. Since 14 Dec 2026 the EMS terminal feeds an EMS controller with a cellular antenna up to cloud SCADA, so all four in-house control layers (BMS, PCS, EMS, SCADA) and fire appear (content/technology.md §4). 'Hot cell' plays the fault path: BMU flags it, BCU opens the rack contactor, BAU alerts EMS and PCS, EMS raises a SCADA cloud alarm (content/faqs.md). BMS roles and counts from BESS.engineer (CC BY 4.0). Balancing follows our technology page (three-tier active), not BESS.engineer (passive), by owner decision 12 Dec 2026.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <BmsChain credit="short" />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">Who owns cell safety</p>
              <div>
                <p className="tabular text-stat-l">3 tiers</p>
                <p className="mt-2 text-body text-white/80">48 module boards, 12 rack controllers and one container controller watch 4,992 cells. The BMS, not the PCS or EMS, opens the rack.</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy#bms" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="IceBattery" title="Anatomy figure: IceBattery® shield" note="On /technology#icebattery since 12 Dec 2026, in place of the ThermalStep scroll story. One cabinet, front cut away, bare steel against coated. Figures from LITHON_DATA_VAULT.md §2: 300–400 µm coating, emissivity above 0.92 in the 8–13 µm window, 15–30 °C cooler inside, full power to 60 °C, more than 20% less cooling energy. Warm tints only show heat.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <IceBatteryShield />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">IceBattery®</p>
              <div>
                <p className="tabular text-stat-l">15–30 °C</p>
                <p className="mt-2 text-body text-white/80">Cooler inside the cabinet, from a 300–400 µm ceramic coating that reflects sunlight and radiates heat to the sky.</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy#ice" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="Cutover" title="Anatomy figure: grid-to-battery cutover" note="On the homepage engineering tabs and /technology#waveform since 14 Dec 2026 (owner decision), replacing CutoverVisual and CutoverCompare. A schematic site on one plinth: grid supply kiosk, PCS with a grid contactor on its roof, battery cabinet and a server rack, joined by floor cables, with a display board tracing the supply voltage at the load. 'Grid fails': the grid lamp turns red, the contactor lifts, power runs from the battery, and the trace turns from grey to blue across a one-cycle band marked &lt; 20 ms; the server lights never go out. Only figure: &lt; 20 ms (LITHON_DATA_VAULT.md §2); one 50 Hz cycle is 20 ms. The trace is slowed down and labelled so.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <CutoverFigure />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">Grid-to-battery cutover</p>
              <div>
                <p className="tabular text-stat-l">&lt;20 ms</p>
                <p className="mt-2 text-body text-white/80">Within one 50 Hz cycle, so lifts, servers and pumps keep running.</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy#cutover" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="Cell" title="Anatomy figure: LFP cell layers" note="On /technology#lifepo4 since 12 Dec 2026. Exploded layer stack: LFP cathode, separator in electrolyte, graphite anode, with lithium ions crossing and electrons going round the outside circuit; Charge and Discharge. Layers, ≈3.2 V and the thermal-runaway onsets (≈270 °C LFP, 150–210 °C NMC) from BESS.engineer (CC BY 4.0); no cobalt or nickel and 8,000+ cycles from LITHON_DATA_VAULT.md. Cell format (prismatic, pouch) is not shown because no source states it.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <LfpCell credit="short" />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">LFP chemistry</p>
              <div>
                <p className="tabular text-stat-l">≈ 270 °C</p>
                <p className="mt-2 text-body text-white/80">Thermal-runaway onset of an LFP cell, against 150–210 °C for NMC (BESS.engineer).</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy#cell" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="Safety" title="Anatomy figure: container safety" note="On /technology#safety since 12 Dec 2026, labelled as a typical BESS container (owner decision). One container, front wall cut away: side-mounted HVAC (15–35 °C), fire and gas detection, alarm, fire panel, E-stop, exhaust fan and flame-arrested inlet (NFPA 69), deflagration panels (NFPA 68). Three states shown separately: BESS.engineer gives no order of operation and few positions, so positions are schematic. Lith-On's own fire system (aerosol or clean agent, multi-gas detection) is not drawn: no source shows its layout.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <ContainerSafety credit="short" />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">Container safety</p>
              <div>
                <p className="tabular text-stat-l">15–35 °C</p>
                <p className="mt-2 text-body text-white/80">The HVAC band for the cells. Detection, purge and deflagration venting handle the abnormal cases.</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy#safety" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="HomeBattery" title="Anatomy figure: typical home battery" note="On /products/home from 14 to 26 Dec 2026, then replaced by the 5 kW Premium exploded view below. Kept for reference. A typical wall-mounted LFP home battery (AGENTS.md 'typical' figures): assembled, cover off (BMS board, DC breaker, terminals), cell modules out. No dimensions or ratings beyond Lith-On's own 6,000+ residential cycles.">
        <div className="container-site pb-16">
          <BentoGrid>
            <BentoTile cols={8} rows={2} surface="plain" wide>
              <HomeBatteryTeardown />
            </BentoTile>
            <BentoTile cols={4} rows={2} surface="blue" className="flex flex-col justify-between">
              <p className="text-label text-white/70">Home battery</p>
              <div>
                <p className="tabular text-stat-l">6,000+</p>
                <p className="mt-2 text-body text-white/80">Cycles for Lith-On residential units, at 88–90% depth of discharge.</p>
              </div>
              <p className="text-body">
                <Link href="/design-system/anatomy#home" className="text-white underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  Open the full-width preview
                </Link>
              </p>
            </BentoTile>
          </BentoGrid>
        </div>
      </Block>

      <Block id="PremiumTeardown" title="Exploded view: 5 kW Premium battery, 51.2 V (live on /products/home)" note="On /products/home since 26 Dec 2026 (owner decision), in place of the typical home battery above. Labels are page text: around the drawing from 1280px, a numbered list below that. Still to confirm: that this is the real internal layout; the cell count (20 cells are drawn, a 51.2 V LFP pack has 16); the side vents and the separate terminal plate, which the product photos do not show. Left out as unconfirmed: Grade-A cells, laser-welded pure copper busbars, powder-coated steel.">
        <div className="container-site pb-16">
          <PremiumTeardown />
        </div>
      </Block>

      <Block id="Retired" title="Retired: homepage engineering diagrams (reference)" note="Used in the homepage engineering tabs (HOME-05) until 14 Dec 2026, when Anatomy figures replaced them (IceBattery shield, cutover, LFP cell layers, BMS chain). CutoverCompare was the /technology#waveform figure until the same day. Kept for reference only; not on any live page. Each draws once when it scrolls into view (M7). Sources: src/components/home/EngineeringVisuals.tsx, src/components/technology/CutoverCompare.tsx.">
        <div className="container-site grid gap-6 pb-16 md:grid-cols-2">
          <figure>
            <ActiveOnView className="relative flex aspect-[480/300] flex-col justify-center rounded-media bg-stage-dark p-6 text-on-dark">
              <ThermalVisual />
            </ActiveOnView>
            <figcaption className="mt-3 text-small text-ink-3">ThermalVisual: IceBattery® tab, the homepage&rsquo;s dark stage</figcaption>
          </figure>
          <figure>
            <ActiveOnView className="flex aspect-[480/300] flex-col justify-center rounded-media bg-white p-6">
              <div className="aspect-[400/150] w-full">
                <CutoverVisual />
              </div>
            </ActiveOnView>
            <figcaption className="mt-3 text-small text-ink-3">CutoverVisual: grid-to-battery tab</figcaption>
          </figure>
          <figure>
            <ActiveOnView className="flex flex-col justify-center rounded-media bg-white p-6">
              <CyclesVisual />
              <p className="mt-3 text-[13px] text-ink-3">Each mark is 100 cycles</p>
            </ActiveOnView>
            <figcaption className="mt-3 text-small text-ink-3">CyclesVisual: LFP cells tab, 8,000+ cycles</figcaption>
          </figure>
          <figure className="md:col-span-2">
            <ActiveOnView className="rounded-media bg-white p-6 lg:p-8">
              <StackVisual />
            </ActiveOnView>
            <figcaption className="mt-3 text-small text-ink-3">StackVisual: control and safety tab, four in-house layers plus fire suppression</figcaption>
          </figure>
          <figure className="md:col-span-2">
            <div className="rounded-media bg-white p-6 lg:p-8">
              <CutoverCompare />
            </div>
            <figcaption className="mt-3 text-small text-ink-3">CutoverCompare: /technology#waveform, Lith-On against a diesel generator</figcaption>
          </figure>
        </div>
      </Block>

      <Block id="Factory" title="Factory sketch: Ghaziabad line (internal, assumed cycle times)" note="Internal only, 12 Dec 2026. A Factory Skill simulation (three.js, about 1 MB, loads only when you scroll here). Only the 250 MWh a year is a Lith-On figure. Stations, cycle times, 300 working days, 2 shifts, 52 kWh modules and 261 kWh cabinets are assumptions in tools/factory/ghaziabad-spec.js, to replace with real production data. Sized by the skill's rule, the line forecasts about 24 modules a day against 16 needed; the constraint is the cabinet commissioning test. Not for any live page.">
        <div className="container-site space-y-3 pb-16">
          <iframe
            src="/sketches/ghaziabad-line.html?assemble=0"
            title="Ghaziabad line simulation with assumed cycle times, for internal review"
            loading="lazy"
            className="aspect-[16/9] w-full rounded-media border border-line bg-surface"
          />
          <p className="text-small text-ink-3">
            <a href="/sketches/ghaziabad-line.html" className="text-lithon-blue underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue">
              Open the simulation full screen
            </a>{" "}
            (click a station to change machines or cycle time).
          </p>
        </div>
      </Block>

      <Block
        id="HomeHero"
        title="Home range hero: grouped products and fact strip"
        note="19 Dec 2026, owner decision: C is live on /products/home; B was not chosen and stays here for reference only. A: the live lineup (products side by side, names under each). B: the same four products overlapping in one group, tallest at the back, like a retail banner; names and real heights move to a numbered list under the stage, and hovering or focusing a name brings that product forward. C: the four hero facts with a drawing each that plays when the strip scrolls into view (cells filling, a cycle dial, five warranty years, one dot per product by family). No new figures: everything comes from src/data/home-products.ts. Scroll away and back to replay C."
      >
        <div className="container-site space-y-16 pb-20">
          <div>
            <p className="mb-4 text-label text-ink-3">A · Live now: side-by-side lineup</p>
            <HomeRangeLineup />
          </div>
          <div>
            <p className="mb-4 text-label text-ink-3">B · Not chosen (19 Dec 2026): overlapping group</p>
            <HomeHeroCluster />
          </div>
          <div>
            <p className="mb-4 text-label text-ink-3">C · Live on /products/home: fact strip with drawings</p>
            <HomeRangeStats replay />
          </div>
        </div>
      </Block>

      <Block id="HomeLadder" title="House ladder: home range, small to large (proposed, review)" note="Proposed 14 Dec 2026 for /products/home, right after the hero. The home-audience version of the homepage product rail: instead of a kWh axis, a two-storey cutaway of a typical home at night during a power cut. It opens on the 'Power cut' pill: no inverter, every room dark, no Lith-On unit on the wall. Each stop then lights the rooms the system backs up (lamp light) and turns the appliances it runs blue; rooms without backup stay dark. Axis: Power cut → 1 → 2 → 3 → 5 → 7.5 → 10 kVA → Solar. 7.5 and 10 kVA light the upper floor ('for large homes', catalogue) and add no appliance; they show photo placeholders until photos arrive. The solar stop turns to daytime: panels working, grid line exporting. Arched cards on off-white; native swipe rail, never pinned; axis and rail stay in step. Facts from src/data/home-products.ts only. Colours: design.md §3a (home-range illustration colours).">
        <section aria-labelledby="ladder-title" className="container-site pb-20">
          <HomeLadder />
        </section>
      </Block>

      <Block
        id="WhyTabs"
        title="Why Lith-On: business and home tabs (approved 17 Dec 2026, replaced the same day by WhyBento2)"
        note="Approved 17 Dec 2026; replaced the homepage 'Why Lith-On' section (WhyBento) so it serves both audiences. One heading, two tabs using the design.md §2a labels. 'For business & utilities' is today's section unchanged. 'For homes & shops' fills the same four slots from the home range: facts list, a short paragraph with 'See the home range', the four home cut-outs with their ranges, and a lithium-against-lead-acid strip in place of the certifications. Facts only from src/data/home-products.ts and src/data/comparisons.ts."
      >
        <div className="container-site pb-6">
          <p className="text-label text-ink-3">Desktop view (this window at 1024px or wider)</p>
        </div>
        <div className="bg-canvas py-12 lg:py-20">
          <div className="container-site">
            <WhyLithOnTabs />
          </div>
        </div>

        <div className="container-site pt-12 pb-20">
          <p className="text-label text-ink-3">Phone view, 390px (scroll inside each frame)</p>
          <div className="mt-4 flex flex-wrap gap-8">
            {[
              { tab: "business", label: "Opens on: For business & utilities" },
              { tab: "home", label: "Opens on: For homes & shops" },
            ].map((f) => (
              <figure key={f.tab} className="m-0">
                <iframe
                  title={`Why Lith-On section on a phone, ${f.tab} tab`}
                  src={`/design-system/why${f.tab === "home" ? "?tab=home" : ""}#why-lithon-title`}
                  loading="lazy"
                  className="h-[760px] w-[390px] max-w-full rounded-[28px] border-8 border-ink bg-canvas"
                />
                <figcaption className="mt-2 text-small text-ink-2">{f.label}</figcaption>
              </figure>
            ))}
          </div>

          <h3 className="mt-14 text-heading-3 text-ink">How it works</h3>
          <dl className="mt-4 grid max-w-[880px] gap-x-10 gap-y-5 text-body sm:grid-cols-2">
            <div>
              <dt className="font-[500] text-ink">Desktop</dt>
              <dd className="mt-1 text-ink-2">
                The tab switch sits on the heading line, at the right. Below it the 6/6 split stays: facts and words left, product frame and proof
                strip right. Both panels share one grid cell, so the section keeps the taller panel&apos;s height and the page never jumps when the
                tab changes. The swap is a 300 ms fade (none with reduced motion).
              </dd>
            </div>
            <div>
              <dt className="font-[500] text-ink">Phone</dt>
              <dd className="mt-1 text-ink-2">
                The switch drops under the heading as a full-width two-half control (44px tall). The panel stacks: facts, words, product frame
                (two by two), proof strip. Only the chosen panel takes space, so the shorter home tab leaves no gap; the page below moves up
                by that difference, which is fine because the visitor is looking at the switch when it happens. VOLTY is one pose for the whole section, moved onto the
                active tab&apos;s frame, so a tab switch never sends him away and back.
              </dd>
            </div>
            <div>
              <dt className="font-[500] text-ink">Which tab opens first</dt>
              <dd className="mt-1 text-ink-2">
                Business, as today. Once live it can follow the visitor&apos;s choice: the hero&apos;s &quot;Power backup for your home or
                shop&quot; link, the homepage doors and VOLTY&apos;s &quot;Business or home?&quot; pills could open the home tab.
              </dd>
            </div>
            <div>
              <dt className="font-[500] text-ink">Access and search</dt>
              <dd className="mt-1 text-ink-2">
                Real ARIA tabs: arrow keys, Home and End move between them; only the selected tab is in the tab order. Both panels are in the
                HTML, so search engines read both; the hidden one is inert and invisible to screen readers.
              </dd>
            </div>
          </dl>
        </div>
      </Block>

      <Block
        id="WhyBento2"
        title="Why Lith-On as an expanding bento (approved 17 Dec 2026, live on the homepage)"
        note="Proposed 17 Dec 2026 as the next version of the homepage 'Why Lith-On'. Same two audience tabs; each tab is a bento of five tiles with one always open. Tap a small tile and it moves to the top-left and grows to 2×2 with its full detail, while the open one shrinks and the rest slide into place (spring, no bounce; instant with reduced motion). Desktop: 4 columns, open tile 2×2. Phone: 2 columns, open tile full width at the top; if it lands above the screen the page scrolls to it. All tile text is in the HTML. Tile grounds: surface, pale blue-grey and white with a hairline, no pastel rainbow. Facts as in WhyTabs plus the typical lead-acid values in src/data/comparisons.ts."
      >
        <div className="container-site pb-6">
          <p className="text-label text-ink-3">Desktop view (this window at 1024px or wider). Tap any small tile.</p>
        </div>
        <section aria-labelledby="why-bento2-title" className="bg-canvas py-12 lg:py-20">
          <div className="container-site">
            <WhyExpandingBento headingId="why-bento2-title" />
          </div>
        </section>
        <div className="container-site pt-12 pb-20">
          <p className="text-label text-ink-3">Phone view, 390px (scroll inside each frame)</p>
          <div className="mt-4 flex flex-wrap gap-8">
            {[
              { q: "?v=bento", label: "Opens on: For business & utilities" },
              { q: "?v=bento&tab=home", label: "Opens on: For homes & shops" },
            ].map((f) => (
              <figure key={f.q} className="m-0">
                <iframe
                  title={`Expanding bento on a phone, ${f.label}`}
                  src={`/design-system/why${f.q}#why-lithon-title`}
                  loading="lazy"
                  className="h-[760px] w-[390px] max-w-full rounded-[28px] border-8 border-ink bg-canvas"
                />
                <figcaption className="mt-2 text-small text-ink-2">{f.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Block>

      <Block id="Rails" title="HorizontalRail" note="First rail: native swipe with snap and previous/next buttons. Second rail: scroll-driven on desktop (M5), pinned while vertical scroll moves the track, which can also be dragged or swiped sideways (28 Dec 2026); native swipe on phones and with reduced motion.">
        <div className="container-site space-y-20 pb-20">
          <HorizontalRail label="Product families (native)">
            {PRODUCTS.map((p) => (
              <RailItem key={p.name} className="w-[78vw] sm:w-[360px]">
                <Link href="/products" className="group block rounded-media focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue">
                  <MediaFrame src={p.img} alt={`${p.name} product image`} ratio="4/5" cutout zoomOnHover />
                  <p className="mt-5 tabular text-heading-2 text-ink">{p.capacity}</p>
                  <p className="mt-1 text-body font-[500] text-ink">{p.name}</p>
                  <p className="text-small text-ink-3">{p.note}</p>
                </Link>
              </RailItem>
            ))}
          </HorizontalRail>

          <HorizontalRail label="Product families (scroll-driven)" scrollDriven header={<SectionIntro title="Scroll-driven rail" lead="On desktop the section pins and vertical scrolling moves the products sideways." reveal={false} />}>
            {PRODUCTS.map((p) => (
              <RailItem key={`${p.name}-sd`} className="w-[78vw] sm:w-[560px]">
                <Link href="/products" className="group block rounded-media focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue">
                  <MediaFrame src={p.img} alt={`${p.name} product image`} ratio="1/1" cutout zoomOnHover />
                  <p className="mt-5 tabular text-heading-2 text-ink">{p.capacity}</p>
                  <p className="mt-1 text-body font-[500] text-ink">{p.name}</p>
                </Link>
              </RailItem>
            ))}
          </HorizontalRail>
        </div>
      </Block>

      <Block id="Modes" title="ModeConsole" note="Approved and live on /technology#stack since 14 Dec 2026, replacing chips + diagram + side text. Heading, lead and a numbered list of the six EMS modes in a side rail (the active row's rule turns blue and its description opens); the same flow drawing on a white stage beside it with a 01 / 06 readout, step bar, previous / next buttons and a legend. The intro sits beside the drawing, not above it, so the drawing stays about 810px wide even on 800px-tall screens. Phones: intro, stage, list. Uses section-tight padding so it fits 1280 × 800.">
        <div className="section-tight bg-canvas-warm">
          <div className="container-site">
            <ModeConsole
              titleId="ds-modes-title"
              title="One control stack, six modes"
              lead="The battery management, power conversion, energy management and SCADA software are all developed by Lith-On."
            />
          </div>
        </div>
      </Block>

      <Block id="Stacked" title="StackedCards (proposed, review)" note="Proposed 14 Dec 2026 (design.md §6, docs/SCREEN_FIT_PLAN.md). After razorpay.com's product stack: on desktop each card sticks under the chip bar, 24px lower than the one before, and is sized from the screen height so one card always fits at 1280 × 800 and 1440 × 900. The chips mark the card on top and jump to any card. Phones, short screens and reduced motion get a plain list. Content from /industries; candidate pages: /industries, /capabilities, /grid-services, /case-studies.">
        <StackedCardsDemo />
      </Block>

      <Block id="SolarCycle" title="SolarCycleBento (live on /solutions)" note="Proposed 21 Dec 2026 for /solutions#solar-cycle, replacing the deck slide. Three tiles, day to night, text on the photo over a scrim (max 60%). Desktop at rest: one seamless picture. Hover, focus or press a tile and the row splits, that tile widens and shows its line, the others narrow; leave the row and it rejoins (900 ms, soft ease-out; design.md §13 &quot;Expanding tiles&quot;). Once in view the row rises as one piece, then the captions rise left to right; nothing loops. Phones and tablets (updated 22 Dec 2026): a swipe row of open tiles, each with the photo on top and the number beside the title and one line below on the pale blue wash ground; bullet points desktop only. Copy from deck slide 5. Open question: the scene shows a house and a cabinet that matches no Lith-On product (see Image swap review, home-story).">
        <div className="container-site pb-20">
          <SolarCycleBento />
        </div>
      </Block>

      <Block id="Microgrid" title="MicrogridVisual (live on /solutions#microgrids and the homepage)" note="Added 22 Dec 2026 to replace the Indian Army cabinet photo in the Microgrids chapter: the only file we have is 772 px wide, so the chapter frame crops and enlarges it about 2x. Same build as the other four chapter diagrams (Diesel, Peak, Backup, Solar): Lith-On blue for the Lith-On response, ink grey for parts that stand by, marked Schematic, no figures. Solar charges the battery, the battery runs the site, the generator is dashed (standby) and the grid sits behind an open switch, labelled &quot;if any&quot;. Draws once when in view, then soft light pulses run along the two blue lines continuously, so power reads as flowing (owner, 22 Dec 2026: an exception to design.md §13 &quot;nothing animates continuously&quot;). Reduced motion: final state, no flow. Left: the 5:4 sticky frame used on /solutions at desktop width. Right: the phone layout. The Army deployment stays in the chapter's &quot;How it works&quot; list.">
        <div className="container-site grid gap-8 pb-20 lg:grid-cols-[3fr_2fr]">
          <figure>
            <ActiveOnView className="relative overflow-hidden rounded-media bg-canvas shadow-card lg:aspect-[5/4]">
              <MicrogridVisual />
            </ActiveOnView>
            <figcaption className="mt-3 text-small text-ink-3">Desktop: the /solutions chapter frame (5:4)</figcaption>
          </figure>
          <figure className="max-w-[360px]">
            <ActiveOnView className="relative overflow-hidden rounded-media bg-canvas shadow-card lg:aspect-[360/400]">
              <MicrogridVisual />
            </ActiveOnView>
            <figcaption className="mt-3 text-small text-ink-3">Narrow frame (360 px), as on phones</figcaption>
          </figure>
        </div>
      </Block>

      <Block id="AutoCarousel" title="ImageCarousel: autoplay (live on /solutions)" note="Added 22 Dec 2026 for /solutions#dc-title, replacing the Magna-UTL catalogue cut-out (owner: any fresh C&amp;I BESS photo is fine). 16:9 frame, the photos' own shape, so nothing is cropped; on /solutions it takes 7 of 12 columns. Slides to the next photo every 5 s; thin edge arrows and dots since 28 Dec 2026 (owner). No pause button (owner, 22 Dec 2026); it stops while hovered or focused and never moves under reduced motion. Props: autoplay, tone=&quot;photo&quot;.">
        <div className="container-site pb-20">
          <div className="relative isolate aspect-[16/9] max-w-3xl overflow-hidden rounded-media bg-surface">
            <ImageCarousel
              autoplay
              tone="photo"
              label="Lith-On C&I battery systems on site"
              sizes="(min-width: 1024px) 60vw, 100vw"
              images={[
                { src: "/images/vivek/products/lt215-outdoor-plant.webp", alt: "Lith-On C&I 261 kWh outdoor cabinet beside a plant building" },
                { src: "/images/vivek/products/magna-ci-260-factory-floor.webp", alt: "Magna C&I cabinet with control display on a factory floor" },
                { src: "/images/vivek/products/lt215-indoor-plant.webp", alt: "Lith-On C&I 261 kWh cabinet inside a plant hall, with more cabinets behind" },
                { src: "/images/vivek/products/lithon-50-factory-floor.webp", alt: "Lith-On-50 cabinet on a factory floor beside electrical panels" },
              ]}
            />
          </div>
        </div>
      </Block>

      <Block id="ProductCarousel" title="ImageCarousel: edge arrows and dots (live)" note="Approved 28 Dec 2026 (owner) and live at the top of the home and business product pages, replacing the arrows-and-dots pill at the bottom. Thin arrows at the left and right edges and small round dots at the bottom, with no pill or circle behind them (second version, after the owner&apos;s reference); swipe on a phone or trackpad, or drag with the mouse. No autoplay. Side room keeps a wide product clear of the arrows. This is the only carousel style on the site; on photographs (tone=&quot;photo&quot;) the arrows and dots are white over a soft edge scrim, as on /solutions and in the closing sections.">
        <div className="container-site grid gap-6 pb-20 lg:grid-cols-2">
          {SIDE_ARROW_SETS.map((set) => (
            <figure key={set.name}>
              <div className="relative isolate aspect-[4/3] overflow-hidden rounded-media bg-surface">
                <ImageCarousel fit="cutout" label={`${set.name} views`} sizes="(min-width: 1024px) 50vw, 100vw" imageClassName="px-14 pt-[9%] pb-[max(9%,3rem)]" images={set.images} />
              </div>
              <figcaption className="mt-3 text-small text-ink-3">{set.name}</figcaption>
            </figure>
          ))}
        </div>
      </Block>

      <Block id="Story" title="ScrollStory" note="Desktop: media stays while chapters scroll past and crossfades per chapter (M4). Phones: stacked chapters, each with its own image.">
        <div className="container-site pb-20">
          <ScrollStory
            chapters={[
              { id: "story-dg", title: "Replace diesel generators", body: "Zero-tailpipe operation through CAQM GRAP Stage II–IV restrictions in Delhi-NCR.", image: { src: "/images/industries/commercial-sector.webp", alt: "Commercial building with BESS enclosures" } },
              { id: "story-peak", title: "Cut peak demand charges", body: "Discharge during demand spikes so the facility stays under its contracted load.", image: { src: "/images/industries/industrial-sector.webp", alt: "Factory with BESS enclosures" } },
              { id: "story-ups", title: "Switch over in under 20 ms", body: "Elevators keep moving and servers keep running when the grid drops.", image: { src: "/images/industries/hospital-sector.webp", alt: "Hospital with BESS" } },
              { id: "story-solar", title: "Store midday solar", body: "Shift rooftop solar surplus into expensive evening tariff hours.", image: { src: "/images/industries/campus-sector.webp", alt: "Campus with BESS" } },
            ]}
          />
        </div>
      </Block>

      <Block id="Hotspots" title="HotspotFigure" note="A genuine product photo with numbered markers; the notes carry the content. Hover, focus or press a marker to highlight its note. Markers scale in once (M7). Copy here comes from the C&I product record.">
        <div className="container-site pb-20">
          <HotspotFigure
            cutout
            image={{ src: MAGNA.image ?? "", alt: "Lith-On C&I 261 kWh outdoor cabinet, front and right side", width: 709, height: 1044 }}
            caption="Lith-On C&I 261 kWh (LO-MC-260)"
            points={[
              { id: "cooling", x: 10, y: 29, title: "Cooling", text: MAGNA.coolingMethod },
              { id: "enclosure", x: 19, y: 46, title: "Enclosure", text: MAGNA.enclosureRating },
              { id: "control", x: 42, y: 41, title: "Cutover", text: MAGNA.switchoverTime },
              { id: "thermal", x: 89, y: 42, title: "Thermal shield", text: MAGNA.thermalTech },
            ]}
          />
        </div>
      </Block>

      <Block id="Ledger" title="ProofLedger" note="Case-study results as an editorial ledger: one hairline row per site, the headline figure large, supporting figures beside it. No cards.">
        <div className="container-site pb-20">
          <ProofLedger
            activeId="residential-society-500"
            entries={[
              {
                id: "invertis-university",
                name: "Invertis University",
                place: "Bareilly, Uttar Pradesh",
                href: "/case-studies/invertis-university",
                stat: { value: 2.26, decimals: 2, prefix: "₹", unit: "Cr a year saved", label: "Campus microgrid with solar" },
                metrics: [
                  ["Before", "₹4.14 Cr a year on diesel generators"],
                  ["After", "₹1.88 Cr a year with storage and solar"],
                ],
              },
              {
                id: "residential-society-500",
                name: "500-flat housing society",
                place: "Gurugram, Delhi-NCR",
                href: "/case-studies/residential-society-500",
                stat: { value: 4.76, decimals: 2, prefix: "₹", unit: "Cr a year saved", label: "Diesel replaced across 14 towers" },
                metrics: [
                  ["System", "7 MWh / 2.4 MW, three hours of full-demand backup"],
                  ["Payback", "About 1.6 years on the incremental cost over diesel"],
                ],
              },
            ]}
          />
        </div>
      </Block>

      <Block id="Specs" title="SpecSheet" note="Grouped specification table from 768px, stacked definition lists on phones, and a sticky model switcher of plain links. No longer on the product pages (28 Dec 2026): they use the ledger in ProductDetails below.">
        <div className="container-site pb-20">
          <SpecSheet
            headingId="ds-specs"
            heading="Specifications"
            productName={MAGNA.name}
            groups={[
              { title: "Electrical", rows: [["Capacity", MAGNA.capacity], ["Power", MAGNA.powerRating], ["AC voltage", MAGNA.acVoltage]] },
              { title: "Mechanical", rows: [["Enclosure", MAGNA.enclosureRating], ["Dimensions", MAGNA.dimensions]] },
            ]}
          />
        </div>
      </Block>

      <Block id="HomeProductDetails" title="Product pages: highlights and specifications (live)" note="Live on /products/[slug] since 28 Dec 2026, for the home range (owner approval) and then the business range (owner request), replacing the plain lists. Highlights on a blue tile with icons, partner products shown as photos, versions side by side, and the front photo with its real width and height drawn on it. Facts from src/data/home-products.ts and src/data/products.ts.">
        <div className="container-site pb-20">
          <Button href="/design-system/product-details" variant="secondary">
            Open the preview
          </Button>
        </div>
      </Block>

      <Block id="DieselCompare" title="One product against one diesel generator" note="Live on the catalogue and product pages since 26 Dec 2026. Tick one product to compare it with a typical diesel generator of similar size. Tick two or three and only the Lith-On products are compared. The Max-20HC-5000 is compared with five 625 kVA generators running together (owner request, 28 Dec 2026). Owner decisions, 26 Dec 2026: round up to standard generator sizes, Magna switchover under 20 ms, generator noise 75–95 dB, and lift and pump starting confirmed.">
        <DieselCompareDemo />
      </Block>

      <Block id="Ems" title="EmsConsole (Stageshow)" note="Illustrative EMS screen, played once when it scrolls into view: the afternoon load crosses contract demand, the mode switches to peak shaving and the battery holds grid import at the line. Reduced motion shows the final frame.">
        <div className="container-site pb-20">
          <EmsConsole className="max-w-[760px]" />
        </div>
      </Block>

      <Block id="Placeholders" title="PhotoNeeded: photo and screenshot" note="Visible reminders for material still owed. Screenshot slots mark where real EMS, SCADA or BMS screens belong; none exist yet (owner decision 29 Nov 2026).">
        <div className="container-site grid gap-6 pb-20 md:grid-cols-2">
          <PhotoNeeded subject="Ghaziabad assembly line, wide shot" size="2400 × 1500 px, landscape" ratio="16/10" />
          <PhotoNeeded kind="screenshot" subject="Cloud SCADA, rack view with an active alarm" size="2400 × 1500 px, landscape, PNG" ratio="16/10" />
        </div>
      </Block>

      <Block id="SoftwareScreens" title="Monitoring screenshots" note="Captured 24 Dec 2026. Battery status and cooling on /warranty-and-support; 24-hour battery power on /technology.">
        <div className="container-site space-y-6 pb-20">
          <MonitoringScreens />
          <Image src="/images/software/power-24h.webp" alt="Chart of battery power over 24 hours" width={2338} height={794} sizes="(max-width: 1024px) 100vw, 60vw" className="h-auto w-full max-w-[760px] rounded-control border border-line" />
        </div>
      </Block>

      <Block id="Closing" title="ClosingCTA: four variants" note="Light, editorial endings. Never a dark or blue band. Rotate across pages. Image (added 21 Dec 2026, owner): a 16:9 swipeable photo set (edge arrows and dots, no autoplay) inside the page width, with the copy and red action on a white panel overlapping its left edge; stacked on phones. Live on /products.">
        <ClosingCTA variant="statement" title={["Size your system", "with our Noida engineers"]} lead="Share your load profile and generator hours; we return a sizing and payback model." primary={{ label: "Request sizing", href: "/contact" }} secondary={{ label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF }} />
        <ClosingCTA variant="split" title={["Visit the plant in Ghaziabad"]} lead="See cell grading, assembly and testing on the floor." primary={{ label: "Book a visit", href: "/contact" }} image={{ src: "/images/factory/noida-facility-bench-photo.jpg", alt: "Lith-On products on the plant test bench" }} />
        <ClosingCTA variant="image" title={["Not sure which system you need?"]} lead="Our Noida engineers size systems and battery packs to your load profile, from a single cabinet to a multi-container site." primary={{ label: "Talk to an engineer", href: "/contact" }} slides={[{ src: "/images/deck/container-field.webp", alt: "Three white Lith-On containerised storage units on a grass field under a blue sky" }, { src: "/images/vivek/products/max-20hc-solar-wind-sunset.webp", alt: "A Lith-On 20-foot storage container among solar panels and wind turbines at sunset" }]} />
        <ClosingCTA variant="inline" title={["Need a custom pack or skid?"]} lead="Our engineers design for your site." primary={{ label: "Talk to an engineer", href: "/contact" }} />
      </Block>

      <Block id="Motion" title="Motion patterns" note="The allowed patterns (M10 has its own block below) and where this page demonstrates them. Budget: at most two scroll experiences per real page; some sections stay static.">
        <div className="container-site pb-24">
          <Reveal>
            <ul className="divide-y divide-line border-y border-line">
              {[
                ["M1 Reveal", "Section intros on this page", "Motion"],
                ["M2 Line reveal", "Hero headlines and the statement CTA", "Motion"],
                ["M3 Count-up", "StatBand figures below the fold", "Motion"],
                ["M4 Scroll story", "ScrollStory block (desktop)", "ScrollTrigger"],
                ["M5 Scroll rail", "Second HorizontalRail (desktop)", "ScrollTrigger"],
                ["M6 Parallax", "Image hero, MediaFrame demo", "ScrollTrigger"],
                ["M7 Diagram draw", "Built per diagram in Phase 2/3 (IceBattery, waveform, energy flow)", "GSAP / Motion"],
                ["M8 Hover", "Rail cards, tertiary buttons", "CSS"],
                ["M9 Page transition", "Navigate to any page and back", "ViewTransition"],
              ].map(([name, where, lib]) => (
                <li key={name} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-6">
                  <span className="text-body font-[500] text-ink sm:col-span-3">{name}</span>
                  <span className="text-body text-ink-2 sm:col-span-6">{where}</span>
                  <span className="text-small text-ink-3 sm:col-span-3 sm:text-right">{lib}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Block>

      <Block id="WordReveal" title="ScrollWordReveal: M10 scroll word reveal (approved, live on /about)" note="Proposed 23 Dec 2026 (owner request, after a scroll-linked text reveal reference). The statement's words brighten one after another as it scrolls up the screen, tied to the scroll position, so scrolling back dims them again. Words start at 15% opacity; the server renders them at full opacity, so the text is readable without JavaScript, and reduced motion shows it static. One statement per page at most. Approved 23 Dec 2026 (owner) and added to design.md §13 as M10. First use: the /about statement. Second example: two parts, the second in Lith-On blue.">
        <div className="container-site space-y-[40vh] pt-[20vh] pb-[40vh]">
          <ScrollWordReveal className="max-w-4xl text-display-l text-balance text-ink" text="We design storage for Indian conditions: summer heat, unstable grids and diesel restrictions." />
          <ScrollWordReveal
            className="max-w-4xl text-display-l text-balance text-ink"
            text={[
              { text: "The software that runs every system is developed by our own team," },
              { text: "and every system is assembled and tested in Ghaziabad.", className: "text-lithon-blue" },
            ]}
          />
        </div>
      </Block>

      <Block id="Volty" title="VOLTY on the live site" note="Live on every page since 30 Nov 2026 (design.md §18). He is on this page now, at the bottom of the screen.">
        <VoltyRoamDemo />
      </Block>
      <Block
        id="Offices"
        title="Office map (live on /contact)"
        note="v2, 18 Dec 2026 (v1 with icon wells and a side-by-side map was retired). For /contact: a Google map in its natural colours fills the frame with Google's own pin; a white ledger floats over its left side with the three sites as a one-open accordion, the open site's address, directions and copy button directly under its row (below 1024px the map also opens inside the chosen site's panel). Live on /contact (CON-02) since 18 Dec 2026, replacing the three-column 'Our offices' list. Google's place card is clipped off the top; its attribution stays. The Ghaziabad pins point at Morta village until the owner confirms exact locations."
      >
        <div className="container-site pb-16">
          <p className="mb-4 text-small text-ink-3">Contact page, section CON-02</p>
          <OfficeMap />
        </div>
      </Block>
    </div>
  );
}
