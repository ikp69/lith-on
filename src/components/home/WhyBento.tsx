import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/system/Button";
import { VoltyPose } from "@/components/volty/VoltyPose";

/**
 * Why Lith-On (Hallmark redesign, inside design.md).
 *
 *   intro + company facts (open) | the product family on `surface` (signature)
 *                                | certifications strip
 *
 * Compacted 11 Dec 2026 (and 14 Dec: 6/6 columns, product heights capped by the
 * screen height) so the section fits one desktop screen (design.md §6):
 * the "Full stack" and "Built for Indian heat" tiles were removed because the
 * Engineering section below covers the control stack and IceBattery in full;
 * the 40+ pedigree row became a line in the company facts.
 * Imagery is genuine Lith-On hardware only (design.md §12): the catalogue
 * cut-outs, shown without containers on `surface` (§11). One entrance for the
 * section, staggered (M1). Facts from content/about.md, content/why-lith-on.md,
 * LITHON_DATA_VAULT.md §1–2 and design.md §12 (product names and capacities).
 */

const FAMILY = [
  { src: "/images/products/catalogue/lithon-50.webp", w: 845, h: 1126, name: "Lith-On-50", cap: "50 kWh", height: "clamp(130px, min(13vw, 17.5svh), 190px)" },
  { src: "/images/products/catalogue/lt215.webp", w: 947, h: 1600, name: "C&I", cap: "261 kWh", height: "clamp(145px, min(15vw, 20.2svh), 218px)" },
  { src: "/images/products/catalogue/magna-ci-260.webp", w: 709, h: 1044, name: "Lith-On 1 MWh", cap: "1 MWh", height: "clamp(160px, min(17vw, 23svh), 245px)" },
  { src: "/images/products/catalogue/max-20hc-5000.webp", w: 1048, h: 672, name: "Max-20HC-5000", cap: "5.0 MWh", height: "clamp(92px, min(9.5vw, 12.8svh), 138px)" },
];

/* Offices per owner instruction (4 Dec 2026); LITHON_DATA_VAULT.md §2 (LFP, 8,000+ cycles C&I / 6,000+ residential at 88–90% DoD). */
const GLANCE = [
  { k: "Corporate office", v: "Sector 136, Noida" },
  { k: "Registered office", v: "Ghaziabad, Uttar Pradesh" },
  { k: "Cell chemistry", v: "LiFePO4, 8,000+ cycles (C&I) / 6,000+ (residential)" },
  { k: "Leadership", v: "IIT alumni, 40+ cumulative years of engineering experience" },
];

/* The seven-certification wall (owner, 5 Dec 2026), shown as a compact strip under the product family. */
const CERTS = [
  { k: "IEC 61508", v: "Functional safety" },
  { k: "IEC 61850", v: "Grid communication" },
  { k: "IEC 62619", v: "Battery safety" },
  { k: "IEC 61439-1", v: "LV switchgear, 2020" },
  { k: "ISO 9001", v: "Quality, 2015" },
  { k: "ISO 14001", v: "Environment, 2015" },
  { k: "BIS", v: "Indian standards compliance" },
];

export function WhyBento() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-4">
      {/* Intro: open, no card */}
      <Reveal className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-6 lg:pr-4">
        <div>
          <h2 id="why-lithon-title" className="min-w-0 text-display-l text-ink [overflow-wrap:break-word]">
            Why Lith-On
          </h2>
          {/* Company at a glance: facts the stat band above and the sections below don't repeat */}
          <dl className="mt-5 border-line border-b">
            {GLANCE.map((g) => (
              <div key={g.k} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-line border-t py-2">
                <dt className="text-small text-ink-3">{g.k}</dt>
                <dd className="text-body text-ink">{g.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="text-pretty text-lead text-ink">
            Lith-On Bharat Energy is an Indian manufacturer and integrator of lithium battery packs and turnkey battery energy
            storage systems, designed in Noida and built in Ghaziabad.
          </p>
          <p className="mt-3 text-pretty text-body text-ink-2">
            Founded in 2022, we deliver safe, scalable LiFePO4 storage that helps commercial and industrial sites cut
            diesel use, manage peak demand and keep power continuous.
          </p>
          <div className="mt-5">
            <Button href="/about" variant="tertiary">
              More about Lith-On
            </Button>
          </div>
        </div>
      </Reveal>

      <div className="flex min-w-0 flex-col gap-4 lg:col-span-6 lg:gap-3">
        {/* Signature: the product family, genuine cut-outs on surface */}
        <Reveal delay={0.09} className="relative mt-16 sm:mt-20 lg:mt-0">
          {/* VOLTY perched on the frame's top edge (design.md §18); seat line ~62% down the pose */}
          <VoltyPose
            pose="sitting"
            displayHeight={140}
            className="absolute top-0 right-[6%] z-10 h-[100px] -translate-y-[62%] sm:h-[120px] lg:h-[130px]"
          />
          <figure className="rounded-media bg-surface px-6 pt-10 pb-5 sm:px-10 lg:pt-8">
            <ul className="grid grid-cols-2 items-end gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-x-4">
              {FAMILY.map((p) => (
                <li key={p.name} className="flex min-w-0 flex-col items-center">
                  <div className="relative w-full" style={{ height: p.height }}>
                    <Image
                      src={p.src}
                      alt={`${p.name} energy storage system`}
                      fill
                      sizes="(min-width: 1024px) 15vw, (min-width: 640px) 22vw, 45vw"
                      quality={80}
                      className="object-contain object-bottom"
                    />
                  </div>
                  <div className="mt-3 w-full border-line-strong border-t pt-2.5 text-center">
                    <p className="text-small text-ink">{p.name}</p>
                    <p className="tabular text-small text-ink-2">{p.cap}</p>
                  </div>
                </li>
              ))}
            </ul>
            <figcaption className="sr-only">The Lith-On product family, from a 50 kWh cabinet to a 5.0 MWh container.</figcaption>
          </figure>
        </Reveal>

        {/* Certified: outlined strip, standards set large */}
        <Reveal delay={0.18}>
          <article className="rounded-media border border-line bg-canvas px-6 py-4 sm:px-8">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <ShieldCheck aria-hidden="true" className="size-5 self-center text-lithon-blue" strokeWidth={1.5} />
              <h3 className="text-heading-3 text-ink">Certified for critical sites</h3>
              <p className="text-small text-ink-3">Seven international and Indian standards</p>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-4">
              {CERTS.map((c) => (
                <li key={c.k} className="border-line border-t py-2 lg:py-1.5">
                  <p className="tabular text-[17px] leading-snug font-[500] tracking-[-0.01em] text-ink">{c.k}</p>
                  <p className="text-label text-ink-3">{c.v}</p>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
