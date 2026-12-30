import { ArrowRight, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import { MediaFrame } from "@/components/system/MediaFrame";
import { PageHero } from "@/components/system/PageHero";
import { SectionIntro } from "@/components/system/SectionIntro";
import { OPEN_ROLES } from "@/data/demo-content";
import { pageMetadata } from "@/lib/seo";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/careers",
  title: "Careers | Work on Battery Storage in Noida | Lith-On",
  description:
    "Careers at Lith-On in Noida: battery management, power electronics, thermal engineering, manufacturing, commissioning and sales. We never charge fees.",
});

/**
 * /careers (audit §6, CAR-01–04). Editorial hero with a plant photo (CAR-01;
 * from the December 2026 factory photoshoot) → calm fraud notice (CAR-02, mandatory;
 * wording from content/contact.md) → hairline role list (CAR-03) → inline
 * line and email link (CAR-04).
 *
 * The five roles on the previous page had no source (titles, experience
 * ranges, locations and a "< 2.5 °C" design target). Publishing unconfirmed
 * vacancies is risky on a page that warns about recruitment fraud, so
 * OPEN_ROLES is empty until the client confirms current openings; the page
 * then lists the teams Lith-On's own work implies, without claiming vacancies.
 */

/*
 * 11 Dec 2026 (microtek.in careers audit; owner: "put demo data as of now"):
 * OPEN_ROLES comes from src/data/demo-content.ts. The sample roles were removed
 * (owner, 23 Dec 2026), so the list is empty and the "Open roles" section is
 * hidden; add real roles there to show it. Applications go only to the official
 * address. Added "Life at Lith-On" (CAR-05): plant photos and how we work.
 */

const HOW_WE_WORK = [
  { title: "Build the whole stack", text: "BMS, PCS, EMS and SCADA are written here, so engineers see their work run in a finished system." },
  { title: "Test before it ships", text: "Every system is assembled and validated at the Ghaziabad plant before it leaves." },
  { title: "Engineer for India", text: "Summer heat up to 60 °C ambient, unstable grids and diesel restrictions shape every design." },
  { title: "Stay with the customer", text: "Teams follow systems through commissioning and 24/7 monitoring, not just the sale." },
];

const LIFE_PHOTOS = [
  { src: "/images/factory/line/cell-testing-bench.webp", alt: "Two technicians in Lith-On shirts testing cells and recording the results", caption: "Testing and recording cells" },
  { src: "/images/factory/line/bms-technician.webp", alt: "Technician fitting the battery management board into a pack", caption: "Fitting the battery management system" },
  { src: "/images/factory/line/tightening-connections.webp", alt: "Technician tightening the connections inside an open battery pack", caption: "Tightening pack connections" },
];

const TEAMS = [
  { title: "Battery management and firmware", text: "Cell-level BMS, active balancing, EMS algorithms and SCADA telemetry, all developed in-house." },
  { title: "Power electronics", text: "Bi-directional PCS inverters for four-quadrant grid support and sub-20 ms switchover." },
  { title: "Thermal engineering", text: "Liquid and air cooling, and the IceBattery® ceramic coating that keeps cabinets running at 60 °C." },
  { title: "Manufacturing and testing", text: "Cell grading, laser welding, assembly and end-of-line validation at the 20,000 sq. ft. Ghaziabad plant." },
  { title: "Projects and commissioning", text: "Site audits, turnkey installation, commissioning and after-sales service across India." },
  { title: "Sales and applications", text: "Sizing systems for housing societies, factories, campuses, EV hubs and utilities." },
];

const APPLY = "mailto:tech@lith-onbharat.com?subject=Career%20enquiry";
const link = "text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue rounded-sm";

