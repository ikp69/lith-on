import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StackedPlates } from "@/components/home-range/StackedPlates";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { HOME_SCALE_MM, type HomeProduct, homeProductPath, productWhatsappLink } from "@/data/home-products";
import { cn, lowerFirst } from "@/lib/utils";

/**
 * Building blocks for home-range products, used by the list view
 * (HomeRangeBrowser). No prices (owner,
 * 7 Dec 2026); the action is WhatsApp, pre-filled with the model.
 */

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

/**
 * `stacked`: show the main photo and every `p.gallery` image as separate plates, one under another
 * (two across on phones), instead of a carousel (owner request, 21 Dec 2026). `className` then sizes the
 * stack; each plate is square.
 * `toScale`: size the photo by the product's real height (`p.size`), so cards side by side compare honestly.
 */
export function ProductPlate({ p, sizes, className, pad = "p-5", stacked = false, toScale = false }: { p: HomeProduct; sizes: string; className?: string; pad?: string; stacked?: boolean; toScale?: boolean }) {
  if (stacked && p.image) {
    const images = [{ src: p.image, alt: p.alt ?? "" }, ...(p.gallery ?? [])];
    return <StackedPlates images={images} sizes={sizes} className={className} pad={pad} />;
  }
  if (toScale && p.image && p.size) {
    // Drawn to scale: the photo's height follows the product's real height against the tallest home product.
    const share = Math.min(1, p.size.h / HOME_SCALE_MM / (p.imageFill ?? 1));
    return (
      <div className={cn("relative overflow-hidden rounded-media bg-surface", className)}>
        <div className={cn("absolute inset-0", pad)}>
          <div className="relative h-full w-full">
            <div className="absolute inset-x-0 bottom-0" style={{ height: `${(share * 100).toFixed(1)}%` }}>
              <Image src={p.image} alt={p.alt ?? ""} fill sizes={sizes} quality={75} className="object-contain object-bottom mix-blend-multiply" />
            </div>
          </div>
        </div>
        <span className="tabular absolute top-3 left-3 text-small text-ink-3">H {p.size.h.toLocaleString("en-IN")} mm</span>
      </div>
    );
  }
  return (
    <div className={cn("relative overflow-hidden rounded-media bg-surface", className)}>
      {p.image ? (
        <Image src={p.image} alt={p.alt ?? ""} fill sizes={sizes} quality={75} className={cn("object-contain mix-blend-multiply", pad)} />
      ) : (
        <PhotoNeeded subject={p.name} fill compact />
      )}
    </div>
  );
}

/** What it runs, backup, pairing and ideal use. */
export function ProductFacts({ p }: { p: HomeProduct }) {
  return (
    <>
      {p.powers && (
        <div className="mt-5">
          <p className="text-label text-ink-3">Runs during a power cut</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {p.powers.map(([what, count]) => (
              <li key={what} className="rounded-full border border-line px-3 py-1 text-small text-ink-2">
                <span className="tabular font-[500] text-ink">{what === "Extra load" ? `+${count}` : `${count} ×`}</span> {what === "Extra load" ? "other load" : lowerFirst(what)}
              </li>
            ))}
          </ul>
          {p.backup && (
            <p className="mt-2 text-small text-ink-2">
              Backup: <span className="font-[500] text-ink">{p.backup.toLowerCase()}</span>
            </p>
          )}
        </div>
      )}
      {p.pair && <p className="mt-5 border-l-2 border-lithon-blue pl-4 text-small text-ink-2">{p.pair}</p>}
      {p.idealFor && (
        <p className="mt-4 text-small text-ink-2">
          <span className="text-ink-3">Ideal for </span>
          {lowerFirst(p.idealFor)}
        </p>
      )}
    </>
  );
}

/** Variant table, specification list and features. */
export function ProductSpecs({ p }: { p: HomeProduct }) {
  return (
    <>
      {p.variants?.some((v) => v.specs) && (
        <div className="mb-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] text-left text-small">
            <caption className="sr-only">{p.name}: variants</caption>
            <thead>
              <tr className="border-b border-line text-ink-3">
                <th scope="col" className="py-2 pr-4 font-[500]">
                  Variant
                </th>
                {p.variants[0].specs?.map(([label]) => (
                  <th key={label} scope="col" className="py-2 pr-4 font-[500]">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.variants.map((v) => (
                <tr key={v.label} className="border-b border-line">
                  <th scope="row" className="py-2 pr-4 font-[500] text-ink">
                    {v.label}
                  </th>
                  {v.specs?.map(([label, value]) => (
                    <td key={label} className="tabular py-2 pr-4 text-ink-2">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <dl className="text-small">
        {p.specs.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[minmax(0,11rem)_1fr] gap-x-4 border-b border-line py-2 last:border-b-0">
            <dt className="text-ink-3">{label}</dt>
            <dd className="tabular text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-small text-ink-2 marker:text-ink-3">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </>
  );
}

export function WhatsAppProductLink({ p, className }: { p: HomeProduct; className?: string }) {
  return (
    <a href={productWhatsappLink(p.name)} target="_blank" rel="noopener noreferrer" className={cn("group inline-flex min-h-11 items-center gap-2 text-small font-[500] text-lithon-blue", focusRing, className)}>
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="underline-offset-4 group-hover:underline">Ask about the {p.name} on WhatsApp</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** List view: photo beside the facts, full specifications in a native disclosure. */
export function ProductListEntry({ p }: { p: HomeProduct }) {
  return (
    <article id={p.id} aria-labelledby={`${p.id}-name`} className="scroll-mt-36 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-8">
      <ProductPlate stacked p={p} sizes="(min-width: 640px) 208px, 100vw" className="mb-6 w-full self-start sm:mb-0" />
      {/* From 640px the text stays in view beside the photo column until its last photo scrolls past. The offset
          clears the header and the sticky toolbar with room to spare: the toolbar wraps to two rows below 1024px
          (top-60), one row from 1024px (top-44, as the family header). Opening the specifications releases it,
          so a tall open panel can always be read to its end. */}
      <div className="min-w-0 sm:sticky sm:top-60 sm:self-start sm:has-[details[open]]:static lg:top-44">
        <h3 id={`${p.id}-name`} className="text-heading-3 text-ink">
          <Link href={homeProductPath(p)} className={cn("rounded-sm hover:text-lithon-blue", focusRing)}>
            {p.name}
          </Link>
        </h3>
        <p className="tabular mt-1 text-small text-ink-3">{p.tags.join(" · ")}</p>
        {p.variants && (
          <p className="mt-3 text-small text-ink-2">
            <span className="text-ink-3">Available as </span>
            {p.variants.map((v) => v.label).join(", ")}
          </p>
        )}
        <ProductFacts p={p} />
        <details className="group mt-5 border-t border-line">
          <summary className={cn("flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-small font-[500] text-ink [&::-webkit-details-marker]:hidden", focusRing)}>
            Specifications and features
            <ChevronDown className="h-4 w-4 text-ink-3 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
          </summary>
          <div className="pb-2">
            <ProductSpecs p={p} />
          </div>
        </details>
        <div className="mt-3 flex flex-wrap items-center gap-x-6">
          <Link href={homeProductPath(p)} className={cn("group inline-flex min-h-11 items-center gap-2 text-small font-[500] text-lithon-blue", focusRing)}>
            View product<span className="sr-only">: {p.name}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </Link>
          <WhatsAppProductLink p={p} />
        </div>
      </div>
    </article>
  );
}
