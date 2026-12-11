import { Button } from "@/components/system/Button";
import { CORPORATE_OFFICE, MANUFACTURING_UNIT, oneLine, REGISTERED_OFFICE } from "@/data/offices";

/**
 * Ghaziabad manufacturing unit beside the Ghaziabad registered office and the
 * Noida corporate office (ABT-05 / CAP-02 shared, audit §6). Addresses from
 * src/data/offices.ts (owner, 8 Dec 2026). Plant facts from LITHON_DATA_VAULT.md §1 and
 * content/capabilities.md. `detail` adds the capabilities-page line about the plant's work.
 */
export function SitesSplit({ plantLink = false, detail = false }: { plantLink?: boolean; detail?: boolean }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-media border border-line bg-line md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
      <div className="bg-canvas p-6 sm:p-8 md:col-span-2 lg:col-span-1 lg:p-10">
        <p className="text-small text-ink-3">{MANUFACTURING_UNIT.title}</p>
        <h3 className="mt-2 text-heading-2 text-ink">Ghaziabad</h3>
        <p className="mt-4 text-body text-ink-2">A 20,000 sq. ft. assembly and testing plant with 250 MWh of annual capacity: 50 MWh of BESS and 200 MWh of battery packs.</p>
        {detail && <p className="mt-3 text-body text-ink-2">Cell grading, module and cabinet assembly, the IceBattery® coating and end-of-line testing all happen here.</p>}
        <address className="mt-6 text-small not-italic text-ink-3">{oneLine(MANUFACTURING_UNIT)}</address>
        {plantLink && (
          <div className="mt-6">
            <Button href="/capabilities" variant="tertiary">
              Inside the Ghaziabad plant
            </Button>
          </div>
        )}
      </div>
      {[REGISTERED_OFFICE, CORPORATE_OFFICE].map((o) => (
        <div key={o.id} className="bg-canvas p-6 sm:p-8 lg:p-10">
          <p className="text-small text-ink-3">{o.title}</p>
          <h3 className="mt-2 text-heading-2 text-ink">{o.city}</h3>
          <address className="mt-4 text-small not-italic text-ink-3">{oneLine(o)}</address>
        </div>
      ))}
    </div>
  );
}
