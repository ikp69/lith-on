import type { Metadata } from "next";
import Image from "next/image";
import { ContainerExplode } from "@/components/figures/bess-container/figure";
import { BmsChain } from "@/components/figures/bms-chain/figure";
import { ContainerSafety } from "@/components/figures/container-safety/figure";
import { CutoverFigure } from "@/components/figures/cutover/figure";
import { IceBatteryShield } from "@/components/figures/icebattery/figure";
import { LfpCell } from "@/components/figures/lfp-cell/figure";
import { ChevronDown } from "lucide-react";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { FigureSplit } from "@/components/system/FigureSplit";
import { CompareSection } from "@/components/system/CompareTable";
import { PageHero } from "@/components/system/PageHero";
import { SectionIntro } from "@/components/system/SectionIntro";
import { Stat, type StatData } from "@/components/system/Stat";
import { EmsConsole } from "@/components/technology/EmsConsole";
import { ModeConsole } from "@/components/technology/ModeConsole";
import { LEAD_ACID_VS_LITHIUM } from "@/data/comparisons";
import { pageMetadata } from "@/lib/seo";

const TECH_INDEX = [
  { label: "IceBattery® thermal shield", href: "#icebattery" },
  { label: "Under-20 ms cutover", href: "#waveform" },
  { label: "Control stack and modes", href: "#stack" },
  { label: "LFP cells", href: "#lifepo4" },
];

export const metadata: Metadata = pageMetadata({
  path: "/technology",
  title: "Technology | IceBattery®, Under-20 ms Cutover, LFP | Lith-On",
  description:
    "How Lith-On storage works: IceBattery® thermal shielding, under-20 ms cutover, an in-house BMS, PCS, EMS and SCADA stack, and long-life LFP cells.",
});

/**
 * /technology (audit §6.5). Editorial hero with chapter index (TEC-01) →
 * inside the system (TEC-02 interim) → IceBattery® figure (TEC-03) → cutover comparison (TEC-04) → control stack and
 * six modes (TEC-05) → LFP cell figure and stat band (TEC-06) → lead-acid comparison →
 * inline closing (TEC-07). Anchors kept: cutaway, icebattery, waveform,
 * stack, flow, lifepo4. Figures from LITHON_DATA_VAULT.md §2.
 */

/* IceBattery® steps beside the figure; figures from LITHON_DATA_VAULT.md §2. */
const THERMAL = [
  { title: "Sunlight heats bare steel", body: "In an Indian summer, a plain steel cabinet absorbs sunlight and the heat reaches the cells inside." },
  { title: "The coating reflects it", body: "IceBattery® is a 300–400 µm inorganic ceramic coating with high reflectance in the near-infrared, so most incoming solar heat bounces off." },
  { title: "Heat radiates away", body: "Its emissivity above 0.92 in the 8–13 µm atmospheric window lets heat inside the cabinet radiate out to the sky." },
];

const THERMAL_RESULT = [
  ["15–30 °C", "Lower internal temperature"],
  ["60 °C", "Ambient limit at full power"],
  ["> 20%", "Less cooling energy"],
];

/* Deck content (src/data/deck-content): tech-thermal-system, tech-icebattery-modes, tech-ems-modes. */
const THERMAL_MORE = [
  { title: "Coating plus active cooling", text: "Outside, the coating cuts solar heat gain. Inside, liquid cooling or HVAC control removes the heat the batteries make, holding cells near 20 °C." },
  { title: "Warm in cold weather too", text: "The ceramic surface stays close to the outside air temperature, which reduces heat lost through the walls on cold sites such as Kashmir." },
  { title: "Inside surfaces", text: "Applied inside, the coating cools quickly once air conditioning starts and holds back heat given off by the structure." },
];

const MORE_MODES = [
  { name: "Renewable firming", text: "Smooths solar output into steady supply." },
  { name: "Off-grid and hybrid operation", text: "Runs a site on its own, or alongside the grid and generators." },
  { name: "Forecast-based charging", text: "Charges ahead of predicted demand and time-of-use prices." },
];

