import { Button } from "@/components/system/Button";
import { CORPORATE_OFFICE, MANUFACTURING_UNIT, mapsLink, type Office, oneLine, REGISTERED_OFFICE } from "@/data/offices";

/**
 * Ghaziabad manufacturing unit beside the Ghaziabad registered office and the
 * Noida corporate office (ABT-05 / CAP-02 shared, audit §6). Addresses from
 * src/data/offices.ts (owner, 8 Dec 2026). Plant facts from LITHON_DATA_VAULT.md §1 and
 * content/capabilities.md. `detail` adds the capabilities-page line about the plant's work.
 *
 * Layout: the plant leads (its figures pulled out of the sentence, with the
 * 50 / 200 MWh capacity split drawn to scale); the two offices stack in a
 * narrower column so no panel is left mostly empty.
 */

const CAPACITY = [
  { label: "BESS", mwh: 50, bar: "bg-lithon-blue" },
  { label: "Battery packs", mwh: 200, bar: "bg-lithon-blue/20" },
] as const;
const TOTAL_MWH = CAPACITY.reduce((sum, c) => sum + c.mwh, 0);

function Directions({ office }: { office: Office }) {
  return (
    <Button href={mapsLink(office)} external variant="tertiary">
      Get directions<span className="sr-only"> to the {office.title.toLowerCase()}</span>
    </Button>
  );
}

export function SitesSplit({ plantLink = false, detail = false }: { plantLink?: boolean; detail?: boolean }) {
  return (
    <div className="grid gap-12 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-6 lg:pt-10">
      <article className="lg:col-span-7" aria-labelledby="site-manufacturing">
        <p className="text-small text-ink-3">{MANUFACTURING_UNIT.title}</p>
        <h3 id="site-manufacturing" className="mt-2 text-heading-1 text-ink">
          {MANUFACTURING_UNIT.city}
        </h3>
        <p className="mt-4 max-w-xl text-body text-ink-2">Our assembly and testing plant.</p>
        {detail && <p className="mt-3 max-w-xl text-body text-ink-2">Cell grading, module and cabinet assembly, the IceBattery® coating and end-of-line testing all happen here.</p>}

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:max-w-lg">
          <div>
            <dt className="text-small text-ink-3">Plant area</dt>
            <dd className="tabular mt-1 text-heading-2 text-ink">20,000 sq. ft.</dd>
          </div>
          <div>
            <dt className="text-small text-ink-3">Annual capacity</dt>
            <dd className="tabular mt-1 text-heading-2 text-ink">{TOTAL_MWH} MWh</dd>
          </div>
        </dl>

        <figure className="mt-6 sm:max-w-lg">
          <div className="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
            {CAPACITY.map((c) => (
              <span key={c.label} className={c.bar} style={{ width: `${(c.mwh / TOTAL_MWH) * 100}%` }} />
            ))}
          </div>
          <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-small text-ink-2">
            {CAPACITY.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={`size-2 rounded-full ${c.bar}`} />
                <span>
                  <span className="tabular font-[500] text-ink">{c.mwh} MWh</span> {c.label}
                </span>
              </span>
            ))}
          </figcaption>
        </figure>

        <address className="mt-8 max-w-md text-small not-italic text-ink-3">{oneLine(MANUFACTURING_UNIT)}</address>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
          {plantLink && (
            <Button href="/capabilities" variant="tertiary">
              Inside the Ghaziabad plant
            </Button>
          )}
          <Directions office={MANUFACTURING_UNIT} />
        </div>
      </article>

      <div className="grid self-start border-b border-line sm:grid-cols-2 sm:gap-x-6 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
        {[REGISTERED_OFFICE, CORPORATE_OFFICE].map((o) => (
          <article key={o.id} aria-labelledby={`site-${o.id}`} className="border-t border-line py-6 lg:py-8">
            <p className="text-small text-ink-3">{o.title}</p>
            <h3 id={`site-${o.id}`} className="mt-2 text-heading-2 text-ink">
              {o.city}
            </h3>
            <address className="mt-3 text-small not-italic text-ink-3">{oneLine(o)}</address>
            <div className="mt-3">
              <Directions office={o} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
