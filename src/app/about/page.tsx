import type { Metadata } from "next";
import Image from "next/image";
import { SitesSplit } from "@/components/company/SitesSplit";
import { Button } from "@/components/system/Button";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { HorizontalRail, RailItem } from "@/components/system/HorizontalRail";
import { PageHero } from "@/components/system/PageHero";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SampleContent } from "@/components/system/SampleContent";
import { SectionIntro } from "@/components/system/SectionIntro";
import { StatBand } from "@/components/system/Stat";
import { getDeckBlock } from "@/data/deck-content";
import { AWARDS, EXPORT_COUNTRIES, LEADERS, RND_STATS } from "@/data/demo-content";

export const metadata: Metadata = {
  title: "About Lith-On Bharat Energy | Battery Storage Manufacturer in Uttar Pradesh",
  description:
    "Founded in 2022, Lith-On Bharat Energy designs and manufactures battery energy storage at a 20,000 sq. ft. plant in Ghaziabad, with its corporate office in Noida.",
};

/**
 * /about (audit §6.8). Editorial hero → stat band (ABT-02) → our story
 * (ABT-03/04 merged) → Noida and Ghaziabad offices (ABT-05) → timeline rail (ABT-07) →
 * standards (ABT-08) → values (ABT-09) → statement closing (ABT-10).
 * ABT-06 exports removed (projects live in Case Studies). Sources:
 * LITHON_DATA_VAULT.md §1–2, §5; timeline from the client corporate deck
 * (data-sources/Lith-On Corporate Deck, page 4).
 *
 * 11 Dec 2026 (microtek.in about-us and leadership audit): leadership strip
 * linking to /leadership (ABT-11), engineered-in-house band with R&D figures
 * and the plant (ABT-12), and presence and recognition (ABT-13). Names, R&D
 * figures, countries and awards are demo content (src/data/demo-content.ts),
 * each section tagged with SampleContent.
 */

const IN_HOUSE = [
  { title: "Battery management (BMS)", text: "Cell-level monitoring, active balancing and protection." },
  { title: "Power conversion (PCS)", text: "Bi-directional inverters with sub-20 ms switchover." },
  { title: "Energy management (EMS)", text: "Peak shaving, solar shifting and backup scheduling." },
  { title: "Cloud SCADA", text: "24/7 cell-level telemetry, alarms and health tracking." },
];

const REGIONS = ["Asia", "Middle East", "Africa", "North America"];

const TIMELINE = [
  { year: "2022", title: "Lith-On established", text: "Founded with a vision to redefine energy storage in India. BESS production started." },
  { year: "2023", title: "First lithium battery", text: "Launched for the inverter segment. The first 100 kWh industrial BESS was delivered, and white-label supply for established brands began." },
  { year: "2024", title: "First 50 kWh systems", text: "Production capacity scaled to 150 kWh. Systems delivered to NTPC, the Indian Army, fuel stations and hospitals; products for homes launched." },
  { year: "2025", title: "Critical BESS commissioned", text: "For PSUs, Defence and large corporates, with capacities up to 1.5 MWh." },
  { year: "Jul 2025", title: "Eco and Premium series", text: "Launched for different affordability and performance needs." },
  { year: "Oct 2025", title: "Fully integrated BESS", text: "Introduced with PCS, BMS, fire protection and complete enclosures, including liquid-cooled systems." },
  { year: "2026", title: "100+ industrial projects", text: "More than 100 industrial projects delivered, and proprietary thermal management introduced." },
];

/* Mission and vision: src/data/deck-content (about-mission). Corporate Deck p.2 and catalogue p.5; wording under owner review (docs/OWNER_REVIEW.md R8). */
const missionBlock = getDeckBlock("about-mission");
const MISSION = missionBlock.points?.[0]?.text ?? "";
const VISION = missionBlock.points?.[2]?.text ?? "";

