import Link from "next/link";
import { PRODUCTS_DATA } from "@/data/products";

/**
 * PRD-02 comparison. Values from src/data/products.ts.
 * - From 768px: one table, one row per product, rows tint on hover.
 * - Phones: one hairline entry per product (name, then a two-column
 *   definition list), so no column starts off-screen at 320px.
 */
export function ProductCompareTable() {
  return (
    <>
      <table className="hidden w-full border-collapse text-left text-small md:table">
        <caption className="sr-only">Comparison of Lith-On products by capacity, power, format and enclosure</caption>
        <thead>
          <tr className="border-b border-line-strong text-ink-3">
            <th scope="col" className="py-3 pr-6 font-[500]">
              Product
            </th>
            <th scope="col" className="py-3 pr-6 font-[500]">
              Capacity
            </th>
            <th scope="col" className="py-3 pr-6 font-[500]">
              Power
            </th>
            <th scope="col" className="py-3 pr-6 font-[500]">
              Format
            </th>
            <th scope="col" className="py-3 font-[500]">
              Enclosure
            </th>
          </tr>
        </thead>
        <tbody>
          {PRODUCTS_DATA.map((p) => (
            <tr key={p.id} className="border-b border-line align-top transition-colors hover:bg-canvas-warm motion-reduce:transition-none">
              <th scope="row" className="py-4 pr-6 font-[500]">
                <Link href={`/products/${p.slug}`} className="text-ink hover:text-lithon-blue focus-visible:outline-2 focus-visible:outline-lithon-blue">
                  {p.name}
                </Link>
              </th>
              <td className="tabular py-4 pr-6 text-ink">{p.capacity}</td>
              <td className="tabular py-4 pr-6 text-ink">{p.powerRating}</td>
              <td className="py-4 pr-6 text-ink-2">{p.formFactor}</td>
              <td className="py-4 text-ink-2">{p.enclosureRating}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="border-t border-line-strong md:hidden">
        {PRODUCTS_DATA.map((p) => (
          <li key={p.id} className="border-b border-line py-5">
            <Link href={`/products/${p.slug}`} className="text-body font-[500] text-ink hover:text-lithon-blue focus-visible:outline-2 focus-visible:outline-lithon-blue">
              {p.name}
            </Link>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-small">
              <div>
                <dt className="text-ink-3">Capacity</dt>
                <dd className="tabular text-ink">{p.capacity}</dd>
              </div>
              <div>
                <dt className="text-ink-3">Power</dt>
                <dd className="tabular text-ink">{p.powerRating}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-ink-3">Enclosure</dt>
                <dd className="text-ink-2">{p.enclosureRating}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