const SUBSYSTEMS = [
  { name: "LFP battery racks", fact: "Lithium iron phosphate cells rated for 8,000+ cycles (C&I) / 6,000+ (residential) at 88–90% depth of discharge." },
  { name: "Battery management (BMS)", fact: "Monitors every cell's voltage, temperature, current, state of charge and state of health, with three-tier active balancing and isolation on over-temperature, over-voltage or over-current." },
  { name: "Fire suppression", fact: "An integrated aerosol or clean-agent fire extinguishing system, with multi-gas detection sensors inside the enclosure." },
  { name: "Power conversion (PCS)", fact: "Bi-directional inverters with four-quadrant grid support and synthetic inertia." },
  { name: "Energy management (EMS)", fact: "An edge controller running six automatic operating modes, plus renewable firming, off-grid operation and forecast-based charging." },
  { name: "Cloud SCADA", fact: "Real-time monitoring at cell, module, rack and system level, with remote diagnostics, predictive anomaly detection, alarm handling and performance analytics." },
  { name: "IceBattery® shield", fact: "A 300–400 µm ceramic coating on the enclosure that keeps the cabinet 15–30 °C cooler inside." },
];

/* Tiers and roles from BESS.engineer's BMS architecture (CC BY 4.0); balancing and isolation from LITHON_DATA_VAULT.md (in-house BMS). */
const BMS_TIERS = [
  { name: "Module boards (BMU)", fact: "One on every module. Reads each cell's voltage and temperature and reports to the rack." },
  { name: "Rack controller (BCU)", fact: "One per rack. Measures rack voltage and current and opens the rack contactor on over-temperature, over-voltage or over-current." },
  { name: "Container controller (BAU)", fact: "One per container, and the only layer that talks to the EMS, PCS, HVAC and fire system." },
  { name: "Three-tier active balancing", fact: "Lith-On's in-house BMS uses three-tier, cell-level active balancing." },
];

/* LFP cell figures beside the figure (formerly the stat band under it); LITHON_DATA_VAULT.md §2. */
const CELL_STATS: StatData[] = [
  { value: 8000, unit: "+ cycles", label: "C&I, at 88–90% depth of discharge", note: "6,000+ for residential; 15–20 year design life" },
  { value: 90, unit: "%", label: "Depth of discharge supported" },
  { value: 95, prefix: ">", unit: "%", label: "Round-trip efficiency" },
  { value: 2.5, decimals: 1, prefix: "<", unit: "% / month", label: "Self-discharge", note: "Against 10–15% for lead-acid" },
];

/* Container safety: typical systems after BESS.engineer (CC BY 4.0); Lith-On's own system from SUBSYSTEMS above (LITHON_DATA_VAULT.md). */
const SAFETY = [
  { name: "HVAC", fact: "A side-mounted unit holds the cells at 15–35 °C in normal running." },
  { name: "Fire and gas detection", fact: "Senses smoke, heat or abnormal gas and triggers alarms, shutdown, ventilation or suppression." },
  { name: "Exhaust fan and air inlet", fact: "Purge flammable off-gas to keep it below the lower explosive limit (NFPA 69)." },
  { name: "Deflagration panels", fact: "Vent overpressure to atmosphere if gas ignites (NFPA 68)." },
  { name: "In a Lith-On system", fact: "An integrated aerosol or clean-agent fire extinguishing system, with multi-gas detection sensors inside the enclosure." },
];

/**
 * Name + fact rows beside a figure. `disclosure` shows the names only, each opening its fact, for long lists that
 * would otherwise push the section past one screen (design.md §6).
 */
/** Time without power when the grid fails: under 20 ms from LITHON_DATA_VAULT.md §2, diesel 10–30 s from content/technology.md §2. */
const CUTOVER_GAP: [string, string, boolean][] = [
  ["Lith-On PCS", "Under 20 ms without power", true],
  ["Diesel generator", "10–30 s without power", false],
];

