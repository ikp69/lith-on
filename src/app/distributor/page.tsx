import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DistributorForm } from "@/components/distributor/DistributorForm";
import { ClientNames } from "@/components/home-range/ClientNames";
import { Reveal } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/system/MediaFrame";
import { SectionIntro } from "@/components/system/SectionIntro";
import { HOME_FAMILIES } from "@/data/home-products";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/distributor",
  title: "Become a Dealer or Distributor | Lith-On",
  description:
    "Sell Lith-On lithium batteries, inverters and storage made in Ghaziabad, with marketing, leads, technician and sales training, and warranty support.",
});

/**
 * /distributor (audit §6, DIS-01–03), rebuilt from the dealer and distributor
 * proposal (data-sources/dealer-distributor-proposal, owner 7 Dec 2026):
 * split hero with the application form → what partners can sell (home range
 * and business storage, design.md "Two audiences") → the proposal's five
 * support pillars → why Lith-On → client names.
 *
 * Sources: proposal slides 7–8 (support pillars), slide 2 (clients); 250 MWh
 * plant capacity (vault §1–2); warranty 10 years for storage systems (owner,
 * 26 Nov 2026) and 5 years for the home range (owner, 7 Dec 2026); sizing
 * (content/capabilities.md). Removed as unsourced: protected or exclusive
 * territories, "zero broker markups", "guaranteed cell availability",
 * "certified SLDs", "high margins", and the partner-discussion timeframe
 * (CLAIMS_REVIEW §3). The proposal's "India's leading" is not used.
 */

const WHO = [
  "Inverter and battery shops",
  "Electricians and electrical retailers",
  "Solar and electrical EPC contractors",
  "Electrical equipment distributors",
  "Diesel generator dealers",
  "EV charging integrators",
  "Engineering and MEP consultants",
];

const SUPPORT = [
  {
    title: "Marketing support",
    sub: "Branding and promotion material, ready to use",
    points: ["Banners and branding material", "Product images, brochures and sales material", "Weekly Instagram posts", "Weekly WhatsApp posts", "Monthly catalogues", "Marketing campaigns planned for dealers and distributors"],
  },
  {
    title: "Market and lead support",
    sub: "Help to grow your business in your territory",
    points: ["Territory-wise data on battery shops and potential dealers", "Support for dealer acquisition and territory development", "Lead generation support", "Market insights and demand guidance"],
  },
  {
    title: "Lith-On certified technician training",
    sub: "Practical training for confident installation and service",
    points: ["Installation and configuration", "LiFePO4 batteries and BMS", "Troubleshooting and safety", "Maintenance and customer handover", "Hands-on practical training", "Online and offline sessions", "Certification for technicians"],
  },
  {
    title: "Product and sales training",
    sub: "Product knowledge that helps you sell",
    points: ["Detailed product knowledge", "Application-based training", "Sales training for dealers and their teams", "Catalogues, price lists, datasheets, quotations and ROI material", "Support for project consultations"],
  },
  {
    title: "Warranty and after-sales support",
    sub: "Support for you and your customers after the sale",
    points: ["Direct warranty support", "Warranty claim and replacement coordination", "After-sales technical assistance", "Quick resolution through a dedicated support team", "Remote and on-site guidance"],
  },
];

const WHY = [
  { title: "Supply from the Ghaziabad plant", text: "Products come straight from our 20,000 sq. ft. plant in Ghaziabad, with 250 MWh of annual production capacity." },
  { title: "Engineering behind every bid", text: "For business projects, our team sizes the system and models the payback for your customer's load before you quote." },
  { title: "Manufacturer warranty", text: "Storage systems carry a 10-year manufacturer warranty; the home range carries a 5-year standard warranty." },
  /* Six-deck timeline, 2023 (src/data/deck-content: dist-white-label); under owner review R10. */
  { title: "OEM and white-label supply", text: "Lith-On has supplied white-label battery storage to established brands since 2023." },
];

const BUSINESS = [
  { label: "Lith-On-50", meta: "50 kWh", href: "/products/lithon-50" },
  { label: "Lith-On C&I", meta: "261 kWh", href: "/products/ci-261" },
  { label: "Lith-On 1 MWh", meta: "1 MWh", href: "/products/lithon-1mwh" },
  { label: "Max-20HC-5000", meta: "5 MWh", href: "/products/max-20hc" },
];

const link = "text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm";
const rowLink = "group flex min-h-11 items-baseline justify-between gap-4 border-b border-line py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

