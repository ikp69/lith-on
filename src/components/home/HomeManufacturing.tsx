import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/system/Button";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SectionIntro } from "@/components/system/SectionIntro";
import { cn } from "@/lib/utils";

/**
 * HOME-06 Made in Ghaziabad (audit §5). Interim layout while plant photography is
 * outstanding (ASSET_BRIEF priority 1): the documented six-step process beside
 * an overlapping collage of three photo slots. The deck crops that filled them
 * (200–444 px wide) were too small; each slot now shows PhotoNeeded until new
 * plant photography arrives. No scroll-driven motion: the homepage's two scroll
 * experiences are HOME-03 and HOME-04. Steps from content/capabilities.md.
 */

const STEPS = [
  { title: "Cell sorting and grading", line: "Every incoming cell is tested for internal resistance, voltage and capacity, then matched." },
  { title: "Module assembly", line: "Matched cells are built into structural frames with aluminium side plates." },
  { title: "Laser busbar welding", line: "Terminals are laser-welded to busbars for a low-resistance bond." },
  { title: "BMS and sensor wiring", line: "Voltage, temperature and balancing harnesses are routed and locked." },
  { title: "IceBattery® coating", line: "The ceramic thermal shield is applied to the enclosure." },
  { title: "End-of-line validation", line: "Complete systems run on charge and discharge cyclers to verify capacity, insulation and safety trips." },
];

const PHOTOS = [
  {
    id: "pack-assembly",
    subject: "Battery pack assembly: a technician wiring cell connections on the Ghaziabad line",
    size: "2400 × 1250 px, landscape",
    ratio: "444 / 230",
    frame: "col-span-2 lg:absolute lg:top-0 lg:left-0 lg:w-[62%]",
  },
  {
    id: "cabinet-integration",
    subject: "Cabinet integration at the workbench",
    size: "1600 × 1150 px",
    ratio: "322 / 230",
    frame: "lg:absolute lg:top-[34%] lg:right-0 lg:w-[52%]",
  },
  {
    id: "testing",
    subject: "End-of-line testing on the cyclers",
    size: "1200 × 1400 px, portrait",
    ratio: "200 / 230",
    frame: "lg:absolute lg:bottom-0 lg:left-[6%] lg:w-[34%]",
  },
];

/**
 * Phones and tablets skip the photo collage while its slots still say "Photo
 * needed" (AGENTS.md: no placeholders on live pages).
 */
export function HomeManufacturing() {
  return (
    <section aria-labelledby="home-manufacturing-title" data-ground-v2="wash-warm" className="section bg-canvas">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:gap-y-0">
          {/* Heading and collage share the narrow column so the steps get one line each (design.md §6, 14 Dec 2026) */}
          <div className="lg:col-span-5">
            <SectionIntro
              title={<span id="home-manufacturing-title">Assembled and tested in Ghaziabad</span>}
              lead="Every system is built to a documented six-step process at our 20,000 sq. ft. plant in Ghaziabad."
              className="mb-8 lg:mb-6"
            />
          {/* Collage: three photo slots awaiting plant photography */}
          <figure className="hidden max-w-[560px] lg:block lg:max-w-none">
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:relative lg:block lg:aspect-[760/490]">
              {PHOTOS.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.12} className={cn("min-w-0", p.frame)}>
                  <PhotoNeeded subject={p.subject} size={p.size} ratio={p.ratio} className="lg:p-3 lg:shadow-ring-canvas" />
                </Reveal>
              ))}
            </div>
            <figcaption className="mt-4 text-small text-ink-3">Pack assembly, cabinet integration and testing at the Ghaziabad plant.</figcaption>
          </figure>
          </div>

          {/* Process */}
          <div className="lg:col-span-7">
            <ol className="border-t border-line">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-2 border-b border-line py-3">
                  <span className="tabular pt-0.5 text-small text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-body font-[500] text-ink">{s.title}</h3>
                    <p className="mt-1 text-small text-ink-2">{s.line}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <Button href="/capabilities" variant="tertiary">
                Our manufacturing process
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
