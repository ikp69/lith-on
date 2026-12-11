import { Reveal } from "@/components/motion/Reveal";
import { HOME_LEAD_ACID_VS_LITHIUM, HOME_LITHIUM_STATS } from "@/data/comparisons";

/**
 * Lithium vs lead-acid on /products/home, as in the product catalogue
 * prototype (data-sources/lith-on-reco, #compare): a stage-dark statistic band
 * with three red figures and the comparison table. This is the page's one
 * strong ground (design.md §11): mid-page, holding its strongest figures.
 */
export function LeadAcidBand() {
  const data = HOME_LEAD_ACID_VS_LITHIUM;
  const rows = data.groups.flatMap((g) => g.rows);
  return (
    <section id="lead-acid-compare" aria-labelledby="compare-title" className="scroll-mt-20 bg-stage-dark py-20 text-on-dark lg:py-24">
      <div className="container-site">
        <h2 id="compare-title" className="max-w-[18em] text-heading-1 font-[400] text-balance text-on-dark">
          {data.title}
        </h2>
        <p className="mt-3 max-w-[60ch] text-lead text-on-dark-2">{data.lead}</p>

        <Reveal>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            {HOME_LITHIUM_STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-small text-on-dark-2">{s.label}</dt>
                <dd className="tabular text-[clamp(2.5rem,2.25vw+2rem,4rem)] font-[300] leading-none tracking-[-0.03em] text-lithon-red">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-small">
            <caption className="sr-only">Lith-On LiFePO4 compared with lead-acid</caption>
            <thead>
              <tr className="border-b border-white/15">
                <th scope="col" className="py-3.5 pr-4 font-[600] text-on-dark-2">
                  Parameter
                </th>
                <th scope="col" className="py-3.5 pr-4 font-[600] text-on-dark-2">
                  {data.oursLabel}
                </th>
                <th scope="col" className="py-3.5 pr-4 font-[600] text-on-dark-2">
                  {data.theirsLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.parameter} className="border-b border-white/15">
                  <th scope="row" className="py-3.5 pr-4 font-[400] text-on-dark-2">
                    {r.parameter}
                  </th>
                  <td className="tabular py-3.5 pr-4 font-[500] text-on-dark">{r.ours}</td>
                  <td className="tabular py-3.5 pr-4 text-on-dark-2">{r.theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[72ch] text-small text-on-dark-2">Typical values for a home inverter battery. Home-range batteries carry a 5-year standard warranty.</p>
      </div>
    </section>
  );
}
