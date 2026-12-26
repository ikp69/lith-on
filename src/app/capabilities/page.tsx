import type { Metadata } from "next";
import Image from "next/image";
import { SitesSplit } from "@/components/company/SitesSplit";
import { Reveal } from "@/components/motion/Reveal";
import { DeliverySteps } from "@/components/services/DeliverySteps";
import { BentoGrid, BentoTile } from "@/components/system/BentoGrid";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { HorizontalRail, RailItem } from "@/components/system/HorizontalRail";
import { MediaFrame } from "@/components/system/MediaFrame";
import { PageHero } from "@/components/system/PageHero";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SectionIntro } from "@/components/system/SectionIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/capabilities",
  title: "Manufacturing | Ghaziabad Battery Plant | Lith-On",
  description:
    "Inside Lith-On's 20,000 sq. ft. Ghaziabad plant: six-step assembly, an in-house testing laboratory and turnkey EPC delivery, with 250 MWh of annual capacity.",
});

/**
 * /capabilities (audit §6, CAP-01–06). Plant photographs come from the December
 * 2026 factory photoshoot (scripts/factory-photos.mjs). The IceBattery
 * coating stage still shows a PhotoNeeded slot because the shoot has no picture
 * of it. Busbars are both laser-welded and fastened with nuts (owner, 26 Dec
 * 2026); the step 3 photo shows the fastening, so its alt text says so. Lab photos (CAP-04) are also still wanted.
 *
 * Editorial hero (CAP-01) → shared SitesSplit (CAP-02) → six-stage assembly
 * rail (CAP-03, M5) → testing bento, one figure per test (CAP-04) → EPC
 * stepper (CAP-05, M7) → split closing (CAP-06).
 * Source: content/capabilities.md; capacity figures, vault §1.
 */

const STAGES: { title: string; text: string; photo?: { src: string; alt: string } }[] = [
  {
    title: "Cell sorting and grading",
    photo: { src: "/images/factory/line/cell-resistance-test.webp", alt: "Two Lith-On technicians measuring the internal resistance of blue battery cells at a test bench" },
    text: "Every incoming Tier-1 cell is tested for internal resistance, open-circuit voltage and capacity, then matched within tight tolerances for uniform ageing.",
  },
  {
    title: "Module assembly",
    photo: { src: "/images/factory/line/placing-cells.webp", alt: "A technician's hand lowering a cell into a battery pack beside rows of fitted cells" },
    text: "Matched cells go into high-impact structural frames with fire-retardant polymers and high-strength aluminium side plates.",
  },
  {
    title: "Laser busbar welding",
    photo: { src: "/images/factory/line/busbar-fitting.webp", alt: "Technician fastening metal busbars across the cell terminals of a battery pack by hand" },
    text: "Cell terminals are laser-welded to nickel-plated copper busbars, a low-resistance bond that resists vibration and thermal cycling. Threaded terminals are fastened with nuts.",
  },
  {
    title: "BMS and sensor harness",
    photo: { src: "/images/factory/line/bms-fitting.webp", alt: "Circuit board being screwed into a battery pack enclosure" },
    text: "Voltage sensing leads, dual-point thermistors and active balancing harnesses are routed and secured with automotive-grade locking connectors.",
  },
  {
    title: "IceBattery® coating",
    text: "The proprietary inorganic ceramic shield is applied to the enclosure for high solar reflectance and far-infrared heat radiation.",
  },
  {
    title: "Burn-in and end-of-line validation",
    photo: { src: "/images/factory/line/pack-testing.webp", alt: "Technician connecting a finished battery pack to test equipment" },
    text: "Complete systems run on multi-channel cyclers for 100% capacity verification, insulation and dielectric testing, and automatic safety-trip checks.",
  },
];

const TESTS = [
  { figure: "3,000 V DC", title: "Insulation and dielectric", text: "High-voltage isolation between live circuits and chassis ground." },
  { figure: "−20 to +60 °C", title: "Thermal chamber cycling", text: "Rapid temperature shifts verify BMS trip points and heat dissipation." },
  { figure: "< 20 ms", title: "Grid simulation and islanding", text: "UPS transfer switching on a live bi-directional AC test bench." },
  { figure: "< 3% THD", title: "Harmonic distortion", text: "Power quality checked on the same grid-simulation bench." },
  { figure: null, title: "Vibration and mechanical stress", text: "Busbar weld integrity and harness retention under transport and earthquake load simulation." },
];

const EPC = [
  { title: "Energy audit", text: "Second-by-second power logging of peak demand, diesel run hours and time-of-day penalties." },
  { title: "Sizing and modelling", text: "kWh capacity, inverter rating and solar matching, with transparent payback and ROI." },
  { title: "Turnkey EPC", text: "Foundations, DC and AC cabling, switchgear, transformer integration and fire-suppression plumbing." },
  { title: "Approvals", text: "Documentation for DISCOM approvals, CEIG compliance and net-metering permits." },
  { title: "Commissioning", text: "Field commissioning, staff training and 24/7 cloud SCADA monitoring." },
];

