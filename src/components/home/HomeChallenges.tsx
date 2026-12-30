import { ActiveOnView } from "@/components/motion/ActiveOnView";
import type { ComponentType } from "react";
import { Button } from "@/components/system/Button";
import { ScrollStory, type StoryChapter } from "@/components/system/ScrollStory";
import { SectionIntro } from "@/components/system/SectionIntro";
import { Stat, type StatData } from "@/components/system/Stat";
import { type SwipeCard, SwipeCards } from "./SwipeCards";
import { DieselVisual, MicrogridVisual, OutageVisual, PeakVisual, SolarVisual } from "./ChallengeVisuals";

/**
 * HOME-03 Challenges (audit §5). The homepage's first sophisticated scroll
 * experience (M4): a live diagram per chapter, pinned on desktop, stacked on
 * phones. Every figure comes from a documented project in LITHON_DATA_VAULT.md.
 */
function Outcome({ stat, href, cta }: { stat: StatData; href: string; cta: string }) {
  return (
    <div className="border-t border-line pt-6">
      <Stat {...stat} />
      <div className="mt-5">
        <Button href={href} variant="tertiary">
          {cta}
        </Button>
      </div>
    </div>
  );
}

interface Problem {
  id: string;
  /** Short chip label on phones. */
  chip: string;
  title: string;
  body: string;
  Visual: ComponentType<{ compact?: boolean }>;
  stat: StatData;
  href: string;
  cta: string;
  /**
   * Phone swipe cards: the same facts in near-equal lengths, so the five cards
   * come out the same height (title on one line, body about 105 characters).
   */
  card: { title: string; body: string; note: string };
}

const PROBLEMS: Problem[] = [
  {
    id: "challenge-diesel",
    chip: "Diesel",
    title: "Replace diesel generators",
    body: "Diesel backup is expensive to run and restricted under CAQM GRAP in Delhi-NCR. Storage charges from the grid and takes over silently when it fails.",
    Visual: DieselVisual,
    stat: { value: 73, unit: "%", label: "Lower annual energy cost", note: "500-flat society in Gurugram: ₹6.52 Cr to ₹1.76 Cr a year" },
    href: "/solutions#dg-reduction",
    cta: "Diesel replacement",
    card: {
      title: "Replace diesel generators",
      body: "Diesel is costly and restricted under CAQM GRAP in Delhi-NCR. Storage takes over silently when the grid fails.",
      note: "500-flat society, Gurugram: ₹6.52 Cr to ₹1.76 Cr a year",
    },
  },
  {
    id: "challenge-peak",
    chip: "Peak demand",
    title: "Cut peak demand charges",
    body: "A few short spikes set your maximum demand charge for the month. The battery discharges through each spike, so grid draw stays under the contracted limit.",
    Visual: PeakVisual,
    stat: { value: 100, unit: "%", label: "Of demand charges removed", note: "Highway EV fast-charging hub, storage only" },
    href: "/solutions#peak-shaving",
    cta: "Peak demand shaving",
    card: {
      title: "Cut peak demand charges",
      body: "Short spikes set your monthly demand charge. The battery covers each one, so grid draw stays under the limit.",
      note: "Highway EV fast-charging hub, storage only",
    },
  },
  {
    id: "challenge-outage",
    chip: "Grid failure",
    title: "Stay on when the grid fails",
    body: "The system takes over in under 20 milliseconds. Lifts keep moving, servers keep running, and nothing needs restarting.",
    Visual: OutageVisual,
    stat: { value: 20, prefix: "<", unit: "ms", label: "Grid-to-island cutover", note: "A diesel generator leaves 10–30 seconds without power" },
    href: "/solutions#backup-power",
    cta: "Backup power",
    card: {
      title: "Stay on when the grid fails",
      body: "The system takes over in under 20 milliseconds. Lifts keep moving, servers keep running, nothing restarts.",
      note: "A diesel generator leaves 10–30 seconds without power",
    },
  },
  {
    id: "challenge-solar",
    chip: "Solar",
    title: "Use the solar you already generate",
    body: "Midday surplus is stored instead of exported cheaply, then released in the evening when tariffs are highest.",
    Visual: SolarVisual,
    stat: { value: 2.26, decimals: 2, prefix: "₹", unit: "Cr a year", label: "Saved at Invertis University", note: "1.04 MW BESS with 900 kWp of rooftop solar" },
    href: "/solutions#solar-shifting",
    cta: "Solar shifting",
    card: {
      title: "Store the solar you generate",
      body: "Midday surplus is stored instead of exported cheaply, then released in the evening when tariffs are highest.",
      note: "1.04 MW BESS with 900 kWp of rooftop solar",
    },
  },
  {
    id: "challenge-microgrid",
    chip: "Microgrids",
    title: "Power sites beyond the grid",
    body: "A microgrid combines solar, batteries and generators, and runs alone or alongside the grid. On remote sites it cuts the diesel you truck in.",
    Visual: MicrogridVisual,
    // src/data/project-references.ts, army-kg-top.
    stat: { value: 204.8, decimals: 1, unit: "kWh", label: "Installed for the Indian Army", note: "256 V / 800 Ah battery bank at KG Top, Jammu & Kashmir" },
    href: "/solutions#microgrids",
    cta: "Microgrids",
    card: {
      title: "Power sites beyond the grid",
      body: "A microgrid combines solar, batteries and generators. It runs with or without the grid and cuts trucked-in diesel.",
      note: "256 V / 800 Ah battery bank at KG Top, Jammu & Kashmir",
    },
  },
];

