import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CatalogueDownload } from "@/components/resources/CatalogueDownload";
import { Reveal } from "@/components/motion/Reveal";
import { DatasheetLibrary } from "@/components/resources/DatasheetLibrary";
import { Button } from "@/components/system/Button";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SampleContent } from "@/components/system/SampleContent";
import { SectionIntro } from "@/components/system/SectionIntro";
import { EVENTS, PRESS } from "@/data/demo-content";

export const metadata: Metadata = {
  title: "Resources and Media | Catalogue, Datasheets, Events and Press | Lith-On",
  description:
    "Request the Lith-On battery energy storage product catalogue and datasheets for every system, and see the exhibitions and press coverage Lith-On has been part of.",
};

/**
 * /resources (audit §6, RES-01–05). Hero with the catalogue cover and one
 * request button (RES-01/02 merged) → filterable datasheet table (RES-03) →
 * FAQ text link (RES-05). RES-04 articles removed: no articles exist (the four
 * "whitepapers" had no source and only linked to a request form). The
 * catalogue PDF downloads after a short name, email and phone form
 * (CatalogueDownload, owner 20 Nov 2026); datasheets are sent on request.
 * 11 Dec 2026 (microtek.in media audit): events and press (RES-06). Entries
 * and photos are demo content (src/data/demo-content.ts), tagged SampleContent.
 */


export default function ResourcesPage() {
  return (
    <div className="bg-canvas">
      {/* RES-01/02 */}
      <section className="border-b border-line bg-canvas-warm">
        <div className="container-site grid items-center gap-12 pt-10 pb-14 lg:grid-cols-12 lg:gap-6 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-6">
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
                    Resources
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="text-display-l text-ink">
              <span className="block">The product</span>
              <span className="block font-[500] text-lithon-blue">catalogue</span>
            </h1>
            <p className="mt-6 text-lead text-ink-2 measure text-pretty">
              Every Lith-On system in one document: specifications, configurations and applications, from home batteries to 5 MWh utility containers.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <CatalogueDownload />
              <Button href="#datasheets" variant="tertiary">
                Individual datasheets
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal distance={40}>
              <div className="relative mx-auto aspect-[1000/1361] w-full max-w-[380px] -rotate-2 overflow-hidden rounded-control shadow-figure motion-reduce:rotate-0">
                <Image src="/images/resources/catalogue-cover.webp" alt="Cover of the Lith-On battery energy storage products catalogue" fill priority sizes="380px" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* RES-03 */}
      <section id="datasheets" aria-labelledby="datasheets-title" className="section scroll-mt-24 ground-pattern pattern-grid pattern-fade">
        <div className="container-site">
          <SectionIntro
            title={<span id="datasheets-title">Datasheets</span>}
            lead="One sheet per system, for EPC engineers, consultants and facility teams. We send each on request."
            split
            className="mb-8 lg:mb-10"
          />
          <DatasheetLibrary />
        </div>
      </section>

      {/* RES-06: events and press (microtek.in media pattern) */}
      <section id="media" aria-labelledby="media-title" className="section scroll-mt-24 bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="media-title">Events and press</span>} lead="Where to meet the team, and what has been written about Lith-On." split />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-7">
              <PhotoNeeded subject="Lith-On stand at an exhibition, with a storage cabinet on display" size="2400 × 1500 px, landscape" ratio="16/10" className="max-h-[calc(100svh-16rem)]" />
              <h3 className="mt-8 text-heading-3 text-ink">Events and exhibitions</h3>
              <ol className="mt-4 border-t border-line">
                {EVENTS.map((e) => (
                  <li key={e.id} className="grid grid-cols-[4rem_1fr] border-b border-line py-4">
                    <span className="tabular text-small text-ink-3">{e.date}</span>
                    <div>
                      <p className="text-body font-[500] text-ink">{e.title}</p>
                      <p className="mt-1 text-small text-ink-2">{e.place}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h3 className="text-heading-3 text-ink">In the press</h3>
              <ol className="mt-4 border-t border-line">
                {PRESS.map((p) => (
                  <li key={p.id} className="border-b border-line py-5">
                    <p className="text-small text-ink-3">
                      {p.outlet} · <span className="tabular">{p.date}</span>
                    </p>
                    <p className="mt-1 text-body font-[500] text-ink">{p.title}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-small text-ink-2">
                Media enquiries:{" "}
                <a href="mailto:tech@lith-onbharat.com" className="text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue">
                  tech@lith-onbharat.com
                </a>
              </p>
            </div>
          </div>
          <SampleContent needed="event names, dates, photos and press articles with links" className="mt-10" />
        </div>
      </section>

      {/* RES-05 */}
      <ClosingCTA
        variant="inline"
        title={["Looking for an answer rather than a document?"]}
        lead="Our engineers answer sizing and specification questions directly."
        primary={{ label: "Ask our engineers", href: "/contact" }}
        secondary={{ label: "Read the FAQs", href: "/faqs" }}
      />
    </div>
  );
}
