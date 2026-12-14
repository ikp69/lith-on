import { Stat } from "@/components/system/Stat";
import { formatKwh, PROJECT_REFERENCES, REFERENCE_CLIENT_COUNT, REFERENCE_TOTAL_KWH } from "@/data/project-references";

/**
 * Project reference list (data-sources/LITH-ON Project Reference List.docx):
 * four summary figures, then one hairline row per site. Desktop shows a real
 * table; phones get one stacked row per site instead of a sideways scroll.
 * Same table language as the financing page (design.md §16), no cards.
 */
export function ReferenceList() {
  return (
    <div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink pt-8 lg:grid-cols-4">
        <div>
          <dt className="sr-only">Sites</dt>
          <dd>
            <Stat value={PROJECT_REFERENCES.length} label="Sites installed and commissioned" />
          </dd>
        </div>
        <div>
          <dt className="sr-only">Clients</dt>
          <dd>
            <Stat value={REFERENCE_CLIENT_COUNT} label="Clients" note="Government, defence, utility, retail and education" />
          </dd>
        </div>
        <div>
          <dt className="sr-only">Battery storage</dt>
          <dd>
            <Stat value={REFERENCE_TOTAL_KWH} decimals={2} unit="kWh" label="Battery storage" note="Nominal energy of the ten battery-bank sites" />
          </dd>
        </div>
        <div>
          <dt className="sr-only">Campus BESS</dt>
          <dd>
            <Stat value={1.04} decimals={2} unit="MW" label="BESS at Invertis University" note="Bareilly, Uttar Pradesh" />
          </dd>
        </div>
      </dl>

      {/* md and up: table */}
      <div className="mt-14 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">Lith-On installations: client, site, location, sector, system capacity and nominal energy</caption>
          <thead>
            <tr className="border-b border-ink text-small text-ink-3">
              <th scope="col" className="w-12 pb-3 font-[500]">
                <span className="sr-only">Number</span>
              </th>
              <th scope="col" className="pb-3 pr-6 font-[500]">
                Site
              </th>
              <th scope="col" className="pb-3 pr-6 font-[500]">
                Location
              </th>
              <th scope="col" className="pb-3 pr-6 font-[500]">
                Sector
              </th>
              <th scope="col" className="pb-3 pr-6 font-[500]">
                System
              </th>
              <th scope="col" className="pb-3 text-right font-[500]">
                Energy
              </th>
            </tr>
          </thead>
          <tbody>
            {PROJECT_REFERENCES.map((r, i) => (
              <tr key={r.id} className="border-b border-line align-top">
                <td className="tabular py-4 text-small text-ink-3">{String(i + 1).padStart(2, "0")}</td>
                <th scope="row" className="py-4 pr-6 font-[400]">
                  <span className="block text-body font-[500] text-ink">{r.site}</span>
                  <span className="mt-0.5 block text-small text-ink-3">{r.client}</span>
                </th>
                <td className="py-4 pr-6 text-small text-ink">
                  {r.place}, {r.state}
                </td>
                <td className="py-4 pr-6 text-small text-ink">{r.sector}</td>
                <td className="tabular py-4 pr-6 text-small text-ink">{r.capacity}</td>
                <td className="tabular py-4 text-right text-small text-ink">{r.kwh === null ? <span className="text-ink-3">Not stated</span> : formatKwh(r.kwh)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one stacked row per site */}
      <ol className="mt-12 border-t border-ink md:hidden">
        {PROJECT_REFERENCES.map((r, i) => (
          <li key={r.id} className="grid grid-cols-[2.25rem_1fr] border-b border-line py-4">
            <span aria-hidden="true" className="tabular text-small text-ink-3">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-body font-[500] text-ink">{r.site}</p>
              <p className="mt-0.5 text-small text-ink-3">
                {r.client} · {r.sector}
              </p>
              <p className="mt-2 text-small text-ink">
                {r.place}, {r.state}
              </p>
              <p className="tabular mt-0.5 text-small text-ink">
                {r.capacity}
                {r.kwh !== null && ` · ${formatKwh(r.kwh)}`}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 max-w-3xl text-small text-ink-3">
        Lith-On designed, supplied, installed and commissioned every system listed. Energy is nominal (voltage × ampere-hours). The {formatKwh(REFERENCE_TOTAL_KWH)} total covers the ten battery-bank sites and leaves out the 1.04 MW BESS at Invertis University.
      </p>
    </div>
  );
}
