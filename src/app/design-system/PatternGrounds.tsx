import { StatBand } from "@/components/system";
import { PATTERNS, findGround, findPattern, patternStyle } from "./patterns";
import { PatternPlayground } from "./PatternPlayground";

/**
 * Approved 29 Nov 2026. Colour-role grounds with
 * repeating SVG patterns: a matrix of every pattern on six grounds, four
 * full sections showing suggested pairings, and a playground.
 */

const MATRIX_GROUNDS = ["canvas-warm", "surface", "ink", "blue", "red-ink", "stage-dark"].map(findGround);

export function PatternGrounds() {
  const blue = findGround("blue");
  const ink = findGround("ink");
  const red = findGround("red-ink");
  const surface = findGround("surface");
  const warm = findGround("canvas-warm");

  return (
    <>
      {/* Matrix: every pattern on six grounds */}
      <div className="container-site pb-16">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-2">
            <thead>
              <tr>
                <th scope="col" className="w-48 text-left text-label text-ink-3">Pattern</th>
                {MATRIX_GROUNDS.map((g) => (
                  <th key={g.id} scope="col" className="text-left text-label text-ink-3">
                    {g.name}
                    <span className="block font-[400] tabular">{g.hex}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PATTERNS.map((p) => (
                <tr key={p.id}>
                  <th scope="row" className="pr-4 text-left align-top">
                    <span className="block text-small font-[500] text-ink">{p.name}</span>
                    <span className="mt-1 block text-[13px] font-[400] text-ink-3">{p.meaning}</span>
                  </th>
                  {MATRIX_GROUNDS.map((g) => (
                    <td key={g.id} className="h-24 rounded-control border border-black/5" style={patternStyle(p, g)}>
                      <span className="sr-only">{`${p.name} on ${g.name}`}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* A — Blue with plus marks: certifications / standards */}
      <div className="text-on-dark" style={patternStyle(findPattern("plus"), blue, 0.18)}>
        <div className="container-site section">
          <p className="text-label text-white/75">Pairing A · blue #0B3388 + plus marks · certifications, standards</p>
          <h3 className="mt-3 text-heading-1 max-w-[18ch]">Built to IEC 61508, IEC 61850 and BIS</h3>
          <p className="mt-4 text-lead text-white/85 measure">Blue carries technical authority. Best for one standards or certification section per page.</p>
        </div>
      </div>

      {/* B — Ink with honeycomb: IceBattery */}
      <div className="text-on-dark" style={patternStyle(findPattern("hex"), ink, 0.12, 1.25)}>
        <div className="container-site section">
          <p className="text-label text-on-dark-2">Pairing B · ink #111827 + cell honeycomb · IceBattery, pack engineering</p>
          <h3 className="mt-3 text-heading-1 max-w-[18ch]">A 300–400 µm ceramic shield on every cell</h3>
          <div className="mt-12">
            <StatBand
              tone="dark"
              countUp={false}
              stats={[
                { value: 10, prefix: "<", unit: "ms", label: "Grid-to-island cutover" },
                { value: 500, unit: "+ MWh", label: "Deployed globally" },
                { value: 25, unit: "+", label: "Countries" },
              ]}
            />
          </div>
        </div>
      </div>

      {/* C — Red ink with waveform: a thin accent band */}
      <div className="text-on-dark" style={patternStyle(findPattern("wave"), red, 0.2, 1.5)}>
        <div className="container-site flex flex-col gap-4 py-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-label text-white/80">Pairing C · red ink #C2301E + AC waveform · one thin accent band</p>
            <h3 className="mt-3 text-heading-2">Under 10 ms from grid to battery</h3>
          </div>
          <p className="text-body text-white/90 measure">Short band only: a single statement, never a full section or a closing CTA.</p>
        </div>
      </div>

      {/* D — Surface with engineering grid: spec tables */}
      <div style={patternStyle(findPattern("grid"), surface, 0.07)}>
        <div className="container-site section">
          <p className="text-label text-ink-3">Pairing D · surface #F3F4F6 + engineering grid · spec tables, tools</p>
          <h3 className="mt-3 text-heading-1 text-ink">Headline figures</h3>
          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 tabular sm:grid-cols-4">
            {[
              ["250 MWh", "Annual capacity"],
              ["500+ MWh", "Deployed"],
              ["25+", "Countries"],
              ["< 10 ms", "Cutover"],
            ].map(([v, k]) => (
              <div key={k} className="border-t border-line-strong pt-4">
                <dt className="text-small text-ink-3">{k}</dt>
                <dd className="mt-1 text-heading-2 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* E — Warm with busbar lines: grid services, EMS */}
      <div style={patternStyle(findPattern("circuit"), warm, 0.08)}>
        <div className="container-site section">
          <p className="text-label text-ink-3">Pairing E · canvas-warm + busbar lines · grid services, EMS</p>
          <h3 className="mt-3 text-heading-1 text-ink max-w-[18ch]">One system from solar to load</h3>
          <p className="mt-4 text-lead text-ink-2 measure">The pattern alone makes the warm ground visible, even at today&rsquo;s #FAFAF8.</p>
        </div>
      </div>

      {/* Playground */}
      <div className="container-site pt-20 pb-8">
        <p className="text-label text-ink-3">Playground</p>
        <h3 className="mt-2 text-heading-2 text-ink">Try any colour with any pattern</h3>
      </div>
      <PatternPlayground />
    </>
  );
}
