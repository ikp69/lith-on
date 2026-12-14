import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./cell-lab.css";
import { CellLabLive } from "./live";
import { TAGLINE } from "./model";

interface Props {
  className?: string;
}

/**
 * Inside a typical LFP cell: a labelled, interactive cross-section with live voltage and state-of-charge charts.
 * Model, figures and part stories adapted from BESS.engineer (CC BY 4.0); no Lith-On cell data is shown.
 * A "typical" figure (AGENTS.md, Asset Authenticity); on /products/home since 14 Dec 2026.
 */
export function CellLab({ className }: Props) {
  const classes = ["iso bx cl", className ?? ""].filter(Boolean).join(" ");
  return (
    <figure className={classes} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Inside a typical LFP cell
          </span>
          <span className="bx-corner">{TAGLINE}</span>
        </div>
        <CellLabLive />
      </div>
      <figcaption className="bx-credit">
        A typical lithium iron phosphate (LFP) cell, not a specific Lith-On cell. Schematic and not to scale; the voltage curve, overpotential and
        plating behaviour are a teaching model, not measured data. Adapted from{" "}
        <a href="https://bess.engineer/visuals/lithium-ion-cell" target="_blank" rel="noopener noreferrer">
          &ldquo;Lithium-Ion Cell&rdquo; by Sergey Syrvachev / BESS.engineer
        </a>
        , licensed{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
          CC BY 4.0
        </a>
        ; redrawn in Lith-On colours with wording edits.
      </figcaption>
    </figure>
  );
}
