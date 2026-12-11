import { CLIENTS } from "@/data/home-products";
import { cn } from "@/lib/utils";

/**
 * Clients named on the dealer and distributor proposal (slide 2, "Trusted
 * across government and industry since 2023"). Names as text only: client
 * logos need permission and the Indian Army crest must not be used
 * (src/data/deck-content/excluded.ts). Published on owner instruction,
 * 7 Dec 2026; see CLAIMS_REVIEW item 16.
 */
export function ClientNames({ title = "Trusted across government and industry since 2023", className }: { title?: string; className?: string }) {
  const groups = [
    { label: "Government and utilities", names: CLIENTS.government },
    { label: "Industry", names: CLIENTS.industry },
  ];
  return (
    <section aria-labelledby="clients-title" className={cn("section-tight", className)}>
      <div className="container-site lg:grid lg:grid-cols-12 lg:gap-6">
        <h2 id="clients-title" className="text-heading-2 text-balance text-ink lg:col-span-4">
          {title}
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:mt-0">
          {groups.map((g) => (
            <div key={g.label}>
              <h3 className="text-label text-ink-3">{g.label}</h3>
              <ul className="mt-3 border-t border-line">
                {g.names.map((n) => (
                  <li key={n} className="border-b border-line py-2.5 text-body text-ink">
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
