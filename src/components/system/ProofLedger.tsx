import Link from "next/link";
import { cn } from "@/lib/utils";
import { Stat, type StatData } from "./Stat";

export interface LedgerEntry {
  id: string;
  name: string;
  place: string;
  /** Case study detail page. */
  href?: string;
  /** The one headline result. Figures must match LITHON_DATA_VAULT.md §3. */
  stat: StatData;
  /** Short label/value pairs: before, after, system, payback. */
  metrics: [label: string, value: string][];
}

interface ProofLedgerProps {
  entries: LedgerEntry[];
  /** Highlight one row, e.g. the site under the pointer on a deployment map. */
  activeId?: string;
  className?: string;
}

/**
 * Case-study results as an editorial ledger (docs/REDESIGN_PLAN.md §0.3):
 * one hairline row per site, the headline figure large, the supporting
 * figures as a definition list, no cards (design.md §11). Each row's name
 * links to its case study. Every row has an `id` so a map pin or another
 * control can point at it (`#ledger-<id>`).
 */
export function ProofLedger({ entries, activeId, className }: ProofLedgerProps) {
  return (
    <ol className={cn("border-t border-ink", className)}>
      {entries.map((e) => (
        <li
          key={e.id}
          id={`ledger-${e.id}`}
          className={cn(
            "relative isolate grid scroll-mt-28 gap-6 border-b border-line py-8 lg:grid-cols-12 lg:gap-6 lg:py-10",
            // The tint bleeds 16px past the text edge without moving the row's content or hairlines.
            "before:absolute before:inset-y-0 before:-inset-x-4 before:-z-10 before:rounded-control before:bg-canvas-warm before:opacity-0 before:transition-opacity motion-reduce:before:transition-none",
            e.id === activeId && "before:opacity-100"
          )}
        >
          <div className="lg:col-span-3">
            <h3 className="text-heading-3 text-ink">
              {e.href ? (
                <Link href={e.href} className="underline-offset-4 hover:text-lithon-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue">
                  {e.name}
                </Link>
              ) : (
                e.name
              )}
            </h3>
            <p className="mt-1 text-small text-ink-3">{e.place}</p>
          </div>
          <Stat {...e.stat} className="lg:col-span-4" />
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {e.metrics.map(([label, value]) => (
              <div key={label}>
                <dt className="text-small text-ink-3">{label}</dt>
                <dd className="mt-0.5 text-small text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  );
}
