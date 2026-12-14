import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./cell.css";
import { CellLive } from "./live";
import { CYCLES, NOMINAL_V, READOUT, RUNAWAY_LFP, RUNAWAY_NMC } from "./model";

const LABEL =
  "Isometric exploded view of the layers inside an LFP battery cell: an LFP cathode at the bottom, a separator soaked in electrolyte in the middle and a graphite anode on top, with a wire from the anode round to the cathode through a box. While charging, lithium ions rise from the cathode to the anode and electrons go round the wire the same way; while discharging, both reverse.";

interface Props {
  /** The BESS.engineer CC BY 4.0 credit is required wherever the figure is shown: pick the long or short line. */
  credit?: "full" | "short";
  /** Light caption text for dark sections; the card itself stays light. */
  onDark?: boolean;
  className?: string;
}

/**
 * The layers of an LFP cell and how lithium ions move when it charges and discharges. Built with the Anatomy
 * kit (src/components/iso); layers after BESS.engineer (CC BY 4.0), Lith-On figures from LITHON_DATA_VAULT.md.
 */
export function LfpCell({ credit = "full", onDark = false, className }: Props) {
  const classes = ["iso bx lc", onDark ? "bx-on-dark" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <figure className={classes} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Inside an LFP cell
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {READOUT.charge}
          </span>
        </div>
        <CellLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        <span className="bc-keys">Bottom to top: LFP cathode (+), separator in electrolyte, graphite anode (−). Blue dots: lithium ions; dark dots: electrons.</span>{" "}
        An LFP cell runs at {NOMINAL_V}, and its thermal-runaway onset ({RUNAWAY_LFP}) sits well above NMC ({RUNAWAY_NMC}). Lith-On systems use cobalt- and nickel-free LFP rated for {CYCLES} cycles (C&amp;I).{" "}
        {credit === "full" ? (
          <>
            Exploded and not to scale. Layers and figures after{" "}
            <a href="https://bess.engineer/visuals/lithium-ion-cell" target="_blank" rel="noopener noreferrer">
              BESS.engineer&rsquo;s lithium-ion cell
            </a>
            , licensed{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
              CC BY 4.0
            </a>
            .
          </>
        ) : (
          <>
            Not to scale. Redrawn from{" "}
            <a href="https://bess.engineer/visuals/lithium-ion-cell" target="_blank" rel="noopener noreferrer">
              BESS.engineer
            </a>
            ,{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
              CC BY 4.0
            </a>
            .
          </>
        )}
      </figcaption>
    </figure>
  );
}
