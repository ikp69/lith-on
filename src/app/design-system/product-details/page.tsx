import type { Metadata } from "next";
import Link from "next/link";
import { HomeProductHighlights, HomeProductSpecs } from "@/components/home-range/HomeProductDetails";
import { ProductConnections } from "@/components/home-range/ProductConnections";
import { ProductScenes } from "@/components/products/ProductDetailParts";
import { BusinessProductHighlights, BusinessProductSpecs } from "@/components/products/BusinessProductDetails";
import { HOME_PRODUCTS, homeProductBySlug, homeProductPath } from "@/data/home-products";
import { PRODUCTS_DATA } from "@/data/products";
import { HOME_SPEC_FOOTNOTE, homeSharedSpecGroups } from "@/lib/home-spec-groups";

/**
 * Internal: the highlights and specifications for the product pages,
 * for any home or business product (`?p=<slug>`). Not linked from the site, not indexed.
 */
export const metadata: Metadata = {
  title: "Product details preview (internal)",
  robots: { index: false, follow: false },
};

const previewHref = (slug: string) => `/design-system/product-details?p=${slug}`;

export default async function ProductDetailsPreviewPage({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const { p: slug } = await searchParams;
  const business = PRODUCTS_DATA.find((x) => x.slug === slug);
  const p = homeProductBySlug(slug ?? "hybrid-solar-inverter-ip54") ?? HOME_PRODUCTS[0];
  const current = business ?? p;
  return (
    <>
      <div className="container-site py-8">
        <h1 className="text-heading-3 text-ink">Preview: {current.name}</h1>
        <nav aria-label="Preview another product" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-small">
          {[...HOME_PRODUCTS, ...PRODUCTS_DATA].map((x) => (
            <Link key={x.id} href={previewHref(x.slug)} aria-current={x === current ? "page" : undefined} className="text-lithon-blue underline-offset-4 hover:underline aria-[current]:text-ink aria-[current]:underline">
              {x.name}
            </Link>
          ))}
          <Link href={business ? `/products/${business.slug}` : homeProductPath(p)} className="font-[500] text-lithon-blue underline-offset-4 hover:underline">
            Open the live page →
          </Link>
        </nav>
      </div>
      {business ? (
        <>
          <BusinessProductHighlights product={business} />
          <BusinessProductSpecs product={business} modelHref={previewHref} />
        </>
      ) : (
        <>
          <HomeProductHighlights p={p} />
          {p.diagram ? <ProductConnections diagram={p.diagram} scenes={p.scenes} /> : <ProductScenes scenes={p.scenes} />}
          <HomeProductSpecs p={p} groups={homeSharedSpecGroups(p)} footnote={HOME_SPEC_FOOTNOTE} modelHref={(x) => `${previewHref(x.slug)}#specifications`} />
        </>
      )}
    </>
  );
}