const VALUES = [
  { title: "Engineered for Indian conditions", text: "Systems designed for summer heat up to 60 °C ambient, unstable grids and diesel restrictions." },
  { title: "Safety at every level", text: "LFP chemistry, multi-stage electrical isolation, cell-level telemetry and the IceBattery® thermal shield." },
  { title: "Built to last", text: "8,000+ cycles (C&I) / 6,000+ (residential) at 88–90% depth of discharge, a 15–20 year design life and a 10-year manufacturer warranty." },
  { title: "With you after commissioning", text: "Cloud SCADA monitoring with predictive anomaly detection, cell-level health tracking and alarms." },
];

const STANDARDS = [
  { code: "IEC 61508", text: "Functional safety of electrical, electronic and programmable safety-related systems, covering the battery and PCS controller architecture." },
  { code: "IEC 61850", text: "Communication for substation automation, teleprotection and grid-interactive SCADA." },
  { code: "BIS", text: "Bureau of Indian Standards compliance for lithium cell chemistry, module packaging and domestic distribution." },
  { code: "IEC 62619", text: "Safety of secondary lithium cells and batteries for industrial applications, including stationary storage." },
  { code: "IEC 61439-1:2020", text: "General rules for low-voltage switchgear and controlgear assemblies." },
  { code: "ISO 9001:2015", text: "Quality management system." },
  { code: "ISO 14001:2015", text: "Environmental management system." },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas">
      {/* ABT-01 */}
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
        title={["Battery storage,", "built in India"]}
        lead="Founded in 2022, Lith-On Bharat Energy designs and manufactures battery energy storage in India."
        visual={
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-surface">
              <Image src="/images/factory/factory-floor-cabinets.webp" alt="Row of Lith-On outdoor battery cabinets on the factory floor" fill priority sizes="(min-width: 1024px) 30vw, 100vw" quality={80} className="object-cover" />
            </div>
            <figcaption className="mt-2 text-small text-ink-3">Lith-On outdoor battery cabinets on the factory floor</figcaption>
          </figure>
        }
      />

      {/* ABT-02 */}
      <section aria-labelledby="about-numbers" className="pb-16 lg:pb-24">
        <div className="container-site">
          <h2 id="about-numbers" className="sr-only">
            Lith-On in numbers
          </h2>
          <StatBand
            stats={[
              { value: 250, unit: "MWh", label: "Annual manufacturing capacity", note: "50 MWh BESS and 200 MWh battery packs" },
              { value: 20000, label: "Sq. ft. assembly and testing plant", note: "Ghaziabad, Uttar Pradesh" },
              { value: 500, unit: "+ MWh", label: "Deployed globally" },
              { value: 25, unit: "+", label: "Countries", note: "Asia, Middle East, Africa, N. America" },
              { value: 100, unit: "+", label: "Industrial projects delivered", note: "By 2026" },
            ]}
          />
        </div>
      </section>

      {/* ABT-03/04 */}
      <section id="company" aria-labelledby="story-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <h2 id="story-title" className="text-small font-[500] text-ink-3">
            Our story
          </h2>
          <p className="mt-6 max-w-4xl text-display-l text-balance text-ink">We design storage for Indian conditions: summer heat, unstable grids and diesel restrictions.</p>
          <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:gap-6">
            <div>
              <h3 className="text-heading-3 text-ink">The company</h3>
              <p className="mt-3 text-body text-ink-2">
                Lith-On Bharat Energy Private Limited was incorporated in 2022. It makes battery packs and energy storage systems for commercial, industrial and utility
                customers.
              </p>
            </div>
            <div>
              <h3 className="text-heading-3 text-ink">Leadership</h3>
              <p className="mt-3 text-body text-ink-2">
                IIT alumni lead the company alongside energy storage specialists with more than 40 years of combined Indian grid engineering experience. The battery
                management, power conversion, energy management and SCADA software are developed in-house.
              </p>
            </div>
            <div>
              <h3 className="text-heading-3 text-ink">Our mission</h3>
              <p className="mt-3 text-body text-ink-2">{MISSION}</p>
            </div>
            <div>
              <h3 className="text-heading-3 text-ink">Our vision</h3>
              <p className="mt-3 text-body text-ink-2">{VISION}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABT-11: leadership strip (microtek.in leadership pattern) */}
      <section id="leadership" aria-labelledby="leadership-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <div className="mb-8 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro title={<span id="leadership-title">Leadership</span>} lead="IIT alumni and energy storage specialists with more than 40 years of combined Indian grid engineering experience." className="mb-0 lg:mb-0" />
            <Button href="/leadership" variant="tertiary">
              Meet the leadership
            </Button>
          </div>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERS.map((l) => (
              <li key={l.id} className="grid grid-cols-[6rem_1fr] items-center gap-5 border-t border-line pt-6">
                <PhotoNeeded subject={`Portrait: ${l.role}`} ratio="4/5" compact />
                <div>
                  <h3 className="text-heading-3 text-ink">{l.name}</h3>
                  <p className="mt-1 text-small text-ink-2">{l.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <SampleContent needed="leader names, roles and portraits" className="mt-8" />
        </div>
      </section>

      {/* ABT-12: engineered in-house (microtek.in R&D and plant pattern) */}
      <section id="in-house" aria-labelledby="in-house-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <SectionIntro title={<span id="in-house-title">Engineered and built in-house</span>} lead="The software that runs every system is developed by our own team, and every system is assembled and tested in Ghaziabad." />
            <dl className="border-t border-line">
              {IN_HOUSE.map((t) => (
                <div key={t.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <dt className="text-body font-[500] text-ink">{t.title}</dt>
                  <dd className="text-body text-ink-2">{t.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <StatBand stats={RND_STATS} leadFirst={false} className="md:grid-cols-3" />
              <SampleContent needed="patent count and R&D headcount" className="mt-6" />
            </div>
          </div>
          <figure className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-media bg-surface">
              <Image src="/images/factory/factory-cabinet-row.webp" alt="Four finished Lith-On outdoor battery cabinets standing in a row on the factory floor" fill sizes="(min-width: 1024px) 36vw, 100vw" quality={80} className="object-cover" />
            </div>
            <figcaption className="mt-4 grid grid-cols-2 gap-6 border-t border-line pt-4">
              <span>
                <span className="tabular block text-heading-2 text-ink">20,000 sq. ft.</span>
                <span className="text-small text-ink-2">Assembly and testing plant, Ghaziabad</span>
              </span>
              <span>
                <span className="tabular block text-heading-2 text-ink">250 MWh</span>
                <span className="text-small text-ink-2">Annual manufacturing capacity</span>
              </span>
            </figcaption>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              <Button href="/capabilities" variant="tertiary">
                Manufacturing
              </Button>
              <Button href="/technology" variant="tertiary">
                Technology
              </Button>
            </div>
          </figure>
        </div>
      </section>

      {/* ABT-05 */}
      <section id="manufacturing" aria-labelledby="sites-title" className="section scroll-mt-24">
        <div className="container-site">
          <SectionIntro title={<span id="sites-title">Our offices</span>} lead="Our manufacturing unit and registered office in Ghaziabad, and our corporate office in Noida." split className="mb-8 lg:mb-10" />
          <SitesSplit plantLink />
        </div>
      </section>

      {/* ABT-07 */}
      <section id="timeline" aria-labelledby="timeline-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="timeline-title">Our growth</span>} lead="From a first lithium battery to fully integrated storage systems, since 2022." split className="mb-8 lg:mb-10" />
          <HorizontalRail label="Company timeline">
            {TIMELINE.map((t, i) => (
              <RailItem key={t.year} className="w-[min(76vw,300px)] lg:w-[280px]">
                <div className="relative pt-8">
                  <span aria-hidden="true" className="absolute top-[11px] right-[-24px] left-0 h-px bg-line-strong" />
                  <span aria-hidden="true" className={`absolute top-1.5 left-0 size-3 rounded-full ${i === TIMELINE.length - 1 ? "bg-lithon-blue" : "border-2 border-lithon-blue bg-canvas-warm"}`} />
                  <p className="tabular text-heading-2 text-ink">{t.year}</p>
                  <h3 className="mt-2 text-body font-[500] text-ink">{t.title}</h3>
                  <p className="mt-1 text-small text-ink-2">{t.text}</p>
                </div>
              </RailItem>
            ))}
          </HorizontalRail>
        </div>
      </section>

      {/* ABT-13: presence and recognition (microtek.in global presence and awards pattern) */}
      <section id="presence" aria-labelledby="presence-title" className="section scroll-mt-24">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <SectionIntro title={<span id="presence-title">Where our systems run</span>} lead="Deployed in 25+ countries across four regions." />
            <ul className="flex flex-wrap gap-2" aria-label="Regions">
              {REGIONS.map((r) => (
                <li key={r} className="rounded-full border border-lithon-blue px-4 py-1.5 text-small text-lithon-blue">
                  {r}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-small font-[500] text-ink-3">Countries include</h3>
            <ul className="mt-3 grid grid-cols-2 border-t border-line sm:grid-cols-3">
              {EXPORT_COUNTRIES.map((c) => (
                <li key={c} className="border-b border-line py-3 text-body text-ink">
                  {c}
                </li>
              ))}
            </ul>
            <SampleContent needed="the country list (from the decks) and permission to name countries" className="mt-6" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="text-heading-2 text-ink">Recognition</h3>
            <ol className="mt-6 border-t border-line">
              {AWARDS.map((a) => (
                <li key={`${a.year}-${a.title}-${a.body}`} className="grid grid-cols-[4rem_1fr] border-b border-line py-5">
                  <span className="tabular text-small text-ink-3">{a.year}</span>
                  <div>
                    <p className="text-body font-[500] text-ink">{a.title}</p>
                    <p className="mt-1 text-small text-ink-2">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <SampleContent needed="awards, exhibitions and the awarding bodies" className="mt-6" />
          </div>
        </div>
      </section>

      {/* ABT-08 */}
      <section id="certifications" aria-labelledby="standards-title" className="section scroll-mt-24 bg-lithon-blue text-on-dark ground-pattern pattern-plus pattern-on-dark">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <h2 id="standards-title" className="text-heading-1 text-on-dark">
              Standards
            </h2>
            <div className="mt-6">
              <Button href="/certifications" variant="tertiary" tone="dark">
                Certifications
              </Button>
            </div>
          </div>
          <dl className="border-t border-white/25 lg:col-span-8">
            {STANDARDS.map((s) => (
              <div key={s.code} className="grid gap-1 border-b border-white/25 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="tabular text-heading-3 text-on-dark">{s.code}</dt>
                <dd className="text-body text-on-dark-2">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ABT-09 */}
      <section aria-labelledby="values-title" className="section-tight">
        <div className="container-site">
          <SectionIntro title={<span id="values-title">What we hold to</span>} className="mb-8 lg:mb-10" />
          <ol className="grid gap-x-6 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <li key={v.title} className="grid grid-cols-[3rem_1fr] border-t border-line py-6">
                <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-heading-3 text-ink">{v.title}</h3>
                  <p className="mt-2 text-body text-ink-2">{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABT-10 */}
      <ClosingCTA
        variant="statement"
        title={["Visit the plant", "in Ghaziabad"]}
        lead="See how systems are assembled and tested at our Ghaziabad plant, and talk through your site with our engineers."
        primary={{ label: "Arrange a visit", href: "/contact" }}
        links={[
          { label: "Manufacturing", href: "/capabilities", description: "Our six-step process" },
          { label: "Careers", href: "/careers", description: "Join the team in Noida" },
          { label: "Distributors", href: "/distributor", description: "Partner with Lith-On" },
        ]}
      />
    </div>
  );
}
