import type { Metadata } from "next";
import Image from "next/image";
import { DeliverySteps } from "@/components/services/DeliverySteps";
import { Button } from "@/components/system/Button";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { MediaFrame } from "@/components/system/MediaFrame";
import { PageHero } from "@/components/system/PageHero";
import { SectionNav } from "@/components/system/SectionNav";
import { SectionIntro } from "@/components/system/SectionIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "BESS Installation, Commissioning and Monitoring | Lith-On",
  description:
    "End-to-end battery storage delivery: energy audit, sizing, installation, approvals, commissioning, 24/7 cloud monitoring and field service across India.",
});

/**
 * /services (audit §6.14). Editorial hero with an installation photo (SRV-01)
 * → five-step delivery stepper (SRV-02, no week numbers: none is sourced) and
 * site readiness → support after commissioning (SRV-03; the three support
 * plans are withheld, CLAIMS_REVIEW item 6) → field service, no response times (SRV-04) →
 * inline closing (SRV-05). Sources: content/capabilities.md (EPC steps),
 * content/warranty-and-support.md (monitoring, SLAs, site readiness, spares).
 */

const STEPS = [
  {
    title: "Energy audit",
    text: "Second-by-second power logging to find peak demand, generator run hours and time-of-day tariff penalties. To start, we need your monthly consumption, operating hours, roof or ground area for solar, grid tariff and how long power cuts last each day.",
  },
  { title: "Sizing and payback", text: "Battery capacity, inverter rating and any solar matched to your site, with a transparent payback projection." },
  { title: "Build and install", text: "Systems are built and tested at our Ghaziabad plant, then installed: foundations, DC and AC cabling, switchgear, transformer and fire suppression." },
  { title: "Approvals", text: "Documents for state discom approval, Chief Electrical Inspectorate (CEIG) compliance and net-metering permits." },
  { title: "Commissioning", text: "Field commissioning, staff training and connection to our 24/7 cloud SCADA monitoring." },
];

const READINESS = [
  { title: "Civil", text: "Plinth foundation drawings matched to soil bearing capacity and system weight." },
  { title: "Electrical", text: "Single-line diagrams for switchgear, neutral grounding, isolation transformers and utility meters." },
  { title: "Clearances", text: "Space for airflow, maintenance doors and cable entry." },
  { title: "Protection", text: "Earthing pits below 1 ohm, lightning protection and emergency stop buttons." },
];

const MONITORING = [
  { title: "Cell-by-cell telemetry", text: "Individual cell voltages, temperatures, string currents and enclosure humidity, logged in real time." },
  { title: "Anomaly detection", text: "Cloud analysis of internal resistance and balancing drift flags a weakening cell before it causes a failure." },
  { title: "Alerts and remote diagnosis", text: "Warnings and trips reach our Noida operations centre at once, for remote diagnosis and field dispatch." },
  { title: "Your dashboard", text: "State of charge, energy savings and diesel displaced on web and mobile." },
];

const FIELD_SERVICE = [
  { title: "Field engineers", text: "Factory-trained field engineers carry out on-site service across India." },
  { title: "Spare parts", text: "Replacement modules, BMS boards and contactors ship from our Ghaziabad plant." },
  { title: "Support hours", text: "Monday to Saturday, 9:00 am to 7:00 pm IST. Emergency remote diagnostics 24/7." },
];

