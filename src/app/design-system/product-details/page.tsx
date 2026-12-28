import type { Metadata } from "next";
import Link from "next/link";
import { HomeProductHighlights, HomeProductSpecs } from "@/components/home-range/HomeProductDetails";
import { HOME_PRODUCTS, homeProductBySlug, homeProductPath } from "@/data/home-products";
import { HOME_SPEC_FOOTNOTE, homeSharedSpecGroups } from "@/lib/home-spec-groups";

/**
 * Internal: the highlights and specifications for the home product pages,
 * for any product (`?p=<slug>`). Not linked from the site, not indexed.
 */
export const metadata: Metadata = {
  title: "Home product details preview (internal)",
  robots: { index: false, follow: false },
};

const previewHref = (slug: string) => `/design-system/product-details?p=${slug}`;

export default async function ProductDetailsPreviewPage({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const { p: slug } = await searchParams;
  const p = homeProductBySlug(slug ?? "hybrid-solar-inverter-ip54") ?? HOME_PRODUCTS[0];
  return (
    <>
      <div className="container-site py-8">
        <h1 className="text-heading-3 text-ink">Preview: {p.name}</h1>
        <nav aria-label="Preview another product" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-small">
          {HOME_PRODUCTS.map((x) => (
            <Link key={x.id} href={previewHref(x.slug)} aria-current={x === p ? "page" : undefined} className="text-lithon-blue underline-offset-4 hover:underline aria-[current]:text-ink aria-[current]:underline">
              {x.name}
            </Link>
          ))}
          <Link href={homeProductPath(p)} className="font-[500] text-lithon-blue underline-offset-4 hover:underline">
            Open the live page →
          </Link>
        </nav>
      </div>
      <HomeProductHighlights p={p} />
      <HomeProductSpecs p={p} groups={homeSharedSpecGroups(p)} footnote={HOME_SPEC_FOOTNOTE} modelHref={(x) => `${previewHref(x.slug)}#specifications`} />
    </>
  );
}
