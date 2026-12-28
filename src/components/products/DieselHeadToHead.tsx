import Image from "next/image";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { useId } from "react";
import type { ProductDetail } from "@/data/products";
import { type DieselEquivalent, formatPower } from "@/lib/diesel-equivalent";
import { cn } from "@/lib/utils";

/** One unit in a 320 × 200 box. */
function GeneratorUnit() {
  return (
    <>
      {/* exhaust */}
      <path d="M232 46V22h14" fill="none" stroke="#646B78" strokeWidth="8" strokeLinejoin="round" />
      {/* canopy: roof edge, body, end shade */}
      <path d="M34 46h252l6 10H28z" fill="#9AA1AD" />
      <rect x="32" y="56" width="256" height="104" fill="#D1D5DB" />
      <rect x="250" y="56" width="38" height="104" fill="#BCC2CB" />
      {/* doors */}
      <g fill="none" stroke="#8B93A0" strokeWidth="1.5">
        <rect x="42" y="66" width="62" height="84" />
        <rect x="110" y="66" width="62" height="84" />
        <rect x="178" y="66" width="62" height="84" />
      </g>
      {/* louvres */}
      <path d="M52 78h42M52 86h42M52 94h42M52 102h42M52 110h42M258 72h22M258 80h22M258 88h22M258 96h22M258 104h22M258 112h22M258 120h22M258 128h22M258 136h22" stroke="#7B8390" strokeWidth="3" />
      {/* control panel and handles */}
      <rect x="190" y="78" width="38" height="26" rx="2" fill="#374151" />
      <rect x="195" y="83" width="18" height="10" fill="#C9CED6" />
      <circle cx="221" cy="88" r="3" fill="#C9CED6" />
      <path d="M164 104v14M98 118v14M232 114v14" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" />
      {/* fuel tank base and skid */}
      <rect x="26" y="160" width="268" height="16" fill="#646B78" />
      <rect x="40" y="176" width="44" height="6" fill="#374151" />
      <rect x="236" y="176" width="44" height="6" fill="#374151" />
    </>
  );
}

/** Most generators in one row of the drawing. */
const MAX_PER_ROW = 3;

/** Moves unit `i` into rows of `perRow`, with a short last row centred. */
function unitPosition(i: number, sets: number, perRow: number): string {
  const inLastRow = sets % perRow;
  const indent = inLastRow > 0 && i >= sets - inLastRow ? ((perRow - inLastRow) * 320) / 2 : 0;
  return `translate(${(i % perRow) * 320 + indent} ${Math.floor(i / perRow) * 200})`;
}

/** A typical enclosed diesel generator, drawn plainly: no maker's design, no dimensions. */
function GeneratorDrawing({ kva, sets }: { kva: number; sets: number }) {
  const id = useId();
  const perRow = Math.min(sets, MAX_PER_ROW);
  return (
    <svg viewBox={`0 0 ${perRow * 320} ${Math.ceil(sets / perRow) * 200}`} className="h-full w-full" aria-labelledby={id}>
      <title id={id}>{`Drawing of ${sets > 1 ? `${sets} typical enclosed ${kva} kVA diesel generators` : `a typical enclosed ${kva} kVA diesel generator`}`}</title>
      {Array.from({ length: sets }, (_, i) => unitPosition(i, sets, perRow)).map((position) => (
        <g key={position} transform={position}>
          <GeneratorUnit />
        </g>
      ))}
    </svg>
  );
}

/** Lith-On product on the left, the typical generator (or group) of similar power on the right. */
export function DieselHeadToHead({ product, equivalent: e, compact = false }: { product: ProductDetail; equivalent: DieselEquivalent; compact?: boolean }) {
  const stage = cn("relative isolate flex items-center justify-center overflow-hidden rounded-media bg-surface", compact ? "h-32 sm:h-44" : "h-40 sm:h-72 lg:h-80");
  const figure = cn("tabular text-ink", compact ? "text-heading-2" : "text-display-l");
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:gap-6">
        <div>
          <div className={stage}>
            {product.image ? (
              <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 600px, 50vw" className="object-contain p-4 mix-blend-multiply sm:p-6" />
            ) : (
              <PhotoNeeded fill compact={compact} subject={`${product.name} product cut-out`} />
            )}
          </div>
          <p className={cn("mt-4", figure)}>{formatPower(e.kw)}</p>
          <p className="mt-1 text-small font-[500] text-lithon-blue sm:text-body">{product.name}</p>
        </div>
        <div>
          <div className={stage}>
            <div className="h-full w-full p-4 sm:p-6">
              <GeneratorDrawing kva={e.dgKva} sets={e.sets} />
            </div>
          </div>
          <p className={cn("mt-4", figure)}>{e.sets > 1 && `${e.sets} × `}{e.dgKva} kVA</p>
          <p className="mt-1 text-small font-[500] text-ink-2 sm:text-body">{e.sets > 1 ? "Typical diesel generators" : "Typical diesel generator"}</p>
        </div>
      </div>
      <p className="mt-3 text-small text-ink-3">Not to scale. {e.sets > 1 ? "The generators are a drawing of typical units." : "The generator is a drawing of a typical unit."}</p>
    </div>
  );
}