export default function DistributorPage() {
  return (
    <div className="bg-canvas">
      <BreadcrumbJsonLd items={[{ label: "Home", href: "/" }, { label: "Become a dealer or distributor" }]} />
      {/* DIS-01 + DIS-03 */}
      <section id="apply" aria-labelledby="dist-title" className="scroll-mt-24 border-b border-line bg-canvas-warm">
        <div className="container-site grid gap-12 pt-10 pb-16 lg:grid-cols-12 lg:gap-6 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-5">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-small text-ink-3">
                <li className="flex items-center gap-2">
                  <Link href="/" className="hover:text-ink hover:underline underline-offset-4">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
                <li>
                  <span aria-current="page" className="text-ink">
                    Become a dealer or distributor
                  </span>
                </li>
              </ol>
            </nav>
            <h1 id="dist-title" className="text-display-l text-ink">
              <span className="block">Sell lithium batteries </span>
              <span className="block font-[500] text-lithon-blue">made in India</span>
            </h1>
            <p className="mt-6 text-lead text-ink-2 measure text-pretty">
              Sell and install Lith-On lithium batteries, inverters and battery storage in your territory, with marketing, leads, training and warranty support from us.
            </p>

            <h2 className="mt-12 text-heading-3 text-ink">Who can apply</h2>
            <ul className="mt-4 border-t border-line">
              {WHO.map((w) => (
                <li key={w} className="border-b border-line py-3 text-body text-ink-2">
                  {w}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-small text-ink-3">
              Prefer to talk first? Call{" "}
              <a href={TOLL_FREE_HREF} className={link}>
                {TOLL_FREE}
              </a>{" "}
              or email{" "}
              <a href="mailto:tech@lith-onbharat.com" className={link}>
                tech@lith-onbharat.com
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 lg:pl-6">
            <div className="rounded-media border border-line bg-canvas p-6 shadow-card sm:p-10">
              <DistributorForm />
            </div>
          </div>
        </div>
      </section>

      {/* What you can sell */}
      <section aria-labelledby="sell-title" className="section">
        <div className="container-site">
          <SectionIntro title={<span id="sell-title">What you can sell</span>} lead="Two ranges for two kinds of customer." split className="mb-8 lg:mb-10" />
          <div className="grid gap-12 md:grid-cols-2 md:gap-6">
            <div>
              <h3 className="text-label text-ink-3">For homes &amp; shops</h3>
              <ul className="mt-3 border-t border-line">
                {HOME_FAMILIES.map((f) => (
                  <li key={f.id}>
                    <Link href={`/products/home#${f.id}`} className={rowLink}>
                      <span className="text-body text-ink group-hover:text-lithon-blue">{f.title}</span>
                      <span className="tabular shrink-0 text-small text-ink-3">{f.products.length} {f.products.length === 1 ? "model" : "models"}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/products/home" className={`mt-4 inline-flex min-h-11 items-center gap-2 text-small font-[500] ${link}`}>
                See the home range
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h3 className="text-label text-ink-3">For business &amp; utilities</h3>
              <ul className="mt-3 border-t border-line">
                {BUSINESS.map((b) => (
                  <li key={b.href}>
                    <Link href={b.href} className={rowLink}>
                      <span className="text-body text-ink group-hover:text-lithon-blue">{b.label}</span>
                      <span className="tabular shrink-0 text-small text-ink-3">{b.meta}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/products/battery-energy-storage-systems" className={`mt-4 inline-flex min-h-11 items-center gap-2 text-small font-[500] ${link}`}>
                See all storage systems
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DIS-02: support pillars (proposal slides 7–8) */}
      <section aria-labelledby="support-title" className="section bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="support-title">How we support you</span>} lead="From your first banner to your customer's warranty claim." split className="mb-8 lg:mb-10" />
          <Reveal>
            <ol className="border-t border-line">
              {SUPPORT.map((p, i) => (
                <li key={p.title} className="grid gap-4 border-b border-line py-5 lg:grid-cols-12 lg:gap-6">
                  <div className="flex gap-5 lg:col-span-5">
                    <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-heading-3 text-ink">{p.title}</h3>
                      <p className="mt-1 text-body text-ink-2">{p.sub}</p>
                    </div>
                  </div>
                  <ul className="grid gap-x-6 gap-y-2 pl-10 sm:grid-cols-2 lg:col-span-7 lg:pl-0">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-small text-ink-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-lithon-blue" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Why Lith-On */}
      <section aria-labelledby="why-title" className="section">
        <div className="container-site">
          <SectionIntro title={<span id="why-title">Why partner with Lith-On</span>} className="mb-8 lg:mb-10" />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <MediaFrame
                src="/images/factory/line/closing-pack.webp"
                alt="Lith-On technician fitting the white front cover on a home battery"
                ratio="4/3"
                sizes="(min-width: 1024px) 50vw, 100vw"
                caption="Fitting the cover on a home battery at the Ghaziabad plant"
              />
            </div>
            <ul className="border-b border-line lg:col-span-5 lg:col-start-8">
              {WHY.map((b) => (
                <li key={b.title} className="border-t border-line py-5">
                  <h3 className="text-heading-3 text-ink">{b.title}</h3>
                  <p className="mt-2 text-body text-ink-2">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClientNames className="border-t border-line" />

      <section aria-label="Apply" className="section-tight">
        <div className="container-site flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-heading-3 text-ink">Ready to sell Lith-On?</p>
          <a href="#apply" className={`inline-flex min-h-11 items-center gap-2 text-body font-[500] ${link}`}>
            Back to the application form
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
