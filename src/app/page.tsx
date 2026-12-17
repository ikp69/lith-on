import type { Metadata } from 'next';
import { CityHero } from '@/components/hero2/CityHero';
import { HomeProof } from '@/components/home/HomeProof';
import { HomeAudienceSplit } from '@/components/home/HomeAudienceSplit';
import { HomeAudienceDoors } from '@/components/home/HomeAudienceDoors';
import { HomeActionBar } from '@/components/home/HomeActionBar';
import { HomeAbout } from '@/components/home/HomeAbout';
import { HomeChallenges } from '@/components/home/HomeChallenges';
import { HomeProducts } from '@/components/home/HomeProducts';
import { HomeEngineering } from '@/components/home/HomeEngineering';
import { HomeManufacturing } from '@/components/home/HomeManufacturing';
import { HomeResults } from '@/components/home/HomeResults';
import { HomeSupport } from '@/components/home/HomeSupport';
import { HomeClosing } from '@/components/home/HomeClosing';

export const metadata: Metadata = {
  title: 'Lith-On Bharat Energy | Industrial BESS & Commercial Energy Storage',
  description:
    "Lith-On designs and builds battery energy storage in Uttar Pradesh: 250 MWh a year, under-20 ms switchover, IceBattery® cooling for 60 °C heat, and diesel replacement.",
  keywords: [
    'Battery Energy Storage System India',
    'BESS Manufacturer Ghaziabad',
    'BESS Manufacturer Noida',
    'C&I Energy Storage',
    'CAQM GRAP Diesel Replacement',
    'Sub-20ms Static Transfer Switch',
    'IceBattery Ceramic Cooling',
    'LiFePO4 Containerized BESS',
  ],
};

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Redesigned sections set their own rhythm (design.md §6). */}
      {/* 01 — HERO (HOME-01): scroll-driven city tour, promoted from the /hero-2
          prototype on 20 Nov 2026. The previous hero (HomeHero) is kept in
          src/components/home for now. */}
      <CityHero />

      {/* 01a — "WHICH ARE YOU?" (phones and tablets): the two audience doors right under the hero */}
      <HomeAudienceDoors />

      {/* 02 — PROOF (HOME-02): open stat band */}
      <HomeProof />

      {/* 02a — TWO DOORS (desktop): business & utilities vs homes & shops (design.md, "Two audiences") */}
      <div className="hidden lg:block">
        <HomeAudienceSplit />
      </div>

      {/* 02b — ABOUT: who Lith-On is, why Lith-On, route to /about */}
      <HomeAbout />

      {/* 03 — CHALLENGES (HOME-03): scroll story with live diagrams (phones: swipe cards) */}
      <HomeChallenges />

      {/* 04 — PRODUCTS (HOME-04): pinned product rail with capacity axis (phones: capacity ladder) */}
      <HomeProducts />

      {/* 05 — ENGINEERING (HOME-05): tabbed technology panels (phones: swipe cards) */}
      <HomeEngineering />

      {/* 06 — MADE IN GHAZIABAD (HOME-06): process beside factory photographs */}
      <HomeManufacturing />

      {/* 07 — RESULTS (HOME-07): Invertis feature, case rows, deployments */}
      <HomeResults />

      {/* 07b — SUPPORT: warranty, diagnostics and the two direct routes (microtek.in-inspired support band) */}
      <HomeSupport />

      {/* 08 — CLOSING (HOME-08): statement, primary action, text routes */}
      <HomeClosing />

      {/* Phones and tablets: "Get sizing" / WhatsApp bar once the hero's actions scroll away */}
      <HomeActionBar watchId="home-hero-actions" />
    </div>
  );
}