/** Desktop: the scroll story. */
const CHAPTERS: StoryChapter[] = PROBLEMS.map((p) => ({
  id: p.id,
  title: p.title,
  body: p.body,
  visual: <p.Visual />,
  aside: <Outcome stat={p.stat} href={p.href} cta={p.cta} />,
}));

/**
 * Phones and tablets: one card per problem in a swipe rail
 * (SwipeCards): the diagram at full size, the result as a large figure in Lith-On red.
 * Both animate as soon as the card comes on screen, every time it is swiped back in.
 */
const CARDS: SwipeCard[] = PROBLEMS.map((p) => ({
  id: `${p.id}-card`,
  chip: p.chip,
  title: p.card.title,
  media: (
    // One frame size for all five charts, so the cards line up.
    <div className="aspect-[6/5] min-h-60 border-line border-b">
      <ActiveOnView className="relative h-full" amount={0.5} replay>
        <p.Visual compact />
      </ActiveOnView>
    </div>
  ),
  text: <p className="mt-2 text-body text-pretty text-ink-2">{p.card.body}</p>,
  foot: (
    <div className="border-line border-t pt-5">
      <Stat {...p.stat} note={p.card.note} accent countReplay />
      <div className="mt-4">
        <Button href={p.href} variant="tertiary">
          {p.cta}
        </Button>
      </div>
    </div>
  ),
}));

const INTRO_LEAD = "What changes when a facility replaces diesel backup and grid peaks with Lith-On storage.";

/** Phones and tablets: swipe cards (CARDS). Desktop: the pinned scroll story. */
export function HomeChallenges() {
  return (
    <section aria-labelledby="home-challenges-title" data-ground-v2="steel" className="section bg-canvas-warm">
      <div className="container-site lg:hidden">
        <SectionIntro title="Five problems storage solves on site" lead={INTRO_LEAD} className="mb-6" />
        <SwipeCards label="Problems storage solves" cards={CARDS} />
      </div>
      <div className="container-site hidden lg:block">
        <ScrollStory
          chapters={CHAPTERS}
          mediaAspect="5/4"
          introBg="bg-canvas-warm"
          intro={
            <SectionIntro
              title={<span id="home-challenges-title">Five problems storage solves on site</span>}
              lead={INTRO_LEAD}
              split
              className="lg:mb-8"
            />
          }
        />
      </div>
    </section>
  );
}
