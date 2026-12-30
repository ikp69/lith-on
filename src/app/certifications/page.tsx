import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { MediaFrame } from "@/components/system/MediaFrame";
import { PageHero } from "@/components/system/PageHero";
import { SectionIntro } from "@/components/system/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";
import { CertificationBadges } from "@/components/certifications/CertificationBadges";
import { CERTIFICATE_HOLDER } from "@/data/certificates";
import { MANUFACTURING_UNIT, oneLine } from "@/data/offices";
import { pageMetadata } from "@/lib/seo";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/certifications",
  title: "Certifications | IEC 61508, IEC 62619, ISO 9001, BIS | Lith-On",
  description:
    "Lith-On battery storage is built to IEC 61508, IEC 61850, IEC 62619, IEC 61439-1, ISO 9001, ISO 14001 and BIS. See what each covers and request documents.",
});

/**
 * /certifications (audit §6, CRT-01–04). Utility hero (CRT-01) → certificate
 * badges (CertificationBadges, src/data/certificates.ts) → standard
 * rows: name large, scope in one line, applicable products as tags (CRT-02) →
 * grouped two-column list of in-house testing and project documentation, with
 * the note as a footnote (CRT-03) → inline closing (CRT-04).
 *
 * Sources: LITHON_DATA_VAULT.md §5 (trifecta; ISO 9001, ISO 14001, IEC 62619 and
 * IEC 61439-1 added by owner instruction, 5 Dec 2026), §3 (enclosures);
 * content/capabilities.md (testing laboratory, regulatory documentation).
 * Removed as unsourced (CLAIMS_REVIEW §5 items 3 and 7): the SIL level, the
 * document checklist of specific test reports, the NDA note, "within 48 hours"
 * and the named compliance packages.
 */

/* `applies` tags for the four standards added 5 Dec 2026 follow each standard's usual scope; confirm against the certificates when they arrive. */
const STANDARDS: { code: string; name: string; scope: string; applies?: string[] }[] = [
  {
    code: "IEC 61508",
    name: "Functional safety",
    scope: "Safety-related electrical, electronic and programmable systems. Covers the SIL-rated battery and PCS controller architecture.",
    applies: ["Battery management system", "PCS controller"],
  },
  {
    code: "IEC 61850",
    name: "Grid communication",
    scope: "The international protocol for substation automation, teleprotection and grid-interactive SCADA integration with utilities.",
    applies: ["Energy management system", "SCADA interface"],
  },
  {
    code: "BIS",
    name: "Bureau of Indian Standards",
    scope: "Mandatory compliance for lithium cell chemistry, module packaging and domestic distribution in India.",
    applies: ["Cells", "Modules", "Domestic supply"],
  },
  {
    code: "IEC 62619",
    name: "Industrial lithium battery safety",
    scope: "Safety requirements for secondary lithium cells and batteries used in industrial applications, including stationary energy storage.",
    applies: ["Cells", "Modules", "Battery management system"],
  },
  {
    code: "IEC 61439-1:2020",
    name: "Low-voltage switchgear assemblies",
    scope: "General rules for low-voltage switchgear and controlgear assemblies, including design verification, temperature rise and short-circuit withstand.",
    applies: ["Switchgear panels", "Control panels"],
  },
  {
    code: "ISO 9001:2015",
    name: "Quality management",
    scope: "The international standard for quality management systems: documented, audited processes for design, production and continual improvement.",
    applies: ["Design", "Manufacturing", "Ghaziabad plant"],
  },
  {
    code: "ISO 14001:2015",
    name: "Environmental management",
    scope: "The international standard for environmental management systems: identifying, controlling and reducing environmental impact.",
    applies: ["Manufacturing", "Ghaziabad plant"],
  },
  {
    code: "IP55 / IP67",
    name: "Enclosure protection",
    scope: "Outdoor cabinets are IP55-rated against dust and water jets; Lith-On 1 MWh cell compartments are IP67-sealed. Each product page lists its own rating.",
    applies: ["Lith-On C&I", "Lith-On 1 MWh", "Max-20HC"],
  },
];

const TESTING = [
  { title: "Insulation and dielectric", text: "High-voltage isolation between live circuits and chassis ground, up to 3,000 V DC." },
  { title: "Thermal chamber cycling", text: "Rapid shifts from −20 °C to +60 °C to verify BMS temperature trip points and heat dissipation." },
  { title: "Vibration and mechanical stress", text: "Busbar weld integrity and harness retention under transport and earthquake load simulation." },
  { title: "Grid simulation and islanding", text: "Sub-20 ms transfer switching and harmonic distortion below 3% THD on a live bi-directional AC bench." },
];

