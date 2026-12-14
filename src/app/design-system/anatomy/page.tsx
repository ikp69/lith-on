import type { Metadata } from "next";
import { ContainerExplode } from "@/components/figures/bess-container/figure";
import { BmsChain } from "@/components/figures/bms-chain/figure";
import { CellLab } from "@/components/figures/cell-lab/figure";
import { ContainerSafety } from "@/components/figures/container-safety/figure";
import { CutoverFigure } from "@/components/figures/cutover/figure";
import { HomeBatteryTeardown } from "@/components/figures/home-battery/figure";
import { IceBatteryShield } from "@/components/figures/icebattery/figure";
import { LfpCell } from "@/components/figures/lfp-cell/figure";
import { BentoGrid, BentoTile } from "@/components/system";

/**
 * Internal: the anatomy figures on their own and inside a bento grid,
 * for review before it goes on a real page. Not linked, not indexed.
 */
export const metadata: Metadata = {
  title: "Anatomy figures (internal)",
  robots: { index: false, follow: false },
};

export default function AnatomyPreviewPage() {
  return (
    <div className="container-site space-y-16 py-16">
      <h1 className="text-heading-2 text-ink">Anatomy figures</h1>
      <section aria-labelledby="solo" className="space-y-4">
        <h2 id="solo" className="text-label text-ink-3">
          Full width
        </h2>
        <div id="figure" className="max-w-[1040px]">
          <ContainerExplode />
        </div>
      </section>
      <section aria-labelledby="bms-title" className="space-y-4">
        <h2 id="bms-title" className="text-label text-ink-3">
          BMS chain, full width
        </h2>
        <div id="bms" className="max-w-[1040px]">
          <BmsChain />
        </div>
      </section>
      <section aria-labelledby="ice-title" className="space-y-4">
        <h2 id="ice-title" className="text-label text-ink-3">
          IceBattery® shield, full width
        </h2>
        <div id="ice" className="max-w-[1040px]">
          <IceBatteryShield />
        </div>
      </section>
      <section aria-labelledby="cutover-title" className="space-y-4">
        <h2 id="cutover-title" className="text-label text-ink-3">
          Grid-to-battery cutover, full width
        </h2>
        <div id="cutover" className="max-w-[1040px]">
          <CutoverFigure />
        </div>
      </section>
      <section aria-labelledby="cell-title" className="space-y-4">
        <h2 id="cell-title" className="text-label text-ink-3">
          LFP cell layers, full width
        </h2>
        <div id="cell" className="max-w-[1040px]">
          <LfpCell />
        </div>
      </section>
      <section aria-labelledby="cell-lab-title" className="space-y-4">
        <h2 id="cell-lab-title" className="text-label text-ink-3">
          Inside a typical LFP cell, interactive cross-section (BESS.engineer model)
        </h2>
        <div id="cell-lab" className="max-w-[1040px]">
          <CellLab />
        </div>
      </section>
      <section aria-labelledby="safety-title" className="space-y-4">
        <h2 id="safety-title" className="text-label text-ink-3">
          Container safety, full width
        </h2>
        <div id="safety" className="max-w-[1040px]">
          <ContainerSafety />
        </div>
      </section>
      <section aria-labelledby="home-title" className="space-y-4">
        <h2 id="home-title" className="text-label text-ink-3">
          Typical home battery, full width
        </h2>
        <div id="home" className="max-w-[1040px]">
          <HomeBatteryTeardown />
        </div>
      </section>
      <section aria-labelledby="bento" className="space-y-4">
        <h2 id="bento" className="text-label text-ink-3">
          In a bento grid (8 + 4)
        </h2>
        <BentoGrid>
          <BentoTile cols={8} rows={2} surface="plain" wide>
            <ContainerExplode credit="short" />
          </BentoTile>
          <BentoTile cols={4} className="bg-lithon-blue text-white">
            <p className="text-label text-white/70">Max-20HC-5000</p>
            <p className="mt-4 tabular text-stat-l">5,000 kWh</p>
            <p className="mt-2 text-body text-white/80">2.5 MW in a 20-ft high-cube container.</p>
          </BentoTile>
          <BentoTile cols={4} surface="plain" className="border-t border-line pt-6">
            <p className="text-label text-ink-3">Plain tile</p>
            <p className="mt-4 text-heading-3 text-ink">In-house BMS, PCS and EMS on one controller.</p>
          </BentoTile>
        </BentoGrid>
      </section>
    </div>
  );
}
