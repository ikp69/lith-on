import { DieselHeadToHead } from "@/components/products/DieselHeadToHead";
import { Button } from "@/components/system/Button";
import { CompareTable } from "@/components/system/CompareTable";
import { SectionIntro } from "@/components/system/SectionIntro";
import type { ProductDetail } from "@/data/products";
import { dieselComparison, dieselEquivalent, formatBackup, formatHourlyCost, formatPower, generatorLabel } from "@/lib/diesel-equivalent";

/**
 * Product page section: this product beside a typical diesel generator of the
 * same power (live since 26 Dec 2026), or a group of them for the Max-20HC-5000.
 * Renders nothing when the product has no fair match (see dieselEquivalent).
 */
export function DieselComparison({ product }: { product: ProductDetail }) {
  const e = dieselEquivalent(product);
  if (!e) {
    return null;
  }
  const several = e.sets > 1;
  const backup = `The ${product.name} runs for about ${formatBackup(e.backupMinutes)} at full power on one charge.`;
  const titleId = `diesel-${product.slug}-title`;
  const bars = [
    { label: `${generatorLabel(e)}, diesel`, value: e.dieselCostPerHour, colour: "bg-ink-3" },
    { label: `${product.name}, grid charging`, value: e.chargingCostPerHour, colour: "bg-lithon-blue" },
  ];
  const max = Math.max(...bars.map((b) => b.value));

  return (
    <section aria-labelledby={titleId} className="section-tight">
      <div className="container-site">
        <SectionIntro
          split
          title={<span id={titleId}>Compared with {several ? "diesel generators" : "a diesel generator"}</span>}
          lead={several ? `Matching ${formatPower(e.kw)} takes ${e.sets} standard ${e.dgKva} kVA generators running together. ${backup}` : `A standard ${e.dgKva} kVA generator is the next size up for ${e.kw} kW. ${backup}`}
        />

        <DieselHeadToHead product={product} equivalent={e} />

        <div className="my-12 border-t border-line pt-6 lg:my-16">
          <h3 className="text-heading-3 text-ink">Energy cost for one hour at {formatPower(e.kw)}</h3>
          <dl className="mt-6 space-y-6">
            {bars.map((b) => (
              <div key={b.label}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:justify-start">
                  <dt className="text-body text-ink-2">{b.label}</dt>
                  <dd className="tabular text-heading-2 text-ink">{formatHourlyCost(b.value)}</dd>
                </div>
                <div className="mt-2 h-3 bg-surface" aria-hidden="true">
                  <div className={`h-full ${b.colour}`} style={{ width: `${(b.value / max) * 100}%` }} />
                </div>
              </div>
            ))}
          </dl>
        </div>

        <CompareTable data={dieselComparison(product, e)} />

        <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h3 className="text-heading-3 text-ink">When to keep {several ? "generators" : "a generator"}</h3>
            <p className="mt-3 text-body text-ink-2 measure">
              {several
                ? "Generators cost less to buy and can run through long outages. If your power cuts often outlast the battery, use both: the battery takes the short cuts and the generators start only for the long ones."
                : "A generator costs less to buy and can run through long outages. If your power cuts often outlast the battery, use both: the battery takes the short cuts and the generator starts only for the long ones."}
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <Button href="/calculator" variant="secondary">
              Estimate savings for your site
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
