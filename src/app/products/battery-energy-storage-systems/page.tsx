import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LineReveal } from "@/components/motion/LineReveal";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ProductCompareTable } from "@/components/products/ProductCompareTable";
import { ProductsLineup } from "@/components/products/ProductsLineup";
import { Button } from "@/components/system/Button";
import { ClosingCTA } from "@/components/system/ClosingCTA";
import { SectionIntro } from "@/components/system/SectionIntro";
import { PRODUCTS_DATA } from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export const metadata: Metadata = pageMetadata({
  path: "/products/battery-energy-storage-systems",
  title: "Battery Energy Storage Systems (BESS) for Business | Lith-On",
  description:
    "Compare battery energy storage systems from 10 kWh rack modules to 10 MWh containers for business and utilities, assembled and tested in Ghaziabad.",
});

const CATALOGUE_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Lith-On battery energy storage systems",
  itemListElement: PRODUCTS_DATA.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE_URL}/products/${p.slug}` })),
};

/**
 * /products/battery-energy-storage-systems: the business and utility
 * catalogue (design.md, "Two audiences"). Product hero with the catalogue
 * lineup (PRD-01), filterable catalogue (PRD-02/03), comparison table and a
 * split closing (PRD-04). /products is the hub that points here and to
 * /products/home. Product detail pages stay flat at /products/[slug].
 */
export default function BessCataloguePage() {
  return (
    <div className="bg-canvas">
      <BreadcrumbJsonLd items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Battery energy storage systems" }]} />
      <JsonLd data={CATALOGUE_LD} />
      {/* PRD-01 Hero */}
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
              <li aria-current="page" className="text-ink-2">
                Battery energy storage systems
              </li>
            </ol>
          </nav>
          <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-6">
            <LineReveal as="h1" lines={["Battery energy storage", "from 10 kWh to 10 MWh"]} className="text-display-l text-ink lg:col-span-7" />
            <div className="lg:col-span-5">
              <p className="text-lead text-ink-2">
                {PRODUCTS_DATA.length} systems, from rack modules to 40-ft containers, assembled and tested at our 20,000 sq. ft. plant in Ghaziabad.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="/contact?type=assessment" arrow>
                  Request sizing
                </Button>
                <Button href="/resources" variant="tertiary">
                  Download the catalogue
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-16">
            <ProductsLineup />
          </div>
        </div>
      </section>

      {/* PRD-02 Catalogue */}
      <section id="catalog-grid" aria-labelledby="catalogue-title" className="section-tight scroll-mt-24">
        <div className="container-site">
          <SectionIntro
            title={<span id="catalogue-title">All systems</span>}
            lead="Commercial, industrial and utility systems. Filter by where the system is used; each card opens full specifications."
            split
            className="mb-8 lg:mb-10"
          />
          <ProductCatalog />
          {/* One-line cross-link to the home range (design.md: no mixed grids) */}
          <p className="mt-10 border-t border-line pt-5 text-small text-ink-2">
            Looking for power backup for a home or shop?{" "}
            <Link
              href="/products/home"
              className="group inline-flex items-center gap-1.5 font-[500] text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
            >
              See the home range
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="compare-title" className="section ground-pattern pattern-grid pattern-fade">
        <div className="container-site">
          <SectionIntro title={<span id="compare-title">Compare at a glance</span>} lead="Capacity, power and enclosure for every system, side by side." split className="mb-8 lg:mb-10" />
          <ProductCompareTable />
        </div>
      </section>

      {/* PRD-04 Closing */}
      <ClosingCTA
        variant="split"
        title={["Need a custom pack or configuration?"]}
        lead="Our Noida engineers size systems and battery packs to your load profile, from a single cabinet to a multi-container site."
        primary={{ label: "Talk to an engineer", href: "/contact?type=assessment" }}
        secondary={{ label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF }}
        image={{
          slides: [
            { src: "/images/deck/container-field.webp", alt: "Three white Lith-On containerised storage units on a grass field under a blue sky" },
            { src: "/images/vivek/products/max-20hc-solar-wind-sunset.webp", alt: "A Lith-On 20-foot storage container among solar panels and wind turbines at sunset" },
            { src: "/images/vivek/banners/solutions-container-warehouse-dusk.webp", alt: "A Lith-On storage container outside a warehouse at dusk" },
          ],
        }}
      />
    </div>
  );
}
