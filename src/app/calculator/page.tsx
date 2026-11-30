import type { Metadata } from "next";
import { Calculator } from "@/components/calculator/Calculator";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { PageHero } from "@/components/system/PageHero";

export const metadata: Metadata = {
  title: "Diesel vs Battery Savings Calculator | Lith-On",
  description:
    "Estimate the annual saving, payback and battery size when a Lith-On battery system charged from the grid replaces diesel generator running for backup.",
};

/**
 * /calculator (audit §6.12). Compact utility hero (CAL-01, stat boxes
 * removed) → two-pane calculator with methodology disclosure and inline
 * proposal action (CAL-02/03/04 merged). Formulas and defaults from
 * content/calculator-data.json via src/lib/savings.ts.
 */
export default function CalculatorPage() {
  return (
    <div className="bg-canvas">
      {/* CAL-01 */}
      <PageHero
        variant="utility"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Savings calculator" }]}
        title={["Diesel vs battery", "savings calculator"]}
        emphasisLine={1}
        lead="Compare what your diesel generator costs to run for backup with a Lith-On battery system charged from the grid."
      />

      {/* CAL-02–04 */}
      <section aria-label="Calculator" className="section ground-pattern pattern-grid pattern-fade">
        <div className="container-site">
          <Calculator />
        </div>
      </section>

      <ClosingCTA
        variant="inline"
        title={["See what real sites achieved"]}
        lead="From a university microgrid to a 500-flat housing society, with the financial model for each."
        primary={{ label: "Request a site model", href: "/contact?type=assessment&from=calculator" }}
        secondary={{ label: "Read the case studies", href: "/case-studies" }}
      />
    </div>
  );
}
