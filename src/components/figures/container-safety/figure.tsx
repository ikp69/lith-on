import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./safety.css";
import { SafetyLive } from "./live";
import { READOUT } from "./model";

const LABEL =
  "Isometric figure of a typical battery storage container, not a specific Lith-On design, with its front long wall cut away, showing battery racks inside, a side-mounted HVAC unit, an exhaust fan and an air inlet, detectors on the back wall, a fire panel and emergency stop on the front wall, an alarm beacon and two deflagration panels in the roof. Three states: normal cooling, off-gas detected with the alarm and purge running, and overpressure with the roof panels open.";

interface Props {
  /** The BESS.engineer CC BY 4.0 credit is required wherever the figure is shown: pick the long or short line. */
  credit?: "full" | "short";
  onDark?: boolean;
  className?: string;
}

/**
 * The safety and thermal systems of a BESS container in three states. Built with the Anatomy kit
 * (src/components/iso); roles from ./model.ts, after BESS.engineer (CC BY 4.0).
 */
export function ContainerSafety({ credit = "full", onDark = false, className }: Props) {
  const classes = ["iso bx cs", onDark ? "bx-on-dark" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <figure className={classes} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Safety in a typical BESS container
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {READOUT.normal}
          </span>
        </div>
        <SafetyLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        <span className="bc-keys">A typical BESS container, not a specific Lith-On design. Each state is shown on its own; the order in which systems act depends on the design and is not shown. Positions are schematic.</span>{" "}
        {credit === "full" ? (
          <>
            Systems and roles follow{" "}
            <a href="https://bess.engineer/visuals/container" target="_blank" rel="noopener noreferrer">
              BESS.engineer&rsquo;s container
            </a>{" "}
            and{" "}
            <a href="https://bess.engineer/visuals/container-controls" target="_blank" rel="noopener noreferrer">
              container controls
            </a>
            , licensed{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
              CC BY 4.0
            </a>
            ; redrawn as an isometric figure.
          </>
        ) : (
          <>
            Redrawn from{" "}
            <a href="https://bess.engineer/visuals/container" target="_blank" rel="noopener noreferrer">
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
