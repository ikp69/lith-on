import "@/components/iso/iso.css";
import "../bess-container/container.css";
import "./home.css";
import { HomeBatteryLive } from "./live";
import { LEVEL_INFO, RESIDENTIAL_CYCLES } from "./model";

const LABEL =
  "Isometric figure of a typical wall-mounted home battery, not a specific Lith-On product. It opens in steps: the front cover lifts away to show the battery management board, a DC breaker and the cable terminals, then the stack of three LFP cell modules slides out.";

/**
 * A typical wall-mounted LFP home battery, opened in three steps. Built with the Anatomy kit
 * (src/components/iso). Typical layout (AGENTS.md "typical" figures); the cycle rating is Lith-On's own.
 * On /products/home from 14 to 26 Dec 2026; now on /design-system only.
 */
export function HomeBatteryTeardown({ className }: { className?: string }) {
  return (
    <figure className={className ? `iso bx hb ${className}` : "iso bx hb"} data-theme="light">
      <div className="iso-plate bx-plate">
        <div className="bx-corners" aria-hidden="true">
          <span className="bx-corner" data-corner="fig">
            Inside a typical home battery
          </span>
          <span className="bx-corner" data-corner="readout" data-readout="">
            {LEVEL_INFO.closed.readout}
          </span>
        </div>
        <HomeBatteryLive label={LABEL} />
      </div>
      <figcaption className="bx-credit">
        A typical wall-mounted LFP home battery, not a specific Lith-On product; proportions are schematic. Lith-On rates its residential units for {RESIDENTIAL_CYCLES} cycles at 88–90% depth of discharge.
      </figcaption>
    </figure>
  );
}
