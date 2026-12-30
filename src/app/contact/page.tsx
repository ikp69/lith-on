import { AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactIntake } from "@/components/contact/ContactIntake";
import { OfficeMap } from "@/components/contact/OfficeMap";
import { LineReveal } from "@/components/motion/LineReveal";
import { SectionIntro } from "@/components/system/SectionIntro";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { CO_FOUNDER_PHONES, SUPPORT_PHONE, SUPPORT_PHONE_HREF, TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us | Battery Storage Sizing and Support | Lith-On",
  description:
    "Contact Lith-On for battery storage sizing, dealer enquiries or support for an installed system. Corporate office in Noida, manufacturing unit in Ghaziabad.",
});

/**
 * /contact (audit §6.13). Split intake (CON-01): intro, three intents and
 * direct contacts on the left; the form on the right (ContactIntake, client).
 * Then the three sites (CON-02, OfficeMap: an accordion of the corporate office in Noida and the manufacturing
 * unit and registered office in Ghaziabad over a Google map; approved 18 Dec 2026; owner, 8 Dec 2026; src/data/offices.ts) and the recruitment fraud notice (CON-03,
 * mandatory per AGENTS.md). Facts from content/contact.md,
 * content/warranty-and-support.md (support hours) and LITHON_DATA_VAULT.md §1.
 */

const link = "text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm";

const intro = (
  <>
    <BreadcrumbJsonLd items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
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
            Contact
          </span>
        </li>
      </ol>
    </nav>
    <LineReveal
      as="h1"
      onLoad
      lines={["Talk to our battery", "storage engineers"]}
      className="text-display-l text-ink"
      emphasisIndex={1}
      emphasisClassName="font-[500] text-lithon-blue"
    />
    <p className="mt-6 text-lead text-ink-2 measure text-pretty">System sizing, distributor enquiries and support, from our team in Noida.</p>
  </>
);

const contacts = (
  <dl className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
    <div>
      <dt className="text-small text-ink-3">Phone</dt>
      <dd className="mt-1 text-body text-ink">
        <a href={TOLL_FREE_HREF} className={link}>
          {TOLL_FREE}
        </a>{" "}
        <span className="text-small text-ink-3">toll free</span>
        <br />
        <a href={SUPPORT_PHONE_HREF} className={link}>
          {SUPPORT_PHONE}
        </a>{" "}
        <span className="text-small text-ink-3">support</span>
        {CO_FOUNDER_PHONES.map((p) => (
          <span key={p.href} className="block">
            <a href={p.href} className={link}>
              {p.label}
            </a>
          </span>
        ))}
      </dd>
    </div>
    <div>
      <dt className="text-small text-ink-3">Email</dt>
      <dd className="mt-1 text-body text-ink">
        <a href="mailto:tech@lith-onbharat.com" className={link}>
          tech@lith-onbharat.com
        </a>
        <br />
        <a href="mailto:info@neocloenergy.com" className={link}>
          info@neocloenergy.com
        </a>
      </dd>
    </div>
    <div className="sm:col-span-2">
      <dt className="text-small text-ink-3">Support hours</dt>
      <dd className="mt-1 text-small text-ink-2">Monday to Saturday, 9:00 am to 7:00 pm IST. Remote diagnostics for installed systems run 24/7.</dd>
    </div>
  </dl>
);

function IntakeFallback() {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        {intro}
        <div className="mt-10">{contacts}</div>
      </div>
      <p className="text-body text-ink-2 lg:col-span-6 lg:col-start-7">The enquiry form needs JavaScript. You can call or email us directly using the details on this page.</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-canvas">
      {/* CON-01 */}
      <section aria-label="Contact Lith-On" className="pt-14 pb-20 lg:pt-24 lg:pb-28">
        <div className="container-site">
          <Suspense fallback={<IntakeFallback />}>
            <ContactIntake intro={intro} contacts={contacts} />
          </Suspense>
        </div>
      </section>

      {/* CON-02 */}
      <section id="offices" aria-labelledby="offices-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="offices-title">Our offices</span>} lead="Our corporate office in Noida, and our manufacturing unit and registered office in Ghaziabad." split className="mb-8 lg:mb-10" />
          <OfficeMap />
        </div>
      </section>

      {/* CON-03 */}
      <section id="fraud-notice" aria-labelledby="fraud-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <div className="ground-pattern pattern-hatch max-w-4xl overflow-hidden rounded-media border border-line p-6 [--pattern-opacity:0.05] sm:p-10">
            <h2 id="fraud-title" className="flex items-center gap-3 text-heading-3 text-ink">
              <AlertTriangle className="h-5 w-5 shrink-0 text-lithon-red-ink" aria-hidden="true" />
              Recruitment fraud warning
            </h2>
            <p className="mt-4 text-body text-ink-2">
              Some individuals and agencies falsely claim to represent Lith-On Bharat Energy Private Limited, offering fictitious jobs and asking
              for money, application fees or security deposits.
            </p>
            <ul className="mt-6 space-y-3 border-l-2 border-lithon-red-ink pl-5 text-body text-ink-2">
              <li>
                <strong className="font-[600] text-ink">We never charge fees.</strong> Lith-On never asks for money, deposits or training charges at any stage of recruitment.
              </li>
              <li>
                <strong className="font-[600] text-ink">Check the sender.</strong> Official messages come only from @lith-onbharat.com, @lith-on.com or @neocloenergy.com addresses.
              </li>
              <li>
                <strong className="font-[600] text-ink">Report it.</strong> Send suspicious offers to{" "}
                <a href="mailto:tech@lith-onbharat.com" className={link}>
                  tech@lith-onbharat.com
                </a>{" "}
                or call{" "}
                <a href={TOLL_FREE_HREF} className={link}>
                  {TOLL_FREE}
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
