import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/data/demo-content";
import { MORE_PRODUCTS } from "@/data/navigation";
import { OFFICES } from "@/data/offices";
import { AskAI } from "./AskAI";
import { FraudAdvisory } from "./FraudAdvisory";

/**
 * G4 Footer (audit §4). Compact, three bands on one white canvas:
 * 1. Identity + direct contact beside a four-column directory. Columns are
 *    balanced (6/6/6/7 links) and the identity block stretches to the same
 *    height, contact pinned to the bottom, so the band reads as one block.
 * 2. Offices and certifications, then the legal row with the fraud warning.
 * 3. The cityscape illustration as the page's ground line; its white sky
 *    blends into the canvas, so the content reads as standing above it.
 * Contact details and certifications from LITHON_DATA_VAULT.md §1 and §5.
 */

const COLUMNS = [
  {
    title: "Products",
    links: [
      { label: "Lith-On-50", href: "/products/lithon-50" },
      { label: "C&I", href: "/products/ci-261" },
      { label: "Lith-On 1 MWh", href: "/products/lithon-1mwh" },
      { label: "Max-20HC-5000", href: "/products/max-20hc" },
      { label: "Battery storage systems", href: "/products/battery-energy-storage-systems" },
      { label: "Home & small business", href: "/products/home" },
      { label: "All products", href: "/products" },
      { label: "Savings calculator", href: "/calculator" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Solutions", href: "/solutions" },
      { label: "Industries", href: "/industries" },
      { label: "Services and commissioning", href: "/services" },
      { label: "Grid services", href: "/grid-services" },
      { label: "Financing", href: "/financing" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Technology", href: "/technology" },
      { label: "Datasheets and downloads", href: "/resources" },
      { label: "Insights", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
      { label: "Warranty and support", href: "/warranty-and-support" },
      { label: "Certifications", href: "/certifications" },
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
                  <a href="tel:+917000013009" className={contactCls}>
                    +91 70000 13009
                  </a>
                </li>
                <li>
                  <a href="tel:+917000017005" className={contactCls}>
                    +91 70000 17005
                  </a>
                </li>
              </ul>
              <a href="mailto:tech@lith-onbharat.com" className={`inline-flex min-h-11 items-center lg:min-h-8 text-body text-lithon-blue hover:underline ${focusCls}`}>
                tech@lith-onbharat.com
              </a>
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
              Desktop keeps the link columns and the "More systems" band below. */}
          <nav aria-label="Footer" className="lg:hidden">
            <ul>
              {[...COLUMNS, { title: "More systems", links: MORE_PRODUCTS }].map((c) => (
                <li key={c.title} className="border-line border-b last:border-b-0">
                  <details className="group/acc">
                    <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between px-5 text-body font-[500] text-ink sm:px-6 [&::-webkit-details-marker]:hidden ${focusCls}`}>
                      {c.title}
                      <ChevronDown className="h-5 w-5 text-ink-3 transition-transform duration-200 group-open/acc:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </summary>
                    <ul className="px-5 pb-3 sm:px-6">
                      {c.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className={`inline-flex min-h-11 items-center text-body text-ink-2 transition-colors hover:text-ink ${focusCls}`}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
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

      {/* Every other product (owner, 20 Nov 2026: show all products everywhere) */}
      <div className={`${band} hidden lg:block`}>
        <nav aria-label="More products" className={frame}>
          <div className="p-5 sm:p-6 lg:px-8">
          <h3 className="text-label text-ink-3">More systems</h3>
          <ul className="mt-1 flex flex-wrap gap-x-5">
            {MORE_PRODUCTS.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={linkCls}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          </div>
        </nav>
      </div>

      {/* Band 2: offices and manufacturing unit */}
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

      {/* Band 3: cityscape ground line, drifting right to left forever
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