function FactList({ items, columns = 1, disclosure = false }: { items: { name: string; fact: string }[]; columns?: 1 | 2; disclosure?: boolean }) {
  if (disclosure) {
    return (
      <div className={columns === 2 ? "grid gap-x-6 sm:grid-cols-2" : "grid"}>
        {items.map((s) => (
          <details key={s.name} className="group border-t border-line">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-control py-2 text-body font-[500] text-ink hover:text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue [&::-webkit-details-marker]:hidden">
              {s.name}
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-ink-3 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <p className="pb-3 text-small text-ink-2">{s.fact}</p>
          </details>
        ))}
      </div>
    );
  }
  return (
    <dl className={columns === 2 ? "grid gap-x-6 sm:grid-cols-2" : "grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1"}>
      {items.map((s) => (
        <div key={s.name} className="border-t border-line py-2.5">
          <dt className="text-body font-[500] text-ink">{s.name}</dt>
          <dd className="mt-1 text-small text-ink-2">{s.fact}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function TechnologyPage() {
  return (
    <div className="bg-canvas">
      {/* TEC-01 */}
      <PageHero
        variant="image"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Technology" }]}
        title={["How a Lith-On", "battery system works"]}
        lead="A ceramic thermal shield, instant cutover, a control stack built in-house and long-life LFP cells."
        image={{ src: "/images/vivek/banners/technology-glow-with-container.webp", alt: "A Lith-On container beside lit storage cabinets, solar panels and wind turbines at sunset", illustrative: true }}
        signature={
          <nav aria-label="On this page">
            <ol className="space-y-2 text-small">
              {TECH_INDEX.map((item, i) => (
                <li key={item.href}>
                  <a href={item.href} className="flex gap-3 text-on-dark hover:text-white hover:underline underline-offset-4">
                    <span className="tabular text-on-dark-2">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      {/* TEC-02 Inside the system: the container explode (Anatomy figure, 12 Dec 2026). Heading beside the figure and the
          figure capped from the screen height, so the section fits one desktop screen (design.md §6, FigureSplit) */}
      <section id="cutaway" aria-labelledby="cutaway-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <FigureSplit
            fit={{ ratio: 1.6, reserve: 320 }}
            intro={<SectionIntro title={<span id="cutaway-title">Inside the system</span>} lead="What sits inside a Lith-On cabinet or container, and what each part does." />}
            figure={<ContainerExplode />}
          >
            <FactList items={SUBSYSTEMS} columns={2} disclosure />
          </FigureSplit>
        </div>
      </section>

      {/* TEC-02b The BMS chain (Anatomy figure, 12 Dec 2026): who owns cell safety, and the hot-cell sequence */}
      <section id="bms" aria-labelledby="bms-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <FigureSplit
            figureSide="right"
            fit={{ ratio: 1.52, reserve: 340 }}
            intro={<SectionIntro title={<span id="bms-title">How the BMS protects every cell</span>} lead="Three tiers of controllers watch every cell. When one runs hot, the BMS isolates the rack itself, then tells the EMS and PCS." />}
            figure={<BmsChain />}
          >
            <FactList items={BMS_TIERS} />
          </FigureSplit>
        </div>
      </section>

      {/* TEC-02c Container safety (Anatomy figure, 12 Dec 2026): a typical BESS container, labelled as such */}
      <section id="safety" aria-labelledby="safety-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <FigureSplit
            fit={{ ratio: 1.6, reserve: 340 }}
            intro={<SectionIntro title={<span id="safety-title">Safety systems in a BESS container</span>} lead="How a typical container keeps cells in range, and what happens when gas or pressure builds." />}
            figure={<ContainerSafety />}
          >
            <FactList items={SAFETY} columns={2} />
          </FigureSplit>
        </div>
      </section>

      {/* TEC-03 IceBattery® (Anatomy figure, 12 Dec 2026; replaced the ThermalStep scroll story): bare steel against coated.
          The three further notes sit behind a disclosure under the figure so the section fits one screen (design.md §6). */}
      <section id="icebattery" aria-labelledby="ice-title" className="section-tight scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <FigureSplit
            figureSide="right"
            fit={{ ratio: 1.52, reserve: 370 }}
            intro={<SectionIntro title={<span id="ice-title">IceBattery® thermal shield</span>} lead="Why a coated cabinet stays cool in Indian heat." />}
            figure={
              <>
                <IceBatteryShield />
                <details className="group mt-3 border-t border-line pt-1">
                  <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 rounded-control text-body font-[500] text-lithon-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue [&::-webkit-details-marker]:hidden">
                    More on IceBattery®: active cooling, cold sites, inside surfaces
                    <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <dl className="mt-2">
                    {THERMAL_MORE.map((t) => (
                      <div key={t.title} className="py-2.5">
                        <dt className="text-small font-[500] text-ink">{t.title}</dt>
                        <dd className="mt-1 text-small text-ink-2">{t.text}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </>
            }
          >
            <ol className="grid gap-x-6 sm:grid-cols-3 lg:grid-cols-1">
              {THERMAL.map((t, i) => (
                <li key={t.title} className="border-t border-line py-2.5">
                  <p className="text-body font-[500] text-ink">
                    <span className="tabular mr-2 text-ink-3">{`0${i + 1}`}</span>
                    {t.title}
                  </p>
                  <p className="mt-1 text-small text-ink-2">{t.body}</p>
                </li>
              ))}
            </ol>
            <dl className="grid grid-cols-3 gap-4 border-t border-line pt-3">
              {THERMAL_RESULT.map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="tabular text-heading-3 text-ink">{v}</dd>
                  <dd className="mt-1 text-small text-ink-2">{l}</dd>
                </div>
              ))}
            </dl>
          </FigureSplit>
        </div>
      </section>

      {/* TEC-04 Cutover (Anatomy figure, 14 Dec 2026; replaced the two-waveform CutoverCompare, kept on
          /design-system#Retired). The diesel comparison it carried stays as two lines beside the figure. */}
      <section id="waveform" aria-labelledby="waveform-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <FigureSplit
            figureSide="right"
            fit={{ ratio: 1.52, reserve: 340 }}
            intro={<SectionIntro title={<span id="waveform-title">Cutover in under 20 milliseconds</span>} lead="When the grid fails, the supply carries on. One 50 Hz cycle lasts 20 ms; the cutover finishes within one." />}
            figure={<CutoverFigure />}
          >
            <dl className="border-t border-line">
              {CUTOVER_GAP.map(([name, gap, ours]) => (
                <div key={name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3">
                  <dt className={ours ? "text-body font-[500] text-lithon-blue" : "text-body font-[500] text-ink-2"}>{name}</dt>
                  <dd className="tabular text-small text-ink-3">{gap}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-small text-ink-3">Lifts do not stall, Wi-Fi routers do not reboot, and IT servers run through the outage without a separate double-conversion UPS.</p>
          </FigureSplit>
        </div>
      </section>

      {/* TEC-05 Stack and modes */}
      <section id="stack" aria-labelledby="stack-title" className="section-tight scroll-mt-24 bg-canvas-warm">
        <div id="flow" className="container-site scroll-mt-28">
          <ModeConsole
            titleId="stack-title"
            title="One control stack, six modes"
            lead="The battery management, power conversion, energy management and SCADA software are all developed by Lith-On."
          />
        </div>
      </section>

      {/* TEC-05b The EMS at a peak: split from TEC-05 so each fits one desktop screen (design.md §6). An illustrative screen
          now, the real capture with it once supplied (owner decision 29 Nov 2026); heading and other modes beside it. */}
      <section aria-labelledby="ems-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <FigureSplit
            intro={<SectionIntro title={<span id="ems-title">The EMS at a peak</span>} lead="An illustrative controller screen while the system shaves a demand peak." />}
            figure={
              <>
                <EmsConsole />
                <figure className="mt-4">
                  <Image
                    src="/images/software/power-24h.webp"
                    alt="Chart of battery power over 24 hours, from about 50 kW discharging to 100 kW charging"
                    width={2338}
                    height={794}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="h-auto w-full rounded-control border border-line"
                  />
                  <figcaption className="mt-3 text-small text-ink-3">Monitoring screen: battery power over 24 hours. Above zero the battery discharges; below zero it charges.</figcaption>
                </figure>
              </>
            }
          >
            <h3 className="text-body font-[500] text-ink">The EMS can also run</h3>
            <dl className="mt-2">
              {MORE_MODES.map((m) => (
                <div key={m.name} className="border-t border-line py-2.5">
                  <dt className="text-small font-[500] text-ink">{m.name}</dt>
                  <dd className="mt-0.5 text-small text-ink-2">{m.text}</dd>
                </div>
              ))}
            </dl>
          </FigureSplit>
        </div>
      </section>

      {/* TEC-06 LFP: figure beside the heading and the four cell figures (the stat band moved into the side column so the
          section fits one screen, design.md §6; the figure's caption names the layers) */}
      <section id="lifepo4" aria-labelledby="lfp-title" className="section scroll-mt-24 bg-ink text-on-dark ground-pattern pattern-hex pattern-on-dark">
        <div className="container-site">
          <FigureSplit
            fit={{ ratio: 1.52, reserve: 390 }}
            intro={<SectionIntro title={<span id="lfp-title">LFP cells</span>} lead="Lithium iron phosphate: thermally stable, free of cobalt and nickel, and non-combustible under puncture testing." tone="dark" />}
            figure={<LfpCell onDark />}
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-6">
              {CELL_STATS.map((stat) => (
                <Stat key={String(stat.value)} {...stat} tone="dark" />
              ))}
            </div>
          </FigureSplit>
        </div>
      </section>

      <div className="section">
        <CompareSection data={LEAD_ACID_VS_LITHIUM} />
      </div>

      {/* TEC-07 */}
      <ClosingCTA
        variant="inline"
        title={["Talk to an engineer about your site"]}
        lead="We will recommend a system and explain how it would run."
        primary={{ label: "Talk to an engineer", href: "/contact?type=assessment" }}
        secondary={{ label: "Browse storage systems", href: "/products/battery-energy-storage-systems" }}
      />
    </div>
  );
}
