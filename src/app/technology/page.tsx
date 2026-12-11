import type { Metadata } from "next";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { CompareSection } from "@/components/system/CompareTable";
import { PageHero } from "@/components/system/PageHero";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { ScrollStory, type StoryChapter } from "@/components/system/ScrollStory";
import { SectionIntro } from "@/components/system/SectionIntro";
import { SlideFigure } from "@/components/system/SlideFigure";
import { StatBand } from "@/components/system/Stat";
import { CutoverCompare } from "@/components/technology/CutoverCompare";
import { EmsConsole } from "@/components/technology/EmsConsole";
import { ModeDiagram } from "@/components/technology/ModeDiagram";
import { ThermalStep } from "@/components/technology/ThermalStep";
import { LEAD_ACID_VS_LITHIUM } from "@/data/comparisons";

export const metadata: Metadata = {
  title: "Technology | IceBattery®, Under-20 ms Cutover and LFP | Lith-On",
  description:
    "How Lith-On storage works: IceBattery® thermal shielding, under-20 ms cutover, an in-house BMS, PCS, EMS and SCADA stack, and LFP cells rated for 8,000+ cycles (C&I) / 6,000+ (residential).",
};

/**
 * /technology (audit §6.5). Editorial hero with chapter index (TEC-01) →
 * inside the system (TEC-02 interim) → IceBattery scroll story (TEC-03, the
 * page's scroll experience) → cutover comparison (TEC-04) → control stack and
 * six modes (TEC-05) → LFP stat band (TEC-06) → lead-acid comparison →
 * inline closing (TEC-07). Anchors kept: cutaway, icebattery, waveform,
 * stack, flow, lifepo4. Figures from LITHON_DATA_VAULT.md §2.
 */

