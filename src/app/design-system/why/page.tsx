import type { Metadata } from "next";
import { WhyExpandingBento } from "@/components/home/WhyExpandingBento";
import { WhyLithOnTabs } from "@/components/home/WhyLithOnTabs";

/**
 * Internal: the proposed two-tab "Why Lith-On" section on its own, as it would
 * sit on the homepage, so /design-system#WhyTabs can show it in phone frames.
 * `?tab=home` opens on the home tab; `?v=bento` shows the expanding-bento proposal.
 * Not linked, not indexed.
 */
export const metadata: Metadata = {
  title: "Why Lith-On tabs preview (internal)",
  robots: { index: false, follow: false },
};

export default async function WhyTabsPreviewPage({ searchParams }: { searchParams: Promise<{ tab?: string; v?: string }> }) {
  const { tab, v } = await searchParams;
  const initial = tab === "home" ? "home" : "business";
  return (
    <>
      <h1 className="sr-only">Why Lith-On tabs preview</h1>
      <section aria-labelledby="why-lithon-title" className="section bg-canvas">
        <div className="container-site">
          {v === "bento" ? <WhyExpandingBento initial={initial} /> : <WhyLithOnTabs initial={initial} />}
        </div>
      </section>
    </>
  );
}
