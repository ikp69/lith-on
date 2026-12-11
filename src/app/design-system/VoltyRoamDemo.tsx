// VOLTY is live on every page (VoltyCompanion in the root layout), so this block only documents him.
const BEHAVIOUR = [
  ["Arrives", "Plays the sky-landing clip once at the bottom-right of the screen, then crossfades into his hands-on-hips stance loop."],
  ["Homepage", "On the desktop hero he dives in from the top of the city image and lands on the central plaza with a thud, then idles. Scrolling into the tour makes him hop out of the image from the plaza, in an arc down to the bottom-right corner, growing to his usual size as he lands."],
  ["Stays put", "He stands at the bottom-right, hands on hips, and does not wander. The first drop after a drag in a visit makes him raise a fist once; later drops go straight back to standing."],
  ["One on screen", "When a page pose (sitting, pointing, thumbs up and so on) scrolls into view, he hops toward it and fades out as it fades in. When it scrolls away, he takes over from the pose's spot and drops down to the bottom of the screen. Page poses hide while the panel is open."],
  ["Tips","Once per page type per session, the page's tip appears in a bubble above his head."],
  ["Drag", "Pick him up and drop him anywhere; he lands with a raised fist."],
  ["Click", "He launches off the top of the screen and dives into the VOLTY panel's header. Close the panel and he lands back on the page."],
  ["Sound", "A soft thud on the homepage landing, only once the visitor has clicked, tapped or typed on the page (browser rule). Muted from the panel."],
  ["Reduced motion", "A still standing pose, no wandering, no flights; the panel opens straight away."],
] as const;

export function VoltyRoamDemo() {
  return (
    <div className="container-site pb-20">
      <dl className="divide-y divide-line border-y border-line lg:w-8/12">
        {BEHAVIOUR.map(([term, detail]) => (
          <div key={term} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6">
            <dt className="text-body font-[500] text-ink sm:col-span-3">{term}</dt>
            <dd className="text-body text-ink-2 sm:col-span-9">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