const THERMAL: StoryChapter[] = [
  { id: "ice-heat", title: "Sunlight heats bare steel", body: "In an Indian summer, a plain steel cabinet absorbs sunlight and the heat reaches the cells inside.", visual: <ThermalStep step={0} /> },
  { id: "ice-reflect", title: "The coating reflects it", body: "IceBattery® is a 300–400 µm inorganic ceramic coating with high reflectance in the near-infrared, so most incoming solar heat bounces off.", visual: <ThermalStep step={1} /> },
  { id: "ice-radiate", title: "Heat radiates away", body: "Its emissivity above 0.92 in the 8–13 µm atmospheric window lets heat inside the cabinet radiate out to the sky.", visual: <ThermalStep step={2} /> },
  {
    id: "ice-result",
    title: "The result",
    body: "Lower internal temperature, full power on the hottest days, and less energy spent on cooling.",
    visual: <ThermalStep step={3} />,
    aside: (
      <dl className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {[
          ["15–30 °C", "Lower internal temperature"],
          ["60 °C", "Ambient limit at full power"],
          ["> 20%", "Less cooling energy"],
        ].map(([v, l]) => (
          <div key={l}>
            <dt className="sr-only">{l}</dt>
            <dd className="tabular text-heading-1 text-ink">{v}</dd>
            <dd className="mt-1 text-small text-ink-2">{l}</dd>
          </div>
        ))}
      </dl>
    ),
  },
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

export default function TechnologyPage() {
  return (
    <div className="bg-canvas">
      {/* TEC-01 */}
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Technology" }]}
        title={["How a Lith-On", "system works"]}
        lead="A ceramic thermal shield, instant cutover, a control stack built in-house and long-life LFP cells."
        index={[
          { label: "IceBattery® thermal shield", href: "#icebattery" },
          { label: "Under-20 ms cutover", href: "#waveform" },
          { label: "Control stack and modes", href: "#stack" },
          { label: "LFP cells", href: "#lifepo4" },
        ]}
      />

      {/* TEC-02 Inside the system (interim until a layout drawing exists) */}
      <section id="cutaway" aria-labelledby="cutaway-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <SectionIntro title={<span id="cutaway-title">Inside the system</span>} lead="What sits inside a Lith-On cabinet or container, and what each part does." split className="mb-8 lg:mb-10" />
          <SlideFigure
            src="/images/deck/system-architecture.webp"
            width={2800}
            height={1271}
            alt="Annotated cutaway of a Lith-On container. Thermal management: IceBattery coating on the exterior plus liquid or HVAC cooling inside, holding cells near 20 °C. Battery chemistry: LFP cells, 90% depth of discharge, 8,000+ cycles (C&I) / 6,000+ (residential) at 88% depth of discharge. Battery management system: in-house, cell-level monitoring of voltage, temperature, current, state of charge and state of health, with protection against over-temperature, over-voltage and over-current. Energy management system: peak shaving, load shifting, backup, renewable firming, off-grid and hybrid operation, zero feed-in. SCADA: real-time monitoring at cell, module, rack and system level."
            caption="Thermal management, LFP cells, BMS, EMS and SCADA in one container"
            source="Lith-On BESS presentation for Investors, slide 13"
            illustrative
          />
          <dl className="mt-10 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
            {SUBSYSTEMS.map((s) => (
              <div key={s.name} className="border-t border-line py-5">
                <dt className="text-body font-[500] text-ink">{s.name}</dt>
                <dd className="mt-1.5 text-small text-ink-2">{s.fact}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TEC-03 IceBattery scroll story */}
      <section id="icebattery" aria-labelledby="ice-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <ScrollStory
            chapters={THERMAL}
            mediaAspect="3/2"
            introBg="bg-canvas-warm"
            intro={
              <SectionIntro
                title={<span id="ice-title">IceBattery® thermal shield</span>}
                lead="Why a coated cabinet stays cool in Indian heat, in four steps."
                split
                className="lg:mb-8"
              />
            }
          />
          <dl className="mt-12 grid gap-x-6 border-t border-line pt-2 md:grid-cols-3">
            {THERMAL_MORE.map((t) => (
              <div key={t.title} className="py-5">
                <dt className="text-body font-[500] text-ink">{t.title}</dt>
                <dd className="mt-1.5 text-small text-ink-2">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TEC-04 Cutover */}
      <section id="waveform" aria-labelledby="waveform-title" className="section scroll-mt-24">
        <div className="container-site">
          <SectionIntro title={<span id="waveform-title">Cutover in under 20 milliseconds</span>} lead="When the grid fails, the supply carries on. One 50 Hz cycle lasts 20 ms; the cutover finishes within one." split className="mb-8 lg:mb-10" />
          <CutoverCompare />
          <p className="mt-6 max-w-3xl text-small text-ink-3">Lifts do not stall, Wi-Fi routers do not reboot, and IT servers run through the outage without a separate double-conversion UPS.</p>
        </div>
      </section>

      {/* TEC-05 Stack and modes */}
      <section id="stack" aria-labelledby="stack-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro
            title={<span id="stack-title">One control stack, six modes</span>}
            lead="The battery management, power conversion, energy management and SCADA software are all developed by Lith-On. Choose a mode to see how power flows."
            split
            className="mb-8 lg:mb-10"
          />
          <div id="flow" className="scroll-mt-28">
            <ModeDiagram />
          </div>
          {/* The EMS at a peak: an illustrative screen now, the real capture beside it once supplied (owner decision 29 Nov 2026) */}
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-6">
            <EmsConsole className="lg:col-span-7" />
            <PhotoNeeded
              kind="screenshot"
              subject="EMS controller screen with peak shaving active: tariff band, load, battery state of charge and grid import over one day"
              size="2400 × 1350 px, landscape, PNG"
              ratio="16/10"
              className="lg:col-span-5"
            />
          </div>
          <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-12">
            <h3 className="text-heading-3 text-ink lg:col-span-4">The EMS can also run</h3>
            <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-3 lg:col-span-8">
              {MORE_MODES.map((m) => (
                <div key={m.name}>
                  <dt className="text-body font-[500] text-ink">{m.name}</dt>
                  <dd className="mt-1 text-small text-ink-2">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* TEC-06 LFP */}
      <section id="lifepo4" aria-labelledby="lfp-title" className="section scroll-mt-24 bg-ink text-on-dark ground-pattern pattern-hex pattern-on-dark">
        <div className="container-site">
          <SectionIntro title={<span id="lfp-title">LFP cells</span>} lead="Lithium iron phosphate: thermally stable, free of cobalt and nickel, and non-combustible under puncture testing." split tone="dark" />
          <StatBand
            tone="dark"
            stats={[
              { value: 8000, unit: "+ cycles", label: "C&I, at 88–90% depth of discharge", note: "6,000+ for residential; 15–20 year design life" },
              { value: 90, unit: "%", label: "Depth of discharge supported" },
              { value: 95, prefix: ">", unit: "%", label: "Round-trip efficiency" },
              { value: 2.5, decimals: 1, prefix: "<", unit: "% / month", label: "Self-discharge", note: "Against 10–15% for lead-acid" },
            ]}
          />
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