export default function CareersPage() {
  return (
    <div className="bg-canvas">
      {/* CAR-01 */}
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Company", href: "/about" }, { label: "Careers" }]}
        title={["Careers in battery", "energy storage"]}
        emphasisLine={1}
        lead="Lith-On designs its own BMS, PCS and EMS and builds every system at its Ghaziabad plant. We look for engineers and builders who want to work on the whole stack."
        primary={{ label: "Send your CV", href: APPLY }}
        secondary={{ label: OPEN_ROLES.length > 0 ? "Open roles" : "Teams we hire for", href: OPEN_ROLES.length > 0 ? "#roles" : "#teams" }}
        visual={
          <figure>
            <MediaFrame src="/images/factory/line/cell-testing-team.webp" alt="Two technicians in Lith-On shirts testing battery cells at the IR testing station" ratio="3/2" priority sizes="(min-width: 1024px) 40vw, 100vw" />
            <figcaption className="mt-2 text-small text-ink-3">Cell testing, Ghaziabad plant</figcaption>
          </figure>
        }
      />

      {/* CAR-02 */}
      <section aria-labelledby="fraud-title" className="pb-4">
        <div className="container-site">
          <div className="ground-pattern pattern-hatch flex flex-col gap-4 overflow-hidden rounded-media border border-line-strong p-6 [--pattern-opacity:0.05] sm:flex-row sm:gap-6 sm:p-8">
            <ShieldAlert className="h-6 w-6 shrink-0 text-lithon-red-ink" aria-hidden="true" />
            <div>
              <h2 id="fraud-title" className="text-heading-3 text-ink">
                Lith-On never charges for recruitment
              </h2>
              <p className="mt-2 text-body text-ink-2 measure">
                We never ask for money, application fees, deposits or training charges at any stage of hiring. Genuine messages come only from @lith-onbharat.com, @lith-on.com or
                @neocloenergy.com addresses. If someone claiming to represent Lith-On asks you for payment, report it to{" "}
                <a href="mailto:tech@lith-onbharat.com" className={link}>
                  tech@lith-onbharat.com
                </a>{" "}
                or call{" "}
                <a href={TOLL_FREE_HREF} className={link}>
                  {TOLL_FREE}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CAR-03 open roles (microtek.in featured jobs pattern) */}
      {OPEN_ROLES.length > 0 && (
        <section id="roles" aria-labelledby="open-roles-title" className="section scroll-mt-24">
          <div className="container-site">
            <SectionIntro title={<span id="open-roles-title">Open roles</span>} lead="Apply by email. We reply to every application." split />
            <ul className="border-t border-ink">
              {OPEN_ROLES.map((r) => (
                <li key={r.id} className="border-b border-line">
                  <a
                    href={`mailto:tech@lith-onbharat.com?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                    className="group grid gap-1 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <span className="text-heading-3 text-ink transition-colors group-hover:text-lithon-blue sm:col-span-5">{r.title}</span>
                    <span className="text-body text-ink-2 sm:col-span-3">{r.team}</span>
                    <span className="text-body text-ink-2 sm:col-span-3">
                      {r.location} · {r.type}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="hidden size-5 justify-self-end text-lithon-blue transition-transform group-hover:translate-x-1 motion-reduce:transition-none sm:col-span-1 sm:block"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CAR-05 life at Lith-On (microtek.in life-at and values pattern) */}
      <section aria-labelledby="life-title" className="section bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="life-title">Life at Lith-On</span>} lead="A small team in Noida and Ghaziabad that designs, builds and supports its own systems." split />
          <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
            {LIFE_PHOTOS.map((p) => (
              <li key={p.src} className="w-[72vw] shrink-0 snap-start sm:w-auto">
                <MediaFrame src={p.src} alt={p.alt} ratio="4/5" caption={p.caption} sizes="(min-width: 640px) 33vw, 72vw" className="max-h-[calc(100svh-22rem)]" />
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-heading-3 text-ink">How we work</h3>
          <ol className="mt-4 grid gap-x-6 md:grid-cols-2">
            {HOW_WE_WORK.map((v, i) => (
              <li key={v.title} className="grid grid-cols-[3rem_1fr] border-t border-line py-5">
                <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-body font-[500] text-ink">{v.title}</p>
                  <p className="mt-1 text-small text-ink-2">{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Teams */}
      <section id="teams" aria-labelledby="roles-title" className="section scroll-mt-24">
        <div className="container-site">
          <SectionIntro
            title={<span id="roles-title">Teams we hire for</span>}
            lead="We read every application, and contact people when a role opens in their field."
            split
            className="mb-8 lg:mb-10"
          />
          <ol className="grid gap-x-6 md:grid-cols-2">
            {TEAMS.map((t, i) => (
              <li key={t.title} className="flex gap-5 border-t border-line py-6">
                <span className="tabular text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-heading-3 text-ink">{t.title}</h3>
                  <p className="mt-1 text-body text-ink-2">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CAR-04 */}
      <section aria-labelledby="apply-title" className="pb-20 lg:pb-28">
        <div className="container-site">
          <div className="border-t border-line pt-8">
            <h2 id="apply-title" className="text-heading-2 text-ink">
              Don&apos;t see your role?
            </h2>
            <p className="mt-3 text-lead text-ink-2">
              Email your CV and the kind of work you want to do to{" "}
              <a href={APPLY} className={link}>
                tech@lith-onbharat.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
