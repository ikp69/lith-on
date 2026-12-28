import { ArrowRight, ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeckBlock } from "@/data/deck-content";
import { HomeProductPage } from "@/components/home-range/HomeProductPage";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ProductAssistantDrawer } from "@/components/products/ProductAssistantDrawer";
import { DieselComparison } from "@/components/products/DieselComparison";
import { MobileQuoteBar } from "@/components/products/MobileQuoteBar";
import { ProductCard } from "@/components/products/ProductCard";
import { DocumentRequest } from "@/components/resources/DocumentRequest";
import { ProductJsonLd } from "@/components/seo/ProductJsonLd";
import { Button } from "@/components/system/Button";
import { HorizontalRail, RailItem } from "@/components/system/HorizontalRail";
import { HotspotFigure } from "@/components/system/HotspotFigure";
import { ImageCarousel } from "@/components/system/ImageCarousel";
import { SectionIntro } from "@/components/system/SectionIntro";
import { VoltyPose } from "@/components/volty/VoltyPose";
import { type SpecGroup, SpecSheet } from "@/components/system/SpecSheet";
import { HOME_PRODUCTS, homeProductBySlug, homeProductPath } from "@/data/home-products";
import { hotspotsFor } from "@/data/product-hotspots";
import { PRODUCTS_DATA, type ProductDetail } from "@/data/products";
import { splitCapacity } from "@/lib/capacity";
import { datasheetFor } from "@/lib/documents";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Values that mean "not published": rows with these are hidden from the datasheet. */
const UNPUBLISHED = ["Contact us for details", "—", ""];
const known = (v: string) => !UNPUBLISHED.includes(v.trim());

const LFP_CELL_VOLTS = 3.2;
const num = (n: number, digits = 1) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: digits }).format(n);
const energy = (kwh: number) => (kwh >= 1000 ? `${num(kwh / 1000, 2)} MWh` : `${num(kwh, kwh < 100 ? 2 : 1)} kWh`);

/** "240 cells × 3.2 V = 768 V", "768 V × 280 Ah = 215 kWh", … from the catalogue's pack build. */
function packSteps(build: ProductDetail["packBuild"]): string[] {
  if (!build) {
    return [];
  }
  const volts = build.volts ?? (build.series ?? 0) * LFP_CELL_VOLTS;
  if (volts <= 0) {
    return [];
  }
  const kwh = (volts * build.ah) / 1000;
  const steps = build.series ? [`${build.series} cells × ${LFP_CELL_VOLTS} V = ${num(volts)} V`] : [];
  steps.push(`${num(volts)} V × ${build.ah} Ah = ${energy(kwh)}${build.units ? " per cabinet" : ""}`);
  if (build.units) {
    steps.push(`× ${build.units} cabinets = ${energy(kwh * build.units)}`);
  }
  return steps;
}

export function generateStaticParams() {
  return [...PRODUCTS_DATA, ...HOME_PRODUCTS].map((product) => ({ slug: product.slug }));
}

/* Where each system fits on a campus: universities deck p.4 (src/data/deck-content: prod-where-it-fits). */
const WHERE_IT_FITS = new Map((getDeckBlock("prod-where-it-fits").points ?? []).map((pt) => [pt.href?.replace("/products/", "") ?? "", pt.text]));

