import type { CSSProperties, ReactNode } from "react";
import { ContainerExplode } from "@/components/figures/bess-container/figure";
import { BmsChain } from "@/components/figures/bms-chain/figure";
import { CutoverFigure } from "@/components/figures/cutover/figure";
import { IceBatteryShield } from "@/components/figures/icebattery/figure";
import { LfpCell } from "@/components/figures/lfp-cell/figure";
import { ActiveOnView } from "@/components/motion/ActiveOnView";
import { Button } from "@/components/system/Button";
import { SectionIntro } from "@/components/system/SectionIntro";
import { type TabbedPanel, TabbedPanels } from "@/components/system/TabbedPanels";

/**
 * HOME-05 Engineering (audit §5). Five topics, one at a time behind chips, so
 * the section fits one desktop screen (design.md §6, "One section, one
 * screen"; replaces the stacked four-tile bento, 11 Dec 2026). Each panel:
 * one figure, one line and one link to the matching Technology section, with
 * its diagram beside it. Since 14 Dec 2026 the heading and chips sit in the
 * side column with the panel's words (TabbedPanels beside layout), so the
 * diagram can be larger and the section still fits 1280x800. Since 14 Dec 2026
 * every topic shows a live Anatomy figure, the same components as /technology
 * (reviewed on /design-system/anatomy); the old drawn diagrams are kept on
 * /design-system#Retired. The homepage has no dark surface since then (design.md §11), and this section
 * carries no pattern: patterns never sit behind interactive diagrams (§11).
 * Every figure from LITHON_DATA_VAULT.md §2, except the container, BMS and cell
 * figures, which follow BESS.engineer (CC BY 4.0).
 */

function Figure({ value, unit, caption }: { value: string; unit?: string; caption: ReactNode }) {
  return (
    <div className="mt-4">
      <p className="tabular flex flex-wrap items-baseline gap-x-[0.08em] text-stat-l text-ink">
        <span>{value}</span>
        {unit && <span className="text-[0.32em] font-[500] tracking-normal whitespace-nowrap">{unit}</span>}
      </p>
      <p className="mt-2 text-body text-ink-2">{caption}</p>
    </div>
  );
}

interface Topic {
  id: string;
  label: string;
  title: string;
  figure?: ReactNode;
  extra?: ReactNode;
  link: { href: string; label: string };
  /** An Anatomy figure, which brings its own card. */
  visual: ReactNode;
  /** Width / height of the figure's drawing, for the fit-screen cap. */
  ratio?: number;
}

/** The panel's words, in the side column under the chips (TabbedPanels beside layout). */
function TopicText({ title, figure, extra, link }: Topic) {
  return (
    <div>
      <h3 className="text-heading-2 text-ink">{title}</h3>
      {figure}
      {extra}
      {/* The topic's own link, then the section's link to the whole Technology page */}
      <div className="flex flex-wrap gap-x-8 gap-y-3 pt-6">
        <Button href={link.href} variant="tertiary">
          {link.label}
        </Button>
        <Button href="/technology" variant="tertiary">
          Our technology
        </Button>
      </div>
    </div>
  );
}

/** The panel's figure, capped from the screen height so the section fits one screen (design.md §6). */
function TopicStage({ visual, ratio = 1.6 }: Topic) {
  return (
    <div className="fit-screen" style={{ "--fit-ratio": ratio, "--fit-reserve": "300px" } as CSSProperties}>
      <ActiveOnView>{visual}</ActiveOnView>
    </div>
  );
}

const TOPICS: Topic[] = [
  {
    id: "inside",
    label: "Inside the container",
    title: "From container to cell",
    figure: <Figure value="4,992" unit="cells" caption="12 racks of 4 modules, 104 LFP cells each, in one 20 ft container of about 5 MWh." />,
    link: { href: "/technology#cutaway", label: "Inside the system" },
    visual: <ContainerExplode credit="short" />,
  },
  {
    id: "icebattery",
    label: "IceBattery® cooling",
    title: "IceBattery® thermal shield",
    figure: <Figure value="15–30" unit="°C" caption="Lower internal cabinet temperature" />,
    extra: (
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-line border-t pt-5 text-small">
        <div>
          <dt className="text-ink-3">Ambient limit at full power</dt>
          <dd className="tabular mt-0.5 text-ink">60 °C</dd>
        </div>
        <div>
          <dt className="text-ink-3">Cooling energy</dt>
          <dd className="tabular mt-0.5 text-ink">More than 20% lower</dd>
        </div>
      </dl>
    ),
    link: { href: "/technology#icebattery", label: "How IceBattery works" },
    ratio: 640 / 420,
    visual: <IceBatteryShield />,
  },
  {
    id: "cutover",
    label: "Grid-to-battery cutover",
    title: "Grid-to-battery cutover",
    figure: <Figure value="<20" unit="ms" caption="Lifts, servers and pumps keep running." />,
    link: { href: "/technology#waveform", label: "Cutover explained" },
    ratio: 640 / 420,
    visual: <CutoverFigure />,
  },
  {
    id: "lfp",
    label: "LFP cells",
    title: "Lithium iron phosphate cells",
    figure: <Figure value="8,000+" unit="cycles" caption="C&I systems at 88–90% depth of discharge (6,000+ residential), for a 15–20 year design life." />,
    link: { href: "/technology#lifepo4", label: "About LFP chemistry" },
    ratio: 640 / 420,
    visual: <LfpCell credit="short" />,
  },
  {
    id: "stack",
    label: "Control and safety",
    title: "Control and safety, built in",
    extra: (
      <p className="mt-4 text-body text-ink-2">
        Lith-On develops all four control layers itself, so they are designed to work together. Fire suppression is integrated into the
        system.
      </p>
    ),
    link: { href: "/technology#stack", label: "The control stack" },
    ratio: 640 / 420,
    visual: <BmsChain credit="short" />,
  },
];

const PANELS: TabbedPanel[] = TOPICS.map((topic) => ({
  id: topic.id,
  label: topic.label,
  aside: <TopicText {...topic} />,
  panel: <TopicStage {...topic} />,
}));

export function HomeEngineering() {
  return (
    <section aria-labelledby="home-engineering-title" data-ground-v2="wash-blue" className="section bg-canvas-warm">
      <div className="container-site">
        <TabbedPanels
          label="Engineering topics"
          panels={PANELS}
          intro={
            <SectionIntro
              title={<span id="home-engineering-title">The engineering inside each cabinet</span>}
              lead="How Lith-On systems stay cool, switch over instantly and keep working for years."
              className="mb-5 lg:mb-5"
            />
          }
        />
      </div>
    </section>
  );
}
