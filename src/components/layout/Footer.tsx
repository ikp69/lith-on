import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/data/demo-content";
import { BUSINESS_SYSTEMS, HOME_CALCULATOR, HOME_PRODUCT_GROUPS, HOME_RANGE_HREF } from "@/data/navigation";
import { OFFICES } from "@/data/offices";
import { AskAI } from "./AskAI";
import { FraudAdvisory } from "./FraudAdvisory";
import { SUPPORT_PHONE, SUPPORT_PHONE_HREF, TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

/**
 * G4 Footer (audit §4). Compact ruled bands on one white canvas:
 * 1. Identity + direct contact beside a four-column directory. Columns are
 *    balanced (5/6/5/7 links) and the identity block stretches to the same
 *    height, contact pinned to the bottom, so the band reads as one block.
 * 2. Every product by name, once: the business systems on the left, the home
 *    range by family on the right, on the same rails as the directory above
 *    (28 Dec 2026).
 * 3. Offices, then the legal row with the fraud warning.
 * 4. The cityscape illustration as the page's ground line; its white sky
 *    blends into the canvas, so the content reads as standing above it.
 * Contact details and certifications from LITHON_DATA_VAULT.md §1 and §5.
 */

const COLUMNS = [
  {
    title: "Products",
    links: [
      { label: "All products", href: "/products" },
      { label: "Business battery storage", href: "/products/battery-energy-storage-systems" },
      { label: "Home & small business", href: "/products/home" },
      { label: "Savings calculator", href: "/calculator" },
      HOME_CALCULATOR,
      { label: "Datasheets and downloads", href: "/resources" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All solutions", href: "/solutions" },
      { label: "Industries", href: "/industries" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Services and commissioning", href: "/services" },
      { label: "Grid services", href: "/grid-services" },
      { label: "Financing", href: "/financing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Technology", href: "/technology" },
      { label: "Certifications", href: "/certifications" },
      { label: "Warranty and support", href: "/warranty-and-support" },
      { label: "FAQs", href: "/faqs" },
      { label: "Insights", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Manufacturing", href: "/capabilities" },
      { label: "Why Lith-On", href: "/why-lith-on" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Distributors", href: "/distributor" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** The product band. The two buyer groups stay apart (design.md §2a). */
const BUSINESS_TITLE = "Business systems";
const BUSINESS_RANGE_HREF = "/products/battery-energy-storage-systems";
const HOME_TITLE = "Home & small business";

/** Desktop: the six home families in four columns, the short ones stacked in pairs. */
const [batteries, builtIn, offGrid, hybridBattery, hybrid, moreHome] = HOME_PRODUCT_GROUPS;
const HOME_COLUMNS = [[batteries], [builtIn, moreHome], [offGrid], [hybridBattery, hybrid]];

/** Phones and tablets: one accordion per group, the two product ranges right after Products. */
const [productsColumn, ...otherColumns] = COLUMNS;
const ACCORDIONS: { title: string; sections: { title?: string; links: { label: string; href: string }[] }[] }[] = [
  { title: productsColumn.title, sections: [{ links: productsColumn.links }] },
  { title: BUSINESS_TITLE, sections: [{ links: [{ label: "All business systems", href: BUSINESS_RANGE_HREF }, ...BUSINESS_SYSTEMS] }] },
  { title: HOME_TITLE, sections: [{ links: [{ label: "Full home range", href: HOME_RANGE_HREF }, HOME_CALCULATOR] }, ...HOME_PRODUCT_GROUPS] },
  ...otherColumns.map((c) => ({ title: c.title, sections: [{ links: c.links }] })),
];

/** Full-width horizontal rule under each band. */
const band = "border-line border-b";
/** Container with vertical rails at its edges. */
const frame = "container-site w-[calc(100%-32px)] border-line border-x px-0 sm:w-[calc(100%-48px)] sm:px-0";
/** Cityscape marquee: normal, mirrored, normal, mirrored. */
const CITY_TILES = [false, true, false, true];
const focusCls = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";
const linkCls = `inline-flex min-h-8 items-center py-1 text-small leading-snug text-ink-2 transition-colors hover:text-ink ${focusCls}`;
const contactCls = `tabular inline-flex min-h-11 items-center lg:min-h-8 text-body font-[500] text-ink transition-colors hover:text-lithon-blue ${focusCls}`;

/** LinkedIn's "in" mark in its official LinkedIn blue (design.md §3, rule 10: third-party marks keep their colours). */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true" className={className}>
      <title>LinkedIn</title>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-canvas text-ink" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>

      {/* Ruled frame (lg+): full-width horizontal rules, vertical rails at the
          container edges and between the directory columns. */}

      {/* Band 1: identity and contact | directory */}
      <div className={`${band} border-t`}>
        <div className={`${frame} grid lg:grid-cols-12`}>
          <div className="border-line border-b p-5 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:p-6 lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:border-r lg:border-b-0 lg:p-8">
            <div>
              <Link href="/" aria-label="Lith-On Bharat Energy home" className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue">
                <Image src="/images/logo/logo-dark.png" alt="" width={532} height={133} className="h-8 w-auto" />
              </Link>
              <p className="mt-4 max-w-[32ch] text-small text-ink-2">Battery energy storage, engineered and manufactured in Ghaziabad.</p>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mt-0 lg:mt-10">
            <div>
              <p className="text-small text-ink-3">Talk to an engineer</p>
              <ul className="mt-1 flex flex-wrap gap-x-5 sm:flex-col sm:gap-x-0">
                <li>
                  <a href={TOLL_FREE_HREF} className={contactCls}>
                    {TOLL_FREE}
                  </a>
                </li>
                <li>
                  <a href={SUPPORT_PHONE_HREF} className={contactCls}>
                    {SUPPORT_PHONE}
                  </a>
                </li>
              </ul>
              <ul className="flex flex-col">
                <li>
                  <a href="mailto:tech@lith-onbharat.com" className={`inline-flex min-h-11 items-center lg:min-h-8 text-body text-lithon-blue hover:underline ${focusCls}`}>
                    tech@lith-onbharat.com
                  </a>
                </li>
                <li>
                  <a href="mailto:info@neocloenergy.com" className={`inline-flex min-h-11 items-center lg:min-h-8 text-body text-lithon-blue hover:underline ${focusCls}`}>
                    info@neocloenergy.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Social: sits beside the contact block, bottom-aligned with the email line. */}
            <div>
              <p className="text-small text-ink-3">Follow us</p>
              <ul className="mt-1 flex flex-wrap gap-x-3">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-md transition-opacity hover:opacity-80 ${focusCls}`}>
                      <LinkedInIcon className="h-7 w-7" />
                      <span className="sr-only">{s.label} (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            </div>

          </div>

          {/* Phones and tablets: the directory as accordions (one group open at a time to scan, 44px rows).
              Desktop keeps the link columns and the product band below. */}
          <nav aria-label="Footer" className="lg:hidden">
            <ul>
              {ACCORDIONS.map((c) => (
                <li key={c.title} className="border-line border-b last:border-b-0">
                  <details className="group/acc">
                    <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between px-5 text-body font-[500] text-ink sm:px-6 [&::-webkit-details-marker]:hidden ${focusCls}`}>
                      {c.title}
                      <ChevronDown className="h-5 w-5 text-ink-3 transition-transform duration-200 group-open/acc:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </summary>
                    <div className="px-5 pb-3 sm:px-6">
                      {c.sections.map((s) => (
                        <div key={s.title ?? c.title}>
                          {s.title ? <h3 className="pt-3 text-label text-ink-3">{s.title}</h3> : null}
                          <ul className={s.title ? "grid grid-cols-2 gap-x-6" : undefined}>
                            {s.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} className={`inline-flex min-h-11 items-center text-body text-ink-2 transition-colors hover:text-ink ${focusCls}`}>
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer" className="hidden grid-cols-2 gap-px bg-line sm:grid-cols-4 lg:col-span-8 lg:grid">
            {COLUMNS.map((c) => (
              <div key={c.title} className="bg-canvas p-5 sm:px-6 lg:py-8">
                <h3 className="text-small font-[500] text-ink">{c.title}</h3>
                <ul className="mt-2">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkCls}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Band 2: every product by name (owner, 20 Nov and 28 Dec 2026) */}
      <div className={`${band} hidden lg:block`}>
        <nav aria-label="Products by name" className={`${frame} grid grid-cols-12`}>
          <div className="col-span-4 border-line border-r py-6 pr-6 pl-8">
            <div className="flex items-baseline justify-between gap-6">
              <h3 className="text-small font-[500] text-ink">{BUSINESS_TITLE}</h3>
              <Link href={BUSINESS_RANGE_HREF} className={`text-small text-lithon-blue hover:underline ${focusCls}`}>
                All {BUSINESS_SYSTEMS.length} systems
              </Link>
            </div>
            <ul className="mt-3 columns-2 gap-x-6">
              {BUSINESS_SYSTEMS.map((l) => (
                <li key={l.href} className="break-inside-avoid">
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-8 py-6">
            <div className="flex items-baseline justify-between gap-6 px-6">
              <h3 className="text-small font-[500] text-ink">{HOME_TITLE}</h3>
              <span className="flex items-baseline gap-6">
                <Link href={HOME_CALCULATOR.href} className={`text-small text-lithon-blue hover:underline ${focusCls}`}>
                  {HOME_CALCULATOR.label}
                </Link>
                <Link href={HOME_RANGE_HREF} className={`text-small text-lithon-blue hover:underline ${focusCls}`}>
                  Full home range
                </Link>
              </span>
            </div>
            <div className="mt-3 grid grid-cols-4">
              {HOME_COLUMNS.map((groups) => (
                <div key={groups[0].href} className="space-y-4 px-6">
                  {groups.map((g) => (
                    <div key={g.href}>
                      <h4 className="text-label text-ink-3">
                        <Link href={g.href} className={`transition-colors hover:text-ink ${focusCls}`}>
                          {g.title}
                        </Link>
                      </h4>
                      <ul className="mt-1">
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className={linkCls}>
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Band 3: offices and manufacturing unit */}
      <div className={band}>
        <dl className={`${frame} grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-12`}>
          {OFFICES.map((o, i) => (
            <div key={o.id} className={`bg-canvas p-5 sm:p-6 lg:col-span-4 ${i === 0 ? "lg:pl-8" : ""} ${i === 2 ? "sm:col-span-2 lg:col-span-4" : ""}`}>
              <dt className="text-label text-ink-3">{o.title}</dt>
              <dd className="mt-1 text-small text-ink-2">
                <address className="not-italic">
                  {o.lines[0]}
                  <br />
                  {o.lines[1]}
                </address>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Legal row: same 4/4/4 grid and rules as the offices band above, so
          every column line runs straight through the lower footer. */}
      <div className={band}>
        <div className={`${frame} grid gap-px bg-line text-small text-ink-3 sm:grid-cols-2 lg:grid-cols-12`}>
          <p className="flex items-center bg-canvas px-5 py-4 sm:px-6 lg:col-span-4 lg:pl-8">© {new Date().getFullYear()} Lith-On Bharat Energy Private Limited</p>
          <div className="flex items-center bg-canvas px-5 py-2 sm:px-6 lg:col-span-4">
            <AskAI className="-ml-1 lg:ml-0" />
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-0 bg-canvas px-5 py-2 sm:col-span-2 sm:px-6 lg:col-span-4">
            <li>
              <Link href="/privacy-policy" className={`inline-flex min-h-11 items-center hover:text-ink ${focusCls}`}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className={`inline-flex min-h-11 items-center hover:text-ink ${focusCls}`}>
                Terms and conditions
              </Link>
            </li>
            <li>
              <Link href="/sitemap" className={`inline-flex min-h-11 items-center hover:text-ink ${focusCls}`}>
                Sitemap
              </Link>
            </li>
            <li>
              <FraudAdvisory />
            </li>
          </ul>
        </div>
      </div>

      {/* Band 4: cityscape ground line, drifting right to left forever
          (approved exception in design.md §13, 29 Nov 2026).
          The panorama's ends don't match, so every second copy is mirrored:
          A | mirror(A) | A | mirror(A) joins seamlessly, and the track loops
          by moving exactly half its width. Fixed heights keep the line art
          at a crisp scale on every screen; reduced motion holds it still. */}
      <div aria-hidden="true" className="overflow-hidden">
        <div className="animate-cityscape h-[150px] sm:h-[190px] md:h-[230px]">
          {CITY_TILES.map((mirrored, i) => (
            <Image
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed decorative sequence
              key={i}
              src="/images/footer-cityscape.jpg"
              alt=""
              width={4474}
              height={646}
              // Each tile renders at height x 6.93, so request that width.
              sizes="(min-width: 768px) 1600px, (min-width: 640px) 1320px, 1040px"
              quality={80}
              className={`h-full w-auto max-w-none shrink-0 ${mirrored ? "-scale-x-100" : ""}`}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
