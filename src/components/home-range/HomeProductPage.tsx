import Image from "next/image";
import Link from "next/link";
import { HomeProductCard } from "@/components/home-range/HomeProductCard";
import { HomeProductHighlights, HomeProductSpecs } from "@/components/home-range/HomeProductDetails";
import { LeadAcidBand } from "@/components/home-range/LeadAcidBand";
import { PremiumTeardown } from "@/components/home-range/PremiumTeardown";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { MobileQuoteBar } from "@/components/products/MobileQuoteBar";
import { ProductConnections } from "@/components/home-range/ProductConnections";
import { ProductScenes } from "@/components/products/ProductDetailParts";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { HomeProductJsonLd } from "@/components/seo/HomeProductJsonLd";
import { Button } from "@/components/system/Button";
import { HorizontalRail, RailItem } from "@/components/system/HorizontalRail";
import { ImageCarousel } from "@/components/system/ImageCarousel";
import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SectionIntro } from "@/components/system/SectionIntro";
import { VoltyPose } from "@/components/volty/VoltyPose";
import { HOME_PRODUCTS, type HomeProduct, homeFamilyOf, homeRating, productWhatsappLink } from "@/data/home-products";
import { HOME_SPEC_FOOTNOTE, homeSharedSpecGroups } from "@/lib/home-spec-groups";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

/**
 * One home-range product, at /products/[slug] (owner request, 28 Dec 2026). Same
 * layout as the business product pages, with home content and actions
 * (design.md §2a): WhatsApp and phone, no form, datasheet or price, and only home
 * products as related items. Data: src/data/home-products.ts.
 */

const PHONE = { label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF };

const spec = (p: HomeProduct, label: string) => p.specs.find(([l]) => l === label)?.[1];

function HeroVisual({ p }: { p: HomeProduct }) {
  if (!p.image) {
    return <PhotoNeeded fill subject={`${p.name} product cut-out`} size="1600 × 1600 px, white or transparent background" />;
  }
  if (p.gallery?.length) {
    return (
      <ImageCarousel
        label={`${p.name} views`}
        fit="cutout"
        priority
        sizes="(min-width: 1024px) 55vw, 100vw"
        imageClassName="px-14 pt-[9%] pb-[max(9%,3rem)]"
        images={[{ src: p.image, alt: p.alt ?? p.name }, ...p.gallery]}
      />
    );
  }
  return <Image src={p.image} alt={p.alt ?? p.name} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain p-[9%] mix-blend-multiply" />;
}

export function HomeProductPage({ p }: { p: HomeProduct }) {
  const family = homeFamilyOf(p);
  const siblings = family?.products ?? [];
  const { figure, facts } = homeRating(p);
  const model = spec(p, "Model");
  const whatsapp = productWhatsappLink(p.name);
  const related = [...siblings, ...HOME_PRODUCTS.filter((x) => !siblings.includes(x))].filter((x) => x !== p).slice(0, 6);
  const keyFacts = [
    ["Versions", p.variants?.map((v) => v.label).join(", ")],
    ["Backup", p.backup],
    ["Size", p.size && `W${p.size.w} × D${p.size.d} × H${p.size.h} mm`],
    ["Weight", spec(p, "Weight")],
    ["Warranty", spec(p, "Warranty")],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <div className="bg-canvas">
      <HomeProductJsonLd p={p} />
      <BreadcrumbJsonLd
        items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Home & small business", href: "/products/home" }, { label: p.name }]}
      />
      <MobileQuoteBar watchId="pdp-actions" title={p.name} subtitle={facts.join(" · ")} label="WhatsApp us" href={whatsapp} external />

      {/* Hero with breadcrumb */}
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
                <Link href="/products/home" className="hover:text-ink">
                  Home &amp; small business
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink-2">
                {p.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-6">
            <div className="lg:col-span-6 lg:pr-6">
              <p className="text-small text-ink-3">
                {family?.title}
                {model && ` · Model ${model}`}
              </p>
              {/* The tagline is part of the h1, so the heading says what the product is. */}
              <h1>
                <LineReveal as="span" lines={[p.name]} className="mt-3 block text-display-l text-balance text-ink [overflow-wrap:anywhere]" />{" "}
                <span className="mt-4 block text-lead text-ink-2">{p.tagline}</span>
              </h1>

              <div className="mt-8 border-t border-line pt-6">
                <p className="tabular text-stat-xl leading-none text-ink">{figure}</p>
                {facts.length > 0 && <p className="tabular mt-2 text-small text-ink-3">{facts.join(" · ")}</p>}
                {keyFacts.length > 0 && (
                  <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-small">
                    {keyFacts.map(([label, value]) => (
                      <div key={label} className="contents">
                        <dt className="text-ink-3">{label}</dt>
                        <dd className="tabular text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div id="pdp-actions" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={whatsapp} external arrow>
                  Ask on WhatsApp
                </Button>
                <Button href={PHONE.href} variant="tertiary">
                  {PHONE.label}
                </Button>
              </div>
            </div>

            <div className="order-first lg:order-none lg:col-span-6">
              <Reveal distance={32} className="relative">
                {/* VOLTY perched on the photo frame's top edge, as on the business product pages */}
                {p.image && <VoltyPose pose="sitting" displayHeight={150} className="absolute top-0 right-[8%] z-10 hidden h-[150px] -translate-y-[62%] lg:block" />}
                <div className="relative isolate flex aspect-[4/3] items-center justify-center overflow-hidden rounded-media bg-surface">
                  <HeroVisual p={p} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <HomeProductHighlights p={p} />

      {p.diagram ? <ProductConnections diagram={p.diagram} scenes={p.scenes} /> : <ProductScenes scenes={p.scenes} />}

      {/* The exploded view shows the 5 kW Premium only (CLAIMS_REVIEW.md item 26) */}
      {p.id === "5kw-premium" && (
        <section aria-labelledby="pdp-inside" className="section-tight">
          <div className="container-site">
            <SectionIntro
              title={<span id="pdp-inside">Inside the 5 kW Premium</span>}
              lead="LiFePO4 cells, a battery management system, a DC breaker and a display, in one wall-mount case."
              split
              className="mb-8 lg:mb-10"
            />
            <PremiumTeardown />
          </div>
        </section>
      )}

      <HomeProductSpecs p={p} groups={homeSharedSpecGroups(p)} footnote={HOME_SPEC_FOOTNOTE} />

      {/* Batteries only: the comparison is with a lead-acid inverter battery. The page's one dark band. */}
      {family?.id === "batteries" && <LeadAcidBand />}

      {/* Closing and related home products (never business systems, design.md §2a) */}
      <section aria-labelledby="pdp-next" className="section">
        <div className="container-site">
          <div className="flex flex-col gap-6 border-y border-line py-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 id="pdp-next" className="text-heading-2 text-ink">
                Ask us about the {p.name}
              </h2>
              <p className="mt-2 text-body text-ink-2">Tell us what you want to run and for how long. We will confirm the model and a dealer near you.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={whatsapp} external arrow>
                Ask on WhatsApp
              </Button>
              <Button href={PHONE.href} variant="tertiary">
                {PHONE.label}
              </Button>
            </div>
          </div>

          <div className="mt-16 lg:mt-20">
            <h2 className="mb-8 text-heading-2 text-ink">Related products</h2>
            <HorizontalRail label="Related products">
              {related.map((x) => (
                <RailItem key={x.id} className="w-[min(80vw,340px)] lg:w-[340px]">
                  <HomeProductCard p={x} />
                </RailItem>
              ))}
            </HorizontalRail>
          </div>
        </div>
      </section>
    </div>
  );
}
