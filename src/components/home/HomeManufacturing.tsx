import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/system/Button";
import { MediaFrame } from "@/components/system/MediaFrame";
import { SectionIntro } from "@/components/system/SectionIntro";
import { cn } from "@/lib/utils";

/**
 * HOME-06 Made in Ghaziabad (audit §5). The documented six-step process beside
 * an overlapping collage of three plant photographs (December 2026 factory
 * photoshoot, scripts/factory-photos.mjs). No scroll-driven motion: the homepage's two scroll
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
    src: "/images/factory/line/wire-routing.webp",
    alt: "Technician routing sensor wires inside a battery pack on the assembly line",
    ratio: "444 / 230",
    frame: "col-span-2 lg:absolute lg:top-0 lg:left-0 lg:w-[62%]",
  },
  {
    id: "cell-testing",
    src: "/images/factory/line/cell-testing-closeup.webp",
    alt: "Two technicians measuring battery cells with test probes",
    ratio: "322 / 230",
    frame: "lg:absolute lg:top-[34%] lg:right-0 lg:w-[52%]",
  },
  {
    id: "testing",
    src: "/images/factory/line/pack-testing-portrait.webp",
    alt: "Technician connecting a finished battery pack for testing",
    ratio: "200 / 230",
    frame: "lg:absolute lg:bottom-0 lg:left-[6%] lg:w-[34%]",
  },
];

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
          {/* Collage: overlapping on desktop, a two-column grid on phones */}
          <figure className="max-w-[560px] lg:max-w-none">
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:relative lg:block lg:aspect-[760/490]">
              {PHOTOS.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.12} className={cn("min-w-0", p.frame)}>
                  <MediaFrame src={p.src} alt={p.alt} ratio={p.ratio} sizes="(min-width: 1024px) 28vw, 100vw" className="lg:shadow-ring-canvas" />
                </Reveal>
              ))}
            </div>
            <figcaption className="mt-4 text-small text-ink-3">Pack wiring, cell testing and pack testing at the Ghaziabad plant.</figcaption>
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
