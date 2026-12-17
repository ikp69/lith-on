import { WhyExpandingBento } from "./WhyExpandingBento";

/**
 * HOME-02b Why Lith-On: the company introduction and the reasons buyers
 * choose it, with a tab for each audience, each an expanding bento
 * (WhyExpandingBento, approved 17 Dec 2026). Sits after the stat band, so it
 * repeats none of its figures. Copy from content/about.md,
 * content/why-lith-on.md and LITHON_DATA_VAULT.md §1–2.
 */
export function HomeAbout() {
  return (
    <section aria-labelledby="why-lithon-title" data-ground-v2="mist" className="section bg-canvas">
      <div className="container-site">
        <WhyExpandingBento />
      </div>
    </section>
  );
}
