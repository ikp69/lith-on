import Image from "next/image";
import { Button } from "@/components/system/Button";
import { SectionIntro } from "@/components/system/SectionIntro";
import { Stat } from "@/components/system/Stat";
import { type StackedCard, StackedCards } from "@/components/system/StackedCards";

/**
 * StackedCards preview with the /industries content (copy, figures and images as on that page; LITHON_DATA_VAULT.md).
 * Cutover is "<20 ms" (owner decision; corrected from "<10 ms" across the site on 14 Dec 2026).
 */
interface Sector {
  id: string;
  name: string;
  image: string;
  alt: string;
  challenge: string;
  stat?: React.ComponentProps<typeof Stat>;
  outcomes: string[];
}

const SECTORS: Sector[] = [
  {
    id: "demo-education",
    name: "Education",
    image: "/images/industries/campus-sector.webp",
    alt: "Battery storage cabinets beside a university engineering block",
    challenge: "Hostels, labs and computing centres need power around the clock, and diesel backup is noisy and costly to run.",
    stat: { value: 2.26, decimals: 2, prefix: "₹", unit: "Cr a year", label: "Saved at Invertis University", note: "1.04 MW BESS with 900 kWp of rooftop solar" },
    outcomes: ["Annual energy cost down from ₹4.14 Cr to ₹1.88 Cr", "Midday solar stored for evening use, with the surplus exported to the grid"],
  },
  {
    id: "demo-manufacturing",
    name: "Manufacturing",
    image: "/images/industries/industrial-sector.webp",
    alt: "Battery storage cabinets under a canopy at a factory",
    challenge: "A short interruption can stop a production line, and motor start-ups push maximum demand charges up.",
    stat: { value: 20, prefix: "<", unit: "ms", label: "Grid-to-battery cutover", note: "Lines keep running through grid failures" },
    outcomes: ["Peak demand shaving keeps draw under the contracted limit", "Full power at ambient temperatures up to 60 °C", "In-house BMS, PCS and EMS, monitored over cloud SCADA"],
  },
  {
    id: "demo-commercial",
    name: "Commercial buildings",
    image: "/images/industries/commercial-sector.webp",
    alt: "Battery storage cabinets outside an office and commercial building",
    challenge: "Lifts, pumps and common areas need backup, air-conditioning drives up demand charges, and CAQM GRAP restricts diesel generators in Delhi-NCR.",
    stat: { value: 20, prefix: "<", unit: "ms", label: "Grid-to-battery cutover", note: "Lifts keep moving and computers stay on" },
    outcomes: ["Daytime peak shaving of air-conditioning demand charges", "Compliant with CAQM GRAP Stages I–IV", "Installed for PwC, New Delhi"],
  },
  {
    id: "demo-residential",
    name: "Residential societies",
    image: "/images/hero-sec/scene-residential.webp",
    alt: "Apartment towers with a solar carport and a paved forecourt",
    challenge: "Diesel generators leave 10–30 seconds of blackout, run at 75–90 dB, and with their fuel tanks take space that could hold EV charging or parking.",
    stat: { value: 73, unit: "%", label: "Lower annual energy cost", note: "500-flat society in Gurugram: ₹6.52 Cr to ₹1.76 Cr a year" },
    outcomes: ["Near-silent with no fuel burned on site, so it can stand close to the towers, in up to 50% less space"],
  },
  {
    id: "demo-healthcare",
    name: "Healthcare",
    image: "/images/industries/hospital-sector.webp",
    alt: "Battery storage cabinets near a hospital emergency entrance",
    challenge: "Critical equipment cannot wait 10–30 seconds for a diesel generator to start.",
    stat: { value: 20, prefix: "<", unit: "ms", label: "Grid-to-battery cutover", note: "A diesel generator leaves 10–30 seconds without power" },
    outcomes: ["No exhaust near wards or entrances", "A critical-backup mode reserves charge for outages", "Full power at ambient temperatures up to 60 °C"],
  },
];

function SectorCard({ sector, index }: { sector: Sector; index: number }) {
  return (
    <div className="grid h-full lg:grid-cols-12">
      <div className="flex min-h-0 flex-col p-6 lg:col-span-5 lg:p-10">
        <p className="tabular text-small text-ink-3">
          {String(index + 1).padStart(2, "0")} / {String(SECTORS.length).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-heading-2 text-ink">{sector.name}</h3>
        <p className="mt-3 text-body text-ink-2">{sector.challenge}</p>
        {sector.stat ? <Stat {...sector.stat} countUp={false} className="mt-6" /> : null}
        <ul className="mt-6 divide-y divide-line border-line border-t text-small text-ink">
          {sector.outcomes.slice(0, sector.stat ? 2 : 3).map((outcome) => (
            <li key={outcome} className="py-2.5">
              {outcome}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <Button href={`/industries#${sector.id.replace("demo-", "")}`} variant="tertiary">
            Read the {sector.name.toLowerCase()} chapter
          </Button>
        </div>
      </div>
      <div className="relative order-first aspect-[16/10] lg:order-none lg:col-span-7 lg:aspect-auto lg:h-full">
        <Image src={sector.image} alt={sector.alt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-small text-ink-2">Illustrative scene</span>
      </div>
    </div>
  );
}

const ITEMS: StackedCard[] = SECTORS.map((sector, index) => ({
  id: sector.id,
  label: sector.name,
  content: <SectorCard sector={sector} index={index} />,
}));

export function StackedCardsDemo() {
  return (
    <div className="container-site pb-20">
      <SectionIntro title="Storage for every kind of site" lead="One sector at a time: each card sticks under the bar and the next slides over it." reveal={false} className="mb-8" />
      <StackedCards
        items={ITEMS}
        label="Industries"
        action={
          <Button href="/contact?type=assessment" variant="secondary" size="sm">
            Request sizing
          </Button>
        }
      />
    </div>
  );
}
