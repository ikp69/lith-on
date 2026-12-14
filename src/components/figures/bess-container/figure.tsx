import "@/components/iso/iso.css";
import "./container.css";
import { ContainerLive } from "./live";
import { readoutOf } from "./model";

const LABEL =
  "Isometric cutaway of a 20 ft battery energy storage container on a concrete pad. One rack slides out of the open side, one module slides out of that rack, its lid lifts away and a single cell rises out of the module.";

interface Props {
  /**
   * The BESS.engineer CC BY 4.0 credit. The licence requires it wherever the
   * figure is shown, so there is no "off": pick the long or short line.
   */
  credit?: "full" | "short";
  className?: string;
}

/**
 * Exploded view of a containerised BESS: container → rack → module → cell.
 * Built with the Anatomy kit (src/components/iso). Counts and energy come from
 * ./model.ts, which follows the BESS.engineer reference container (CC BY 4.0).
 */
export function ContainerExplode({ credit = "full", className }: Props) {
  return (
    <figure className={className ? `iso bx ${className}` : "iso bx"} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Inside a 20 ft BESS
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {readoutOf("container")}
          </span>
        </div>
        <ContainerLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        {credit === "full" ? (
          <>
            Not to scale. Layout and counts follow the{" "}
            <a href="https://bess.engineer/visuals/bms-architecture" target="_blank" rel="noopener noreferrer">
              BESS.engineer reference container
            </a>{" "}
            (12 racks × 4 modules × 104 LFP cells, 314 Ah), licensed{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
              CC BY 4.0
            </a>
            ; redrawn as an isometric figure.
          </>
        ) : (
          <>
            Not to scale. Redrawn from{" "}
            <a href="https://bess.engineer/visuals/bms-architecture" target="_blank" rel="noopener noreferrer">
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