export default function CapabilitiesPage() {
  return (
    <div className="bg-canvas">
      {/* CAP-01 (interim) */}
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Company", href: "/about" }, { label: "Capabilities" }]}
        title={["Battery systems built", "and tested in Ghaziabad"]}
        emphasisLine={1}
        lead="Every Lith-On system is assembled to a documented six-step process and validated in our own laboratory before it ships."
        primary={{ label: "Book a plant visit", href: "/contact?type=factory-visit" }}
        secondary={{ label: "See the process", href: "#process" }}
        visual={
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-surface">
              <Image src="/images/factory/line/cell-fixing-station.webp" alt="Lith-On technician fitting cells into a battery pack at the cell fixing station" fill priority sizes="(min-width: 1024px) 30vw, 100vw" quality={80} className="object-cover" />
            </div>
            <figcaption className="mt-2 text-small text-ink-3">Cell fixing station, Ghaziabad plant</figcaption>
          </figure>
        }
      />

      {/* CAP-02 */}
      <section aria-labelledby="sites-title" className="section-tight">
        <div className="container-site">
          <SectionIntro title={<span id="sites-title">Our offices</span>} lead="Our manufacturing unit and registered office in Ghaziabad, and our corporate office in Noida." split className="mb-8 lg:mb-10" />
          <SitesSplit detail />
        </div>
      </section>

      {/* CAP-03 */}
      <section id="process" aria-labelledby="process-title" className="section scroll-mt-24 bg-canvas-warm ground-pattern pattern-cells pattern-fade">
        <div className="container-site">
          <HorizontalRail
            label="Six-step assembly process"
            scrollDriven
            header={<SectionIntro title={<span id="process-title">Six steps, every system</span>} lead="The same documented sequence for a battery module or a 5 MWh container." split className="mb-8 lg:mb-10" reveal={false} />}
          >
            {STAGES.map((s, i) => (
              <RailItem key={s.title} className="w-[min(80vw,340px)] lg:w-[360px]">
                <article>
                  {s.photo ? (
                    <MediaFrame src={s.photo.src} alt={s.photo.alt} ratio="4/3" sizes="(min-width: 1024px) 360px, 80vw" />
                  ) : (
                    <PhotoNeeded subject={`${s.title}, on the Ghaziabad line`} size="1600 × 1200 px" ratio="4/3" />
                  )}
                  <p className="tabular mt-5 text-small text-ink-3">Step {i + 1} of 6</p>
                  <h3 className="mt-1 text-heading-3 text-ink">{s.title}</h3>
                  <p className="mt-2 text-small text-ink-2">{s.text}</p>
                </article>
              </RailItem>
            ))}
          </HorizontalRail>
        </div>
      </section>

      {/* CAP-04 */}
      <section aria-labelledby="lab-title" className="section">
        <div className="container-site">
          <SectionIntro title={<span id="lab-title">Our testing laboratory</span>} lead="Validation for harsh operating conditions, before a system reaches site." split className="mb-8 lg:mb-10" />
          <Reveal>
            <BentoGrid>
              {TESTS.map((t, i) => (
                <BentoTile key={t.title} cols={i < 2 ? 6 : 4} className="flex flex-col justify-between gap-8">
                  {t.figure ? <p className="tabular text-stat-l text-ink">{t.figure}</p> : <p className="text-heading-2 text-ink-3">Simulated in-house</p>}
                  <div>
                    <h3 className="text-heading-3 text-ink">{t.title}</h3>
                    <p className="mt-1 text-body text-ink-2">{t.text}</p>
                  </div>
                </BentoTile>
              ))}
            </BentoGrid>
          </Reveal>
        </div>
      </section>

      {/* CAP-05 */}
      <section aria-labelledby="epc-title" className="section-tight bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="epc-title">From audit to commissioning</span>} lead="Turnkey delivery for commercial, industrial and institutional clients." split className="mb-8 lg:mb-10" />
          <DeliverySteps steps={EPC} />
        </div>
      </section>

      {/* CAP-06 */}
      <ClosingCTA
        variant="split"
        title={["Visit the plant in Ghaziabad"]}
        lead="See cell grading, assembly and testing on the floor, and meet the engineers who will build your system."
        primary={{ label: "Book a plant visit", href: "/contact?type=factory-visit" }}
        secondary={{ label: "Certifications", href: "/certifications" }}
        image={{ src: "/images/factory/line/assembly-hall.webp", alt: "Technicians testing cells at a bench, with the assembly line across the green factory floor behind them" }}
      />
    </div>
  );
}
