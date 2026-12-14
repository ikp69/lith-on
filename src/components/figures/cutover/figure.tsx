import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./cutover.css";
import { CutoverLive } from "./live";
import { GRID_READOUT } from "./model";

const LABEL =
  "Isometric figure of a small site on a plinth: a grid supply kiosk, the PCS cabinet with a grid contactor on its roof, a battery cabinet and a server rack, joined by floor cables. A display board behind them traces the supply voltage at the server rack. When the grid fails, the grid lamp turns red, the contactor lifts open and the battery takes over through the PCS; the trace changes from grey to blue within one 20 millisecond cycle and does not drop, and the server lights stay on.";

interface Props {
  className?: string;
}

/**
 * Grid-to-battery cutover in under 20 ms. Built with the Anatomy kit (src/components/iso);
 * the cutover figure comes from ./model.ts (LITHON_DATA_VAULT.md §2). Schematic: the site layout is
 * illustrative, not a specific Lith-On installation.
 */
export function CutoverFigure({ className }: Props) {
  return (
    <figure className={className ? `iso bx co ${className}` : "iso bx co"} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Grid-to-battery cutover
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {GRID_READOUT}
          </span>
        </div>
        <CutoverLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        When the grid fails, the PCS opens its grid contactor and switches to battery in under 20 ms, within one 50 Hz cycle, so lifts, servers and pumps keep running. Schematic, not to scale; the trace is slowed down to show one cycle.
      </figcaption>
    </figure>
  );
}
