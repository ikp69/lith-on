import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/system/Button";
import { MediaFrame } from "@/components/system/MediaFrame";
import { PageHero } from "@/components/system/PageHero";
import { SectionNav } from "@/components/system/SectionNav";
import { SectionIntro } from "@/components/system/SectionIntro";
import { StatBand } from "@/components/system/Stat";
import { MonitoringScreens } from "@/components/warranty/MonitoringScreens";
import { TelemetryPanel } from "@/components/warranty/TelemetryPanel";
import { WarrantyRegistration } from "@/components/warranty/WarrantyRegistration";
import { whatsappLink } from "@/data/home-products";
import { SERVICE_STATS } from "@/data/demo-content";
import { FAQ_GROUPS } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";
import { SUPPORT_PHONE, SUPPORT_PHONE_HREF, TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/warranty-and-support",
  title: "Warranty and Support for Battery Storage | Lith-On",
  description:
    "Lith-On's 10-year manufacturer warranty on storage systems, online registration, 24/7 cloud monitoring from Noida and spare parts from our Ghaziabad plant.",
});

/**
 * /warranty-and-support (audit §6.17). Editorial hero with the cycle rating as
 * the visual (WAR-01) → how the warranty works: what sets the terms, coverage,
 * conditions (WAR-02). Owner decision 26 Nov 2026: a 10-year manufacturer
 * warranty site-wide (vault §2; replaces the 20 Nov "depends on the product"
 * decision, CLAIMS_REVIEW item 20). No capacity floor is stated → telemetry illustration and 99.9% (WAR-03) → spare parts
 * (WAR-04) → one support panel (WAR-05/06 merged). Owner decision 29 Nov 2026: this page states no on-site
 * response-time commitment, so the response-time scale is removed (docs/REDESIGN_PLAN.md, decision 4). Sources:
 * content/warranty-and-support.md; 99.9% availability from
 * content/why-lith-on.md (kept per CLAIMS_REVIEW §3).
 *
 * 11 Dec 2026 (microtek.in customer-care audit): system registration in three
 * steps with a WhatsApp alternative (WAR-07), service coverage figures in the
 * spare-parts section (figures kept without a sample tag, owner 23 Dec 2026; no turnaround time,
 * per the 29 Nov decision) and support FAQs in the page (WAR-08).
 */

const SUPPORT_FAQS = (FAQ_GROUPS.find((g) => g.id === "support")?.faqs ?? []).slice(0, 5);

const REGISTER_STEPS = [
  { title: "Find the serial number", text: "It is on the label inside the cabinet door or on the battery pack." },
  { title: "Add the installation details", text: "Site, city and the date the system was commissioned or bought." },
  { title: "We confirm by email", text: "Our support team links the system to your site and replies with the registration." },
];

const REGISTER_WHATSAPP = whatsappLink("Hello Lith-On, I would like to register my Lith-On system for warranty and support.");

const COVERAGE = [
  { title: "Structure and workmanship", text: "Module enclosures, copper busbars, laser-welded terminals, internal cabling and the IceBattery® coating." },
  { title: "Power electronics and BMS", text: "Repair or replacement of cell-level BMS boards, active balancers, pyrofuses, contactors and sensors." },
];

const TERMS = [
  { title: "Ten years", text: "Every Lith-On storage system carries a 10-year manufacturer warranty from commissioning." },
  { title: "Backed by cycle life", text: "Cells are rated for 8,000+ cycles (C&I) / 6,000+ (residential) at 88–90% depth of discharge, with a 15–20 year design life." },
  { title: "Operating conditions", text: "Operation within the recommended temperature and C-rate limits." },
];

const link = "text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm";