export default function ServicesPage() {
  return (
    <div className="bg-canvas">
      {/* SRV-01 */}
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title={["Battery storage, from", "survey to 24/7 monitoring"]}
        emphasisLine={1}
        lead="We audit your site, build and install the system, commission it, and monitor it from Noida for its working life."
        primary={{ label: "Request technical sizing", href: "/contact?type=assessment" }}
        secondary={{ label: "Get support", href: "/contact?type=support" }}
        visual={
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-surface">
              <Image
                src="/images/installations/catalogue/lucknow-rack.webp"
                alt="An open Lith-On battery rack with its cabling and control display, installed indoors"
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 100vw"
                quality={75}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-small text-ink-3">A Lith-On battery rack installed in Lucknow</figcaption>
          </figure>
        }
      />

      {/* Sticky section bar (microtek.in customer-care pattern) */}
      <SectionNav items={[{ id: "delivery", label: "How a project runs" }, { id: "support", label: "After commissioning" }, { id: "coverage", label: "Field service" }]} />

      {/* SRV-02 */}
      <section id="delivery" aria-labelledby="delivery-title" className="section scroll-mt-32 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="delivery-title">How a project runs</span>} lead="One team from the first site visit to a system that is monitored around the clock." split className="mb-8 lg:mb-10" />
          <DeliverySteps steps={STEPS} />

          <div className="mt-16 grid gap-8 border-t border-line pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <h3 className="text-heading-3 text-ink">Getting your site ready</h3>
              <p className="mt-2 text-small text-ink-2">We provide preparation guidelines so commissioning goes smoothly and the warranty stays intact.</p>
            </div>
            <dl className="grid gap-x-6 sm:grid-cols-2 lg:col-span-8">
              {READINESS.map((r) => (
                <div key={r.title} className="border-t border-line py-4 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
                  <dt className="text-body font-[500] text-ink">{r.title}</dt>
                  <dd className="mt-1 text-small text-ink-2">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* SRV-03 */}
      <section id="support" aria-labelledby="support-title" className="section scroll-mt-32">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <h2 id="support-title" className="text-heading-1 text-ink">
              After commissioning
            </h2>
            <p className="mt-4 text-body text-ink-2">Every commercial and industrial system connects to our cloud SCADA platform over encrypted cellular or industrial Ethernet links.</p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="tabular text-heading-1 text-ink">8,000+ cycles</p>
              <p className="mt-1 text-small text-ink-2">C&I cell rating at 88–90% depth of discharge (6,000+ for residential), with a 10-year manufacturer warranty.</p>
              <div className="mt-4">
                <Button href="/warranty-and-support" variant="tertiary">
                  Warranty and support
                </Button>
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {MONITORING.map((m, i) => (
              <li key={m.title} className="grid grid-cols-[3rem_1fr] border-t border-line py-6 last:border-b">
                <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-heading-3 text-ink">{m.title}</h3>
                  <p className="mt-2 text-body text-ink-2">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SRV-04: field service without response-time commitments (owner decision 29 Nov 2026, docs/REDESIGN_PLAN.md decision 4) */}
      <section id="coverage" aria-labelledby="coverage-title" className="section-tight scroll-mt-32 bg-canvas-warm ground-pattern pattern-dots pattern-fade">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <h2 id="coverage-title" className="text-heading-1 text-ink">
              Field service
            </h2>
            <div className="mt-8">
              <MediaFrame
                src="/images/factory/line/double-door-cabinet.webp"
                alt="Lith-On double-door C&I storage cabinet standing indoors, seen from the front corner"
                ratio="4/5"
                sizes="(min-width: 1024px) 33vw, 100vw"
                caption="A Lith-On C&I storage cabinet"
              />
            </div>
          </div>
          <dl className="border-t border-line lg:col-span-6 lg:col-start-7">
            {FIELD_SERVICE.map((f) => (
              <div key={f.title} className="border-b border-line py-5">
                <dt className="text-body font-[500] text-ink">{f.title}</dt>
                <dd className="mt-1 text-small text-ink-2">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SRV-05 */}
      {/* Inline: Solutions (the group overview) ends with the Statement closing */}
      <ClosingCTA
        variant="inline"
        title={["Plan your project with our engineers"]}
        lead="Tell us about your site and we will recommend a system and a plan to deliver it."
        primary={{ label: "Request technical sizing", href: "/contact?type=assessment" }}
        secondary={{ label: "Support for an installed system", href: "/contact?type=support" }}
      />
    </div>
  );
}
