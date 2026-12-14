import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./shield.css";
import { ShieldLive } from "./live";
import { AMBIENT_LIMIT, COATING_UM, COOLING_SAVING, EMISSIVITY, READOUT, WINDOW_UM } from "./model";

const LABEL =
  "Isometric figure of an outdoor battery cabinet with its front cut away, showing a rack of battery modules inside, under the sun. Without the coating, sunlight is absorbed by the steel and the modules run warm. With the IceBattery® coating, a ceramic layer on the roof and walls reflects the sunlight and heat radiates up and away, and the modules stay cool.";

interface Props {
  className?: string;
}

/**
 * IceBattery® thermal shield: the same cabinet bare and coated. Built with the Anatomy kit
 * (src/components/iso); every figure comes from ./model.ts (LITHON_DATA_VAULT.md §2).
 */
export function IceBatteryShield({ className }: Props) {
  return (
    <figure className={className ? `iso bx ib ${className}` : "iso bx ib"} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            IceBattery® thermal shield
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {READOUT.bare}
          </span>
        </div>
        <ShieldLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        A {COATING_UM} inorganic ceramic coating reflects near-infrared sunlight and radiates heat through the {WINDOW_UM} atmospheric window (emissivity {EMISSIVITY}). Full power up to {AMBIENT_LIMIT} ambient; cooling energy cut by {COOLING_SAVING}. Not to scale: the coating is drawn far thicker than it is.
      </figcaption>
    </figure>
  );
}
