import { PhotoNeeded } from "@/components/system/PhotoNeeded";
import { SampleContent } from "@/components/system/SampleContent";
import { SectionIntro } from "@/components/system/SectionIntro";
import { VIDEO_TESTIMONIALS } from "@/data/demo-content";

/**
 * Customer and partner videos (11 Dec 2026, after microtek.in's "Smiles &
 * Stories"). Native swipe row on phones, three columns from `sm`. No videos
 * exist yet, so each slot is a visible "Video needed" placeholder and the
 * section is tagged SampleContent (src/data/demo-content.ts). When videos
 * arrive, replace each slot with a poster image that opens the video in a
 * dialog (captions required, AGENTS.md).
 */
export function VideoTestimonials() {
  return (
    <section aria-labelledby="video-stories-title" className="section-tight bg-canvas-warm">
      <div className="container-site">
        <SectionIntro title={<span id="video-stories-title">On camera</span>} lead="Customers, partners and our commissioning team, in their own words." split />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {VIDEO_TESTIMONIALS.map((v) => (
            <li key={v.id} className="w-[78vw] shrink-0 snap-start sm:w-auto">
              <PhotoNeeded kind="video" subject={v.title} size="1920 × 1080 px, with captions" ratio="16/9" />
              <p className="mt-4 text-body font-[500] text-ink">{v.title}</p>
              <p className="mt-1 text-small text-ink-2">{v.who}</p>
            </li>
          ))}
        </ul>
        <SampleContent needed="customer and partner videos, with the names and sites they may show" className="mt-8" />
      </div>
    </section>
  );
}
