import { ArrowUpRight } from "lucide-react";
import { mapsLink, OFFICES } from "@/data/offices";
import { cn } from "@/lib/utils";

/**
 * Footer offices band v2 (proposed 18 Dec 2026, /design-system#Offices).
 * Typographic ruled cells, no icon wells: the city as the line to scan, the
 * site's role under it, then the address. Each cell is one link to Google
 * Maps; the corner arrow nudges and turns blue on hover and focus.
 * `className` takes the footer's ruled frame.
 */
export function FooterOffices({ className }: { className?: string }) {
  return (
    <ul aria-label="Our offices" className={cn("grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-12", className)}>
      {OFFICES.map((o, i) => (
        <li key={o.id} className={cn("flex lg:col-span-4", i === 2 && "sm:col-span-2 lg:col-span-4")}>
          <a
            href={mapsLink(o)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group relative flex w-full flex-col bg-canvas p-5 pr-12 transition-colors hover:bg-surface sm:p-6 sm:pr-14",
              i === 0 && "lg:pl-8",
              "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lithon-blue"
            )}
          >
            <span className="text-body font-[500] text-ink">{o.city}</span>
            <span className="text-small text-ink-3">{o.title}</span>
            <address className="mt-3 text-small text-ink-2 not-italic">
              {o.lines[0]}
              <br />
              {o.lines[1]}
            </address>
            <ArrowUpRight
              className="absolute top-5 right-5 size-4 text-ink-3 transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lithon-blue group-focus-visible:text-lithon-blue sm:top-6 sm:right-6"
              aria-hidden="true"
            />
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
