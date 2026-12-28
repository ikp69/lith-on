import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { type HomeProduct, homeFamilyOf, homeProductPath, homeRating } from "@/data/home-products";

/**
 * Home-range card, styled like the business catalogue card (ProductCard, owner request 21 Dec 2026):
 * the product on a light stage, the rating as the headline figure, name, facts, two rows and one link.
 * The whole card links to the product's page (owner request, 28 Dec 2026).
 */
export function HomeProductCard({ p }: { p: HomeProduct }) {
  const { figure, facts } = homeRating(p);
  const rows: [string, string][] = [];
  if (p.backup) {
    rows.push(["Backup", p.backup]);
  }
  if (p.size) {
    rows.push(["Size", `W${p.size.w} × D${p.size.d} × H${p.size.h} mm`]);
  }
  return (
    <Link
      href={homeProductPath(p)}
      className="group flex h-full w-full flex-col rounded-media focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue"
    >
      <span className="relative isolate flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-media bg-surface">
        {p.image ? (
          // The hover zoom sits on the image itself: a transformed wrapper would isolate it, and
          // mix-blend-multiply would then show the photo's white background instead of the grey stage.
          <span className="relative block h-[72%] w-[80%]">
            <Image
              src={p.image}
              alt={p.alt ?? ""}
              fill
              sizes="(min-width: 1280px) 320px, (min-width: 768px) 36vw, 72vw"
              quality={75}
              className="object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </span>
        ) : (
          <PhotoNeeded subject={p.name} fill compact />
        )}
        <span className="absolute top-4 left-4 rounded-full bg-white px-2.5 py-1 text-[12px] text-ink-2">{homeFamilyOf(p)?.chip}</span>
      </span>
      <span className="mt-5 flex flex-1 flex-col">
        <span className="tabular block text-stat-l leading-none text-ink">{figure}</span>
        <span className="mt-3 block text-heading-3 text-ink group-hover:text-lithon-blue">{p.name}</span>
        {facts.length > 0 && <span className="tabular mt-1 block text-small text-ink-2">{facts.join(" · ")}</span>}
        {rows.length > 0 && (
          <span className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-line pt-4 text-small">
            {rows.map(([k, v]) => (
              <span key={k} className="contents">
                <span className="text-ink-3">{k}</span>
                <span className="tabular text-ink">{v}</span>
              </span>
            ))}
          </span>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-small font-[500] text-lithon-blue">
          View product
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
