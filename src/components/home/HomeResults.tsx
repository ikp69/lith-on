import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/system/Button";
import { SectionIntro } from "@/components/system/SectionIntro";

/**
 * HOME-07 Results (audit §5). Editorial feature for Invertis University, the
 * other two case studies as hairline rows.
 * Figures from LITHON_DATA_VAULT.md §3 case studies A–D only.
 */

const MORE = [
  {
    href: "/case-studies/residential-society-500",
    title: "500-flat housing society",
    place: "Gurugram, Delhi-NCR",
    figure: "₹6.52 Cr → ₹1.76 Cr",
    note: "Annual energy cost, diesel to storage",
  },
  {
    href: "/case-studies/ev-charging-hub",
    title: "Highway EV fast-charging hub",
    place: "NH-48, Haryana",
    figure: "3.9-year payback",
    note: "450 kWh storage with 75 kWp solar",
  },
];

export function HomeResults() {
  return (
    <section aria-labelledby="home-results-title" data-ground-v2="steel" className="section bg-canvas-warm">
      <div className="container-site">
        {/* Heading beside the feature, not above it, so the section fits one screen (design.md §6, 14 Dec 2026) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-8">
          <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1">
            <SectionIntro
              title={<span id="home-results-title">Results from installed systems</span>}
              lead="Documented savings from campuses, housing and EV charging."
              className="mb-0 lg:mb-0"
            />
          </div>

          {/* Feature: Invertis University */}
          <article aria-labelledby="result-invertis" className="lg:col-span-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="relative aspect-[1152/519] overflow-hidden rounded-media bg-surface lg:aspect-[16/5]">
              <Image
                src="/images/installations/invertis-yard-installation.webp"
                alt="Lith-On storage cabinets being installed in the yard at Invertis University"
                fill
                sizes="(min-width: 1024px) 62vw, 100vw"
                quality={80}
                className="object-cover object-[50%_35%]"
              />
            </div>
            <div className="pt-4">
              <p className="tabular flex flex-wrap items-baseline gap-x-[0.08em] text-stat-l text-ink">
                <span>₹</span>
                <CountUp value={2.26} decimals={2} />
                <span className="ml-2 text-[0.3em] font-[500] tracking-normal">Cr a year saved</span>
              </p>
              <h3 id="result-invertis" className="mt-2 text-body font-[500] text-ink-2">
                Invertis University, Bareilly
              </h3>
            </div>
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line pt-5 sm:grid-cols-3">
              <div>
                <dt className="text-small text-ink-3">Diesel cost before</dt>
                <dd className="tabular mt-1 text-body text-ink">₹4.14 Cr a year</dd>
              </div>
              <div>
                <dt className="text-small text-ink-3">With storage and solar</dt>
                <dd className="tabular mt-1 text-body text-ink">₹1.88 Cr a year</dd>
              </div>
              <div>
                <dt className="text-small text-ink-3">System</dt>
                <dd className="tabular mt-1 text-body text-ink">1.04 MW BESS + 900 kWp solar</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <Button href="/case-studies/invertis-university" variant="tertiary">
                Read the Invertis case study
              </Button>
              <Button href="/case-studies" variant="tertiary">
                All case studies
              </Button>
            </div>
          </article>

          {/* More results */}
          <div className="lg:col-span-4 lg:col-start-9 lg:row-start-2">
            <h3 className="text-small font-[500] text-ink-3">More results</h3>
            <ul className="mt-4 border-t border-line">
              {MORE.map((m) => (
                <li key={m.href} className="border-b border-line">
                  <Link
                    href={m.href}
                    className="group/row -mx-3 flex items-start justify-between gap-4 rounded-control px-3 py-4 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
                  >
                    <span className="min-w-0">
                      <span className="block text-body font-[500] text-ink">{m.title}</span>
                      <span className="mt-0.5 block text-small text-ink-3">{m.place}</span>
                      <span className="tabular mt-3 block text-heading-3 text-ink">{m.figure}</span>
                      <span className="mt-1 block text-small text-ink-2">{m.note}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-lithon-blue transition-transform duration-200 group-hover/row:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
