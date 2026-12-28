import type { CSSProperties } from "react";
import Image from "next/image";
import { StatBand } from "@/components/system";

/**
 * Section-ground options from the 29 Nov 2026 audit; the cool option was approved.
 * Shows the section-ground options from the white-sections audit so the
 * owner can judge them before design.md or the tokens change. All hex
 * values here are local to this preview; globals.css is untouched.
 */

const ALTS = [
  { hex: "#FAFAF8", name: "Previous canvas-warm (retired)", note: "About 2% darker than white. On most screens this band and the white one above it looked the same." },
  { hex: "#F2F1EC", name: "Warm option (not chosen)", note: "About 6% darker, warm grey. Set aside: warm cream reads as a generated-site default." },
  { hex: "#EEF0F3", name: "canvas-warm (approved)", note: "About 6% darker, cool grey that leans to Lith-On blue. Now the site-wide second ground." },
] as const;

/** Dot marks at column crossings, 16% white, for the one dark technical section. */
const GRID_MARKS: CSSProperties = {
  backgroundImage: "radial-gradient(circle, rgb(255 255 255 / 0.16) 1px, transparent 1.6px)",
  backgroundSize: "48px 48px",
  backgroundPosition: "center",
};

/** Fine engineering grid, faded out behind the heading on the left. */
const ENGINEERING_GRID: CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgb(17 24 39 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(17 24 39 / 0.07) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
  maskImage: "radial-gradient(ellipse 55% 75% at 22% 45%, transparent 35%, black 85%)",
  WebkitMaskImage: "radial-gradient(ellipse 55% 75% at 22% 45%, transparent 35%, black 85%)",
};

/** Lit studio sweep behind a product cut-out: one soft light, cool greys. */
const STUDIO_SWEEP: CSSProperties = {
  background: "radial-gradient(ellipse 55% 50% at 50% 42%, #FFFFFF 0%, #F8F9FA 30%, #EEF0F3 65%, #E5E8EC 100%)",
};

function Label({ children, dark = false }: { children: string; dark?: boolean }) {
  return <p className={dark ? "text-label text-on-dark-2" : "text-label text-ink-3"}>{children}</p>;
}

export function GroundsPreview() {
  return (
    <>
      {/* 1 — Second-ground contrast: each option sits between two white bands */}
      {ALTS.map((alt) => (
        <div key={alt.hex}>
          <div className="bg-canvas">
            <div className="container-site py-12">
              <p className="text-small text-ink-3">White section (#FFFFFF)</p>
            </div>
          </div>
          <div style={{ backgroundColor: alt.hex }}>
            <div className="container-site py-20 lg:py-24">
              <Label>{`Option 1 · ${alt.hex}`}</Label>
              <h3 className="mt-3 text-heading-1 text-ink">{alt.name}</h3>
              <p className="mt-4 text-lead text-ink-2 measure">{alt.note}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="bg-canvas">
        <div className="container-site py-12">
          <p className="text-small text-ink-3">White section (#FFFFFF)</p>
        </div>
      </div>

      {/* 2 — The one dark section, with grid marks */}
      <div className="relative isolate overflow-hidden bg-stage-dark text-on-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={GRID_MARKS} />
        <div className="container-site section">
          <Label dark>Option 2 · stage-dark #0E1116 with grid marks, once per page, mid-page or later</Label>
          <h3 className="mt-3 text-heading-1 text-on-dark max-w-[18ch]">Engineered for 60 °C Indian summers</h3>
          <p className="mt-4 text-lead text-on-dark-2 measure">
            IceBattery® cells carry a 300–400 µm ceramic coating, and the static transfer switch moves the site to battery in under 20 ms.
          </p>
          <div className="mt-14">
            <StatBand
              tone="dark"
              countUp={false}
              stats={[
                { value: 20, prefix: "<", unit: "ms", label: "Grid-to-island cutover" },
                { value: 500, unit: "+ MWh", label: "Deployed globally" },
                { value: 25, unit: "+", label: "Countries" },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="bg-canvas">
        <div className="container-site py-12">
          <p className="text-small text-ink-3">White section (#FFFFFF)</p>
        </div>
      </div>

      {/* 3 — Full-width photograph section */}
      <div className="relative isolate min-h-[70vh] overflow-hidden bg-stage-dark">
        <Image
          src="/images/factory/factory-floor-cabinets.webp"
          alt="Finished Lith-On outdoor battery cabinets lined up on the Ghaziabad factory floor"
          fill
          sizes="100vw"
          quality={80}
          className="-z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="container-site flex min-h-[70vh] flex-col justify-end py-16">
          <Label dark>Option 3 · full-width photograph section</Label>
          <h3 className="mt-3 text-heading-1 text-on-dark max-w-[16ch]">Built and tested in Ghaziabad</h3>
          <p className="mt-4 text-lead text-on-dark-2 measure">A 20,000 sq. ft. plant with 250 MWh of annual manufacturing capacity.</p>
        </div>
      </div>

      {/* 4 — Engineering grid ground */}
      <div className="relative isolate overflow-hidden bg-canvas">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={ENGINEERING_GRID} />
        <div className="container-site section">
          <Label>Option 4 · engineering grid in CSS, clear behind the heading</Label>
          <h3 className="mt-3 text-heading-1 text-ink max-w-[18ch]">Inside the cabinet</h3>
          <p className="mt-4 text-lead text-ink-2 measure">For technical sections such as the cutaway, the waveform or the EMS stack. One per page, never under text-heavy content.</p>
        </div>
      </div>

      {/* 5 — Studio sweep behind a product cut-out */}
      <div style={STUDIO_SWEEP}>
        <div className="container-site section grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label>Option 5 · lit studio sweep behind a product cut-out</Label>
            <h3 className="mt-3 text-heading-1 text-ink">Lith-On C&amp;I 261 kWh</h3>
            <p className="mt-4 text-lead text-ink-2">For product heroes, the products page and product detail pages, in place of the flat grey stage.</p>
          </div>
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px]">
              <Image
                src="/images/products/bess-cabinet-clean.png"
                alt="Lith-On C&I 261 kWh outdoor battery cabinet"
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-contain"
              />
            </div>
            <div aria-hidden="true" className="mx-auto -mt-6 h-6 w-2/3 rounded-[50%] bg-black/15 blur-xl" />
          </div>
        </div>
      </div>

      {/* 6 — Surface section for a table or tool */}
      <div className="bg-surface">
        <div className="container-site section">
          <Label>Option 6 · surface #F3F4F6 as a full section for tables and tools</Label>
          <h3 className="mt-3 text-heading-1 text-ink">Headline figures</h3>
          <table className="mt-10 w-full max-w-3xl border-collapse text-left">
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="py-3 text-label text-ink-3">Figure</th>
                <th scope="col" className="py-3 text-label text-ink-3">Value</th>
              </tr>
            </thead>
            <tbody className="tabular">
              {[
                ["Annual manufacturing capacity", "250 MWh"],
                ["Deployed globally", "500+ MWh"],
                ["Countries", "25+"],
                ["Grid-to-island cutover", "Under 20 ms"],
              ].map(([k, v]) => (
                <tr key={k} className="border-b border-line">
                  <td className="py-4 text-body text-ink-2">{k}</td>
                  <td className="py-4 text-body font-[500] text-ink">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
