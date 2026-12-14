import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { PageHero } from "@/components/system/PageHero";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SampleContent } from "@/components/system/SampleContent";
import { SectionIntro } from "@/components/system/SectionIntro";
import { FOUNDER_QUOTE, LEADERS, LEADERSHIP_PRIORITIES } from "@/data/demo-content";

export const metadata: Metadata = {
  title: "Leadership | Lith-On Bharat Energy",
  description:
    "The team leading Lith-On Bharat Energy: IIT alumni and energy storage specialists building battery storage in Ghaziabad and Noida since 2022.",
};

/**
 * /leadership (11 Dec 2026, after microtek.in/leadership): founder profile →
 * leadership team → four priorities (01–04) → questions → founder quote →
 * inline closing. Linked from About (ABT-11); not yet in the Company menu
 * (design.md §9 lists that group's pages). Names, bios and the quote are demo
 * content (src/data/demo-content.ts), tagged with SampleContent. The FAQ
 * answers use only facts already on the About page.
 */

const [FOUNDER, ...TEAM] = LEADERS;

const FAQS = [
  {
    q: "Who leads Lith-On Bharat Energy?",
    a: "IIT alumni lead the company alongside energy storage specialists with more than 40 years of combined Indian grid engineering experience.",
  },
  {
    q: "When was Lith-On founded?",
    a: "Lith-On Bharat Energy Private Limited was incorporated in 2022. It makes battery packs and energy storage systems for commercial, industrial and utility customers.",
  },
  {
    q: "Where is the company based?",
    a: "The manufacturing unit and registered office are in Ghaziabad, Uttar Pradesh, and the corporate office is in Noida.",
  },
  {
    q: "What does the company build in-house?",
    a: "The battery management, power conversion, energy management and SCADA software are developed in-house, and systems are assembled and tested at the 20,000 sq. ft. Ghaziabad plant.",
  },
];

export default function LeadershipPage() {
  return (
    <div className="bg-canvas">
      <PageHero
        variant="editorial"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Leadership" }]}
        title={["Our", "leadership"]}
        emphasisLine={1}
        lead="Engineers who chose to build battery storage in India, for Indian heat, grids and regulations."
        visual={
          <figure>
            <PhotoNeeded subject={`Portrait: ${FOUNDER.role}, plain background`} size="1600 × 2000 px, portrait" ratio="4/5" className="max-h-[calc(100svh-14rem)]" />
            <figcaption className="mt-3">
              <span className="block text-body font-[500] text-ink">{FOUNDER.name}</span>
              <span className="text-small text-ink-2">{FOUNDER.role}</span>
            </figcaption>
          </figure>
        }
      />

      {/* LDR-02 founder profile */}
      <section aria-labelledby="founder-title" className="section bg-canvas-warm">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="founder-title" className="text-heading-1 text-ink">
              Leadership shaped by engineering
            </h2>
            <SampleContent needed="founder name, biography and portrait" className="mt-6" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lead text-ink">{FOUNDER.bio}</p>
            <p className="mt-6 text-body text-ink-2">
              Lith-On Bharat Energy Private Limited was incorporated in 2022. The battery management, power conversion, energy management and SCADA software are developed
              in-house, and every system is assembled and tested at the 20,000 sq. ft. plant in Ghaziabad.
            </p>
          </div>
        </div>
      </section>

      {/* LDR-03 team */}
      <section aria-labelledby="team-title" className="section-tight">
        <div className="container-site">
          <SectionIntro title={<span id="team-title">The leadership team</span>} />
          <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {TEAM.map((l) => (
              <li key={l.id} className="grid grid-cols-[8rem_1fr] gap-6 border-t border-line pt-6 sm:grid-cols-[10rem_1fr]">
                <PhotoNeeded subject={`Portrait: ${l.role}`} size="1200 × 1500 px, portrait" ratio="4/5" compact />
                <div>
                  <h3 className="text-heading-3 text-ink">{l.name}</h3>
                  <p className="mt-1 text-small text-ink-3">{l.role}</p>
                  <p className="mt-3 text-body text-ink-2">{l.bio}</p>
                </div>
              </li>
            ))}
          </ul>
          <SampleContent needed="names, roles, biographies and portraits of the team" className="mt-8" />
        </div>
      </section>

      {/* LDR-04 priorities 01–04 */}
      <section aria-labelledby="priorities-title" className="section bg-canvas-warm">
        <div className="container-site">
          <SectionIntro title={<span id="priorities-title">What the leadership is focused on</span>} split lead="Four priorities that guide how Lith-On designs, builds and grows." />
          <ol className="grid gap-x-6 md:grid-cols-2">
            {LEADERSHIP_PRIORITIES.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[4rem_1fr] border-t border-line py-6">
                <span className="tabular text-heading-2 text-lithon-blue">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-heading-3 text-ink">{p.title}</h3>
                  <p className="mt-2 text-body text-ink-2">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* LDR-05 questions */}
      <section aria-labelledby="ldr-faq-title" className="section-tight">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
          <h2 id="ldr-faq-title" className="text-heading-1 text-ink lg:col-span-4">
            Questions about the company
          </h2>
          <div className="border-t border-line lg:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-body font-[500] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-ink-3 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="measure pb-5 text-body text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LDR-06 founder quote */}
      <section aria-label="A word from the founder" className="section-loose bg-canvas-warm">
        <div className="container-site">
          <figure className="mx-auto max-w-4xl">
            <span aria-hidden="true" className="block text-[96px] leading-none font-[300] text-lithon-red">
              “
            </span>
            <blockquote className="-mt-6 text-display-l text-balance text-ink">{FOUNDER_QUOTE.text}</blockquote>
            <figcaption className="mt-8 text-body text-ink-2">{FOUNDER_QUOTE.attribution}</figcaption>
            <SampleContent needed="the founder's quote" className="mt-6" />
          </figure>
        </div>
      </section>

      <ClosingCTA
        variant="inline"
        title={["Talk to our engineers"]}
        lead="Visit the Ghaziabad plant or discuss your site with the team."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "About Lith-On", href: "/about" }}
      />
    </div>
  );
}