export default function WarrantyAndSupportPage() {
  return (
    <div className="bg-canvas">
      {/* WAR-01 */}
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Warranty and support" }]}
        title={["Battery storage warranty", "and support"]}
        emphasisLine={1}
        lead="Every Lith-On system carries a 10-year manufacturer warranty, backed by documented cycle-life testing, and is monitored around the clock from Noida."
        visual={
          <div className="@container border-t border-ink pt-4">
            <p className="tabular text-[clamp(88px,34cqw,240px)] leading-[0.85] font-[300] tracking-[-0.05em] text-lithon-blue">
              <CountUp value={8000} />
              <span className="text-[0.4em]">+</span>
            </p>
            <p className="mt-4 text-heading-3 text-ink">cycles at 88–90% depth of discharge for C&I systems (6,000+ residential)</p>
          </div>
        }
      />

      {/* Sticky section bar (microtek.in customer-care pattern) */}
      <SectionNav items={[{ id: "warranty", label: "Warranty" }, { id: "monitoring", label: "Monitoring" }, { id: "parts", label: "Spare parts" }, { id: "register", label: "Register a system" }, { id: "support-faqs", label: "FAQs" }, { id: "contact", label: "Get help" }]} />

      {/* WAR-02 */}
      <section id="warranty" aria-labelledby="warranty-title" className="section scroll-mt-32 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="warranty-title">How the warranty works</span>} lead="A 10-year manufacturer warranty on every system, backed by 8,000+ rated cycles (C&I) / 6,000+ (residential)." split className="mb-8 lg:mb-10" />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <h3 className="text-heading-3 text-ink">The terms</h3>
              <ol className="mt-4 border-t border-ink">
                {TERMS.map((t, i) => (
                  <li key={t.title} className="flex gap-5 border-b border-line py-6">
                    <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="text-heading-3 text-ink">{t.title}</p>
                      <p className="mt-1 text-body text-ink-2">{t.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h3 className="text-heading-3 text-ink">What it covers</h3>
              <dl className="mt-4 border-t border-line">
                {COVERAGE.map((c) => (
                  <div key={c.title} className="border-b border-line py-4">
                    <dt className="text-body font-[500] text-ink">{c.title}</dt>
                    <dd className="mt-1 text-small text-ink-2">{c.text}</dd>
                  </div>
                ))}
              </dl>
              <details className="group mt-4">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-small font-[500] text-lithon-blue [&::-webkit-details-marker]:hidden">
                  Conditions
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <ul className="mt-3 space-y-2 border-l-2 border-line pl-4 text-small text-ink-2">
                  <li>The warranty runs for 10 years from commissioning.</li>
                  <li>It applies when the system is operated within its recommended temperature and C-rate limits.</li>
                  <li>Cells are rated for 8,000+ cycles (C&I) / 6,000+ (residential) at 88–90% depth of discharge.</li>
                  <li>
                    For the full terms for your system,{" "}
                    <Link href="/contact?type=support" className={link}>
                      contact our support team
                    </Link>
                    .
                  </li>
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* WAR-03 */}
      <section id="monitoring" aria-labelledby="monitoring-title" className="section scroll-mt-32">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="monitoring-title" className="text-heading-1 text-ink">
              Monitored cell by cell
            </h2>
            <p className="mt-4 text-body text-ink-2">
              Every commercial and industrial system connects to our cloud SCADA platform over encrypted cellular or industrial Ethernet links. Cell voltages, temperatures,
              string currents and enclosure humidity are logged in real time, and analysis of resistance and balancing drift flags a weakening cell early.
            </p>
            <div className="mt-8 border-t border-line pt-6">
              <p className="tabular text-stat-l text-ink">
                <CountUp value={99.9} decimals={1} />
                <span className="text-[0.32em] font-[500]">%</span>
              </p>
              <p className="mt-3 text-body font-[500] text-ink">Power availability</p>
              <p className="mt-1 text-small text-ink-3">Maintained with 24/7 remote monitoring and factory-trained field engineers</p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <TelemetryPanel />
          </div>
          <div className="lg:col-span-12 lg:mt-6">
            <MonitoringScreens />
          </div>
        </div>
      </section>

      {/* WAR-04: no response-time commitment on this page (owner decision 29 Nov 2026) */}
      <section id="parts" aria-labelledby="parts-title" className="section-tight scroll-mt-32 bg-canvas-warm ground-pattern pattern-cells pattern-fade">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <SectionIntro
              title={<span id="parts-title">Diagnostics and spare parts</span>}
              lead="Remote diagnostics run 24/7. Replacement modules, BMS boards and contactors ship directly from our Ghaziabad plant."
            />
            <StatBand stats={SERVICE_STATS} leadFirst={false} className="md:grid-cols-2" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <MediaFrame
              src="/images/factory/line/bms-board-check.webp"
              alt="Lith-On technician checking a battery management board above an open battery pack"
              ratio="4/5"
              sizes="(min-width: 1024px) 30vw, 100vw"
              caption="Checking a BMS board at the Ghaziabad plant"
            />
          </div>
        </div>
      </section>

      {/* WAR-07: system registration (microtek.in paperless warranty pattern) */}
      <section id="register" aria-labelledby="register-title" className="section scroll-mt-32">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="register-title" className="text-heading-1 text-ink">
              Register your system
            </h2>
            <p className="mt-4 text-lead text-ink-2">Registering links your system to your site, so warranty and support requests start with your records in hand.</p>
            <ol className="mt-8 border-t border-line">
              {REGISTER_STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] border-b border-line py-5">
                  <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-body font-[500] text-ink">{s.title}</p>
                    <p className="mt-1 text-small text-ink-2">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-small text-ink-2">
              Prefer WhatsApp?{" "}
              <a href={REGISTER_WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>
                Send us the serial number on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div className="rounded-media border border-line bg-canvas p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
            <WarrantyRegistration />
          </div>
        </div>
      </section>

      {/* WAR-08: support FAQs (microtek.in customer-care pattern) */}
      <section id="support-faqs" aria-labelledby="support-faqs-title" className="section-tight scroll-mt-32 bg-canvas-warm">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <h2 id="support-faqs-title" className="text-heading-1 text-ink">
              Common questions
            </h2>
            <div className="mt-6">
              <Button href="/faqs" variant="tertiary">
                All FAQs
              </Button>
            </div>
          </div>
          <div className="border-t border-line lg:col-span-8">
            {SUPPORT_FAQS.map((f) => (
              <details key={f.id} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-body font-[500] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-ink-3 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="measure pb-5 text-body text-ink-2">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* WAR-05/06 */}
      <section id="contact" aria-labelledby="help-title" className="section scroll-mt-32">
        <div className="container-site">
          <div className="grid gap-10 rounded-media border border-line p-6 sm:p-10 lg:grid-cols-12 lg:gap-6 lg:p-14">
            <div className="lg:col-span-5">
              <h2 id="help-title" className="text-heading-1 text-ink">
                Need help with a system?
              </h2>
              <p className="mt-4 text-body text-ink-2">Open a support request and our Noida engineering team will pick it up. If a system is offline, call us as well.</p>
              <div className="mt-8">
                <Button href="/contact?type=support" arrow>
                  Open a support request
                </Button>
              </div>
            </div>
            <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              <div className="border-t border-line pt-4">
                <dt className="text-small text-ink-3">Technical support line</dt>
                <dd className="mt-1 text-heading-3 text-ink">
                  <a href={TOLL_FREE_HREF} className={link}>
                    {TOLL_FREE}
                  </a>
                </dd>
                <dd className="mt-1 text-body text-ink">
                  <a href={SUPPORT_PHONE_HREF} className={link}>
                    {SUPPORT_PHONE}
                  </a>
                </dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-small text-ink-3">Engineering email</dt>
                <dd className="mt-1 text-body text-ink">
                  <a href="mailto:tech@lith-onbharat.com" className={link}>
                    tech@lith-onbharat.com
                  </a>
                </dd>
              </div>
              <div className="border-t border-line pt-4 sm:col-span-2">
                <dt className="text-small text-ink-3">Hours</dt>
                <dd className="mt-1 text-body text-ink-2">Standard support Monday to Saturday, 9:00 am to 7:00 pm IST. Emergency remote diagnostics 24/7.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