const PROJECT_DOCS = [
  { title: "Standards evidence", text: "Documentation for each standard above, for procurement and tender evaluation." },
  { title: "Product datasheets", text: "Specifications for each system, including enclosure ratings and electrical data." },
  { title: "Utility approvals", text: "Documentation support for state DISCOM approvals, Chief Electrical Inspectorate (CEIG) compliance and net-metering permits." },
  { title: "End-of-line validation", text: "Every system is capacity-verified, insulation-tested and checked for automatic safety trips before it leaves the Ghaziabad plant." },
];

const link = "text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm";

function DocList({ id, title, items }: { id: string; title: string; items: { title: string; text: string }[] }) {
  return (
    <div>
      <h3 id={id} className="text-heading-3 text-ink">
        {title}
      </h3>
      <dl aria-labelledby={id} className="mt-5 border-t border-line">
        {items.map((d) => (
          <div key={d.title} className="border-b border-line py-5">
            <dt className="text-body font-[500] text-ink">{d.title}</dt>
            <dd className="mt-1 text-body text-ink-2">{d.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function CertificationsPage() {
  return (
    <div className="bg-canvas">
      {/* CRT-01 */}
      <PageHero
        variant="utility"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Certifications" }]}
        title={["Battery storage certifications", "and standards"]}
        emphasisLine={1}
        lead="Every Lith-On system is designed, built and tested to seven international and Indian standards, from cell and functional safety to grid communication, quality and environmental management."
        primary={{ label: "Request documents", href: "/contact?type=assessment" }}
        secondary={{ label: "Why certification matters", href: "/why-lith-on#certifications" }}
      />

      {/* Certification badges (owner, 8 Dec 2026): text only, no documents or logos */}
      <section id="certificates" aria-labelledby="certificates-title" className="section scroll-mt-24">
        <div className="container-site">
          <SectionIntro
            title={<span id="certificates-title">Our certifications</span>}
            lead="Management system, standards and product compliance certifications for our manufacturing unit."
            split
            className="mb-6"
          />
          <p className="mb-10 max-w-3xl text-small text-ink-3 lg:mb-14">
            Certifications are held by {CERTIFICATE_HOLDER}, a Lith-On group company, for our manufacturing unit at {oneLine(MANUFACTURING_UNIT)}.
          </p>
          <CertificationBadges />
        </div>
      </section>

      {/* CRT-02 */}
      <section aria-labelledby="standards-title" className="section">
        <div className="container-site">
          <SectionIntro
            title={<span id="standards-title">The seven-certification wall</span>}
            lead="Seven standards, held together, form our compliance framework. Enclosure ratings are set per product."
            split
            className="mb-8 lg:mb-10"
          />
          <Reveal>
            <ul className="border-t border-ink">
              {STANDARDS.map((s) => (
                <li key={s.code} className="grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:gap-6 lg:py-10">
                  <div className="lg:col-span-4">
                    <p className="tabular text-heading-1 text-ink">{s.code}</p>
                    <p className="mt-1 text-body font-[500] text-lithon-blue">{s.name}</p>
                  </div>
                  <p className="text-body text-ink-2 lg:col-span-5">{s.scope}</p>
                  {s.applies ? (
                    <ul aria-label={`${s.code} applies to`} className="flex flex-wrap content-start gap-2 lg:col-span-3 lg:justify-end">
                      {s.applies.map((a) => (
                        <li key={a} className="rounded-full border border-line px-3 py-1 text-label text-ink-2">
                          {a}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CRT-03 */}
      <section aria-labelledby="documents-title" className="section bg-canvas-warm ground-pattern pattern-plus pattern-fade">
        <div className="container-site">
          <div className="mb-12 grid items-center gap-10 lg:mb-16 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <SectionIntro
                title={<span id="documents-title">Testing and documentation</span>}
                lead="What our plant laboratory verifies, and what procurement teams can request for a project."
                className="mb-0 lg:mb-0"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <MediaFrame
                src="/images/factory/line/cell-data-operator.webp"
                alt="Lith-On operator at a desk with cell test results on screen and an open logbook"
                ratio="3/2"
                sizes="(min-width: 1024px) 50vw, 100vw"
                caption="Recording cell test results at the Ghaziabad plant"
              />
            </div>
          </div>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <DocList id="testing-title" title="Tested in-house" items={TESTING} />
            <DocList id="project-docs-title" title="Available for your project" items={PROJECT_DOCS} />
          </div>
          <p className="mt-10 max-w-3xl text-small text-ink-3">
            Documents are shared on request with procurement teams, EPC contractors and utility evaluators. Include your project or tender reference when you{" "}
            <Link href="/contact?type=assessment" className={link}>
              contact our engineering team
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CRT-04 */}
      <ClosingCTA
        variant="inline"
        title={["Need compliance documents for a tender?"]}
        lead="Tell us the project and the standards you need evidence for."
        primary={{ label: "Request documents", href: "/contact?type=assessment" }}
        secondary={{ label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF }}
      />
    </div>
  );
}
