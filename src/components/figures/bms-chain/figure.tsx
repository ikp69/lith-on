import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./chain.css";
import { ChainLive } from "./live";
import { WATCH_READOUT } from "./model";

const LABEL =
  "Isometric figure of one battery rack and the container's BMS controller cabinet on a plinth. A small board on each of the rack's four modules reports cell readings down a cable duct to the rack controller on top; one cable runs from the rack to the cabinet, and four cables run from the cabinet to a terminal strip for the EMS, PCS, HVAC and fire systems. The EMS cable continues to a small EMS controller with an antenna that reports to cloud SCADA. In the hot-cell sequence one module board flags a cell, the rack contactor on top lifts open, the cabinet alerts the EMS and PCS, and the EMS raises a SCADA cloud alarm.";

interface Props {
  /** The BESS.engineer CC BY 4.0 credit is required wherever the figure is shown: pick the long or short line. */
  credit?: "full" | "short";
  className?: string;
}

/**
 * The three-tier BMS of a BESS container (BMU → BCU → BAU), the PCS and EMS it reports to, and the EMS's
 * uplink to cloud SCADA: Lith-On's four in-house control layers, and what they do when a cell runs hot.
 * Built with the Anatomy kit (src/components/iso); BMS counts and roles after BESS.engineer (CC BY 4.0),
 * the stack from content/technology.md §4; see ./model.ts.
 */
export function BmsChain({ credit = "full", className }: Props) {
  return (
    <figure className={className ? `iso bx bc ${className}` : "iso bx bc"} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Control stack: BMS, PCS, EMS, SCADA
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {WATCH_READOUT}
          </span>
        </div>
        <ChainLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        <span className="bc-keys">
          Module boards (BMU) → rack controller (BCU) → container controller (BAU). Terminal strip, left to right: EMS · PCS · HVAC · Fire. The EMS controller reports to cloud SCADA. BMS, PCS, EMS and SCADA are all built in-house by Lith-On.
        </span>{" "}
        {credit === "full" ? (
          <>
            Schematic, not to scale; one of 12 racks shown. BMS roles and counts follow{" "}
            <a href="https://bess.engineer/visuals/bms-architecture" target="_blank" rel="noopener noreferrer">
              BESS.engineer&rsquo;s BMS architecture
            </a>
            , licensed{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
              CC BY 4.0
            </a>
            ; redrawn as an isometric figure.
          </>
        ) : (
          <>
            One of 12 racks shown. Redrawn from{" "}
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