/** Meta description within 160 characters; long taglines fall back to a shorter form. */
function describe(product: { tagline: string; name: string; capacity: string; powerRating: string }): string {
  const full = `${product.tagline}. Capacity ${product.capacity}, power ${product.powerRating}. Assembled and tested by Lith-On in Ghaziabad.`;
  return full.length <= 160 ? full : `${product.name}: ${product.capacity}, ${product.powerRating}. Assembled and tested by Lith-On in Ghaziabad.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);
  if (!product) {
    const home = homeProductBySlug(slug);
    return home
      ? pageMetadata({
          path: homeProductPath(home),
          title: `${home.name}: Specs | Lith-On`,
          description: `${home.tagline}. ${home.tags.join(", ")}. See specifications, size and features.`,
        })
      : {};
  }
  return pageMetadata({
    path: `/products/${product.slug}`,
    title: `${product.name}: Specs and Datasheet | Lith-On`,
    description: describe(product),
  });
}

function SpecGroups(product: ProductDetail): SpecGroup[] {
  const all: SpecGroup[] = [
    {
      title: "Electrical",
      rows: [
        ["Capacity", product.capacity],
        ["Power", product.powerRating],
        ["AC voltage", product.acVoltage],
        ["DC voltage / configuration", product.dcVoltage],
        ["Efficiency", product.efficiency],
        ["Grid-to-battery cutover", product.switchoverTime],
      ],
    },
    {
      title: "Battery",
      rows: [
        ["Chemistry", product.chemistry],
        ["Cycle life", product.cycleLife],
        ["Scalability", product.scalability],
      ],
    },
    {
      title: "Thermal",
      rows: [
        ["Cooling", product.coolingMethod],
        ["Thermal protection", product.thermalTech],
        ["Operating temperature", product.operatingTemp],
      ],
    },
    {
      title: "Mechanical",
      rows: [
        ["Enclosure", product.enclosureRating],
        ["Format", product.formFactor],
        ["Dimensions", product.dimensions],
        ["Weight", product.weight],
      ],
    },
    {
      title: "Standards and warranty",
      rows: [
        ["Standards", product.certifications.join(", ")],
        ["Warranty", product.warranty],
      ],
    },
  ];
  return all
    .map((g) => ({ ...g, rows: g.rows.filter(([, v]) => known(v)) }))
    .filter((g) => g.rows.length > 0);
}

/** Business systems render here; home-range products (same flat URLs, design.md §2a) render HomeProductPage. */
export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const home = homeProductBySlug(slug);
  if (home) {
    return <HomeProductPage p={home} />;
  }
  const product = PRODUCTS_DATA.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const { main, note } = splitCapacity(product.capacity);
  const build = packSteps(product.packBuild);
  const groups = SpecGroups(product);
  const fit = WHERE_IT_FITS.get(product.slug);
  const hiddenRows = [product.acVoltage, product.efficiency, product.switchoverTime, product.cycleLife, product.thermalTech].some((v) => !known(v));
  const datasheet = datasheetFor(product.slug);
  const datasheetAction = datasheet ? (
    <DocumentRequest doc={datasheet}>{datasheet.file ? "Download the datasheet" : "Get the datasheet"}</DocumentRequest>
  ) : null;
  const quoteHref = `/contact?type=assessment&product=${product.slug}`;
  const hotspots = hotspotsFor(product);
  const related = [...PRODUCTS_DATA.filter((p) => p.id !== product.id && p.category === product.category), ...PRODUCTS_DATA.filter((p) => p.id !== product.id && p.category !== product.category)].slice(0, 6);

  let heroVisual = <PhotoNeeded fill subject={`${product.name} product cut-out`} size="1600 × 1600 px, white or transparent background" />;
  if (product.image && product.gallery?.length) {
    heroVisual = (
      <ImageCarousel
        label={`${product.name} views`}
        fit="cutout"
        priority
        sizes="(min-width: 1024px) 55vw, 100vw"
        imageClassName="p-[11%] pb-[15%]"
        images={[product.image, ...product.gallery].map((src, i) => ({ src, alt: `${product.name}, view ${i + 1}` }))}
      />
    );
  } else if (product.image) {
    heroVisual = (
      <Image
        src={product.image}
        alt={`${product.name}`}
        width={900}
        height={900}
        priority
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="h-[78%] w-auto max-w-[86%] object-contain mix-blend-multiply"
      />
    );
  }

  return (
    <div className="bg-canvas">
      <ProductJsonLd product={product} />
      {product.faqs.length > 0 && <FaqJsonLd faqs={product.faqs} />}
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Battery energy storage systems", href: "/products/battery-energy-storage-systems" },
          { label: product.name },
        ]}
      />
      <MobileQuoteBar watchId="pdp-actions" title={product.name} subtitle={main} href={quoteHref} />

      {/* PDP-01/02 Buying hero with breadcrumb */}
      <section className="pt-8 pb-16 lg:pt-10 lg:pb-24">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="text-small text-ink-3">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="hover:text-ink">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products/battery-energy-storage-systems" className="hover:text-ink">
                  Battery energy storage systems
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink-2">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-6">
            <div className="lg:col-span-6 lg:pr-6">
              <p className="text-small text-ink-3">
                {product.category} · Model {product.modelCode}
              </p>
              {/* The tagline is part of the h1, so the heading says what the product is. */}
              <h1>
                <LineReveal as="span" lines={[product.name]} className="mt-3 block text-display-l text-balance text-ink [overflow-wrap:anywhere]" />{" "}
                <span className="mt-4 block text-lead text-ink-2">{product.tagline}</span>
              </h1>

              <div className="mt-8 border-t border-line pt-6">
                <p className="tabular text-stat-xl leading-none text-ink">{main}</p>
                {note && <p className="mt-2 text-small text-ink-3">{note}</p>}
                {build.length > 0 && (
                  <p className="mt-3 text-small text-ink-3">
                    <span className="font-[500] text-ink-2">How it adds up: </span>
                    {build.map((s, i) => (
                      <span key={s} className="tabular">
                        {i > 0 && <span aria-hidden="true"> · </span>}
                        <span className="whitespace-nowrap">{s}</span>
                        {i < build.length - 1 && <span className="sr-only">,</span>}
                      </span>
                    ))}
                  </p>
                )}
                <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-small">
                  <dt className="text-ink-3">Power</dt>
                  <dd className="tabular text-ink">{product.powerRating}</dd>
                  <dt className="text-ink-3">Enclosure</dt>
                  <dd className="text-ink">{product.enclosureRating}</dd>
                  <dt className="text-ink-3">Cooling</dt>
                  <dd className="text-ink">{product.coolingMethod}</dd>
                </dl>
              </div>

              <div id="pdp-actions" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={quoteHref} arrow>
                  Request a quote
                </Button>
                {datasheetAction}
              </div>
            </div>

            <div className="order-first lg:order-none lg:col-span-6">
              <Reveal distance={32} className="relative">
                {/* VOLTY perched on the photo frame's top edge (seat line ~62% down the pose); illustration, not product imagery */}
                {product.image && (
                  <VoltyPose pose="sitting" displayHeight={150} className="absolute top-0 right-[8%] z-10 hidden h-[150px] -translate-y-[62%] lg:block" />
                )}
                <div className="relative isolate flex aspect-[4/3] items-center justify-center overflow-hidden rounded-media bg-surface">
                  {heroVisual}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights and applications */}
      <section aria-labelledby="pdp-highlights" className="section-tight bg-canvas-warm">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <h2 id="pdp-highlights" className="text-heading-2 text-ink">
              Highlights
            </h2>
            <p className="mt-4 max-w-2xl text-body text-ink-2">{product.overview}</p>
            <ul className="mt-8 border-t border-line">
              {product.keyFeatures.map((f) => (
                <li key={f} className="border-b border-line py-4 text-body text-ink">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-heading-3 text-ink">Used for</h2>
            <ul className="mt-4 space-y-2 text-body text-ink-2">
              {product.applications.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="mt-6 text-small text-ink-3">{product.typicalUser}</p>
            {fit && (
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-heading-3 text-ink">Where it fits on a campus</h3>
                <p className="mt-2 text-body text-ink-2">{fit}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* In place: rendered scenes of the product (owner approval, 19 Dec 2026). Never captioned as a named site. */}
      {product.scenes && product.scenes.length > 0 && (
        <section aria-labelledby="pdp-in-place" className="section-tight">
          <div className="container-site">
            <h2 id="pdp-in-place" className="mb-8 text-heading-2 text-ink">
              In place
            </h2>
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-media bg-surface">
                {product.scenes.length > 1 ? (
                  <ImageCarousel label={`${product.name} in place`} images={product.scenes} sizes="(min-width: 1280px) 1200px, 100vw" />
                ) : (
                  <Image src={product.scenes[0].src} alt={product.scenes[0].alt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
                )}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* PDP Closer look: the real photo annotated (Phase 1 signature). Only products whose markers were placed on their own photo. */}
      {hotspots && (
        <section aria-labelledby="pdp-closer" className="section-tight">
          <div className="container-site">
            <SectionIntro
              title={<span id="pdp-closer">A closer look</span>}
              lead="Select a number to see what that part of the system does."
              className="mb-8 lg:mb-10"
            />
            <HotspotFigure cutout image={hotspots.image} points={hotspots.points} caption={`${product.name} (${product.modelCode})`} />
          </div>
        </section>
      )}

      {/* PDP-03 Configuration */}
      {product.standardConfigurations.length > 0 && (
        <section aria-labelledby="pdp-config" className="section-tight">
          <div className="container-site">
            <SectionIntro title={<span id="pdp-config">Configuration</span>} className="mb-8 lg:mb-10" />
            <div className="grid gap-10 md:grid-cols-2 md:gap-6">
              <div>
                <h3 className="text-small font-[500] text-ink-3">Included</h3>
                <ul className="mt-3 border-t border-line">
                  {product.standardConfigurations.map((c) => (
                    <li key={c} className="border-b border-line py-3.5 text-body text-ink">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              {product.optionalConfigurations.length > 0 && (
                <div>
                  <h3 className="text-small font-[500] text-ink-3">Optional</h3>
                  <ul className="mt-3 border-t border-line">
                    {product.optionalConfigurations.map((c) => (
                      <li key={c} className="border-b border-line py-3.5 text-body text-ink-2">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* PDP-05 Datasheet */}
      <section id="specifications" aria-labelledby="pdp-specs" className="section-tight scroll-mt-24 bg-surface ground-pattern pattern-grid pattern-fade">
        <div className="container-site">
          <SpecSheet
            headingId="pdp-specs"
            heading="Specifications"
            productName={product.name}
            groups={groups}
            models={PRODUCTS_DATA.map((p) => ({ slug: p.slug, name: p.name }))}
            currentSlug={product.slug}
            action={
              datasheetAction
            }
            footnote={hiddenRows ? "Other specifications are available on request." : undefined}
          />
        </div>
      </section>

      {/* One typical diesel generator of similar size (owner approval, 26 Dec 2026). Nothing shows where there is no fair match. */}
      <DieselComparison product={product} />

      {/* PDP-04 Cutaway link: the whole container on a light stage, one link */}
      <section aria-labelledby="pdp-inside" className="pb-16 lg:pb-24">
        <div className="container-site">
          <Link
            href="/technology#cutaway"
            className="group grid items-center gap-6 rounded-media focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lithon-blue lg:grid-cols-12"
          >
            <span className="relative isolate block rounded-media bg-surface px-5 py-8 sm:px-10 sm:py-10 lg:col-span-7">
              <Image
                src="/images/products/container-cutaway-clean.webp"
                alt=""
                width={2349}
                height={1040}
                sizes="(min-width: 1280px) 680px, (min-width: 1024px) 52vw, 90vw"
                className="h-auto w-full mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </span>
            <span className="block lg:col-span-4 lg:col-start-9">
              <h2 id="pdp-inside" className="text-heading-2 text-ink">
                See inside a Lith-On system
              </h2>
              <span className="mt-3 block text-body text-ink-2">Cells, battery management, power conversion and the IceBattery® shield, and what each part does.</span>
              <span className="mt-5 inline-flex items-center gap-2 text-small font-[500] text-lithon-blue">
                Explore the cutaway
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </span>
              <span className="mt-5 block text-small text-ink-3">Illustrative render of a container system.</span>
            </span>
          </Link>
        </div>
      </section>

      {/* PDP-06 FAQ */}
      {product.faqs.length > 0 && (
        <section aria-labelledby="pdp-faq" className="section-tight bg-canvas-warm">
          <div className="container-site">
            <SectionIntro title={<span id="pdp-faq">Questions</span>} className="mb-8 lg:mb-10" />
            <div className="grid gap-x-10 md:grid-cols-2">
              {product.faqs.map((f) => (
                <details key={f.question} className="group border-t border-line py-4 last:border-b md:[&:nth-last-child(2)]:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-4 text-body font-[500] text-ink [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-ink-3 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-small text-ink-2">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PDP-07 Closing + related */}
      <section aria-labelledby="pdp-next" className="section">
        <div className="container-site">
          <div className="flex flex-col gap-6 border-y border-line py-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 id="pdp-next" className="text-heading-2 text-ink">
                Talk to an engineer about the {product.name}
              </h2>
              <p className="mt-2 text-body text-ink-2">We size the system to your load profile and send a quotation.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={quoteHref} arrow>
                Request a quote
              </Button>
              <ProductAssistantDrawer preselectedProduct={product.name} triggerLabel="Sizing assistant" />
            </div>
          </div>

          <div className="mt-16 lg:mt-20">
            <h2 className="mb-8 text-heading-2 text-ink">Related products</h2>
            <HorizontalRail label="Related products">
              {related.map((p) => (
                <RailItem key={p.id} className="w-[min(80vw,340px)] lg:w-[340px]">
                  <ProductCard product={p} />
                </RailItem>
              ))}
            </HorizontalRail>
          </div>
        </div>
      </section>
    </div>
  );
}
