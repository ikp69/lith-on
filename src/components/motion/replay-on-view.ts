/** Share of the card in view that plays it, and below which it resets. */
const SHOW = 0.6;
const GONE = 0.3;

/**
 * Calls `onEnter` each time the element's card comes into view and `onLeave`
 * each time it has left: for swipe rails, where a card replays its entrance
 * every time it is swiped back in. It watches the nearest
 * `[data-replay-root]` (the whole card), so a small figure inside the next
 * card's peeking edge does not count as shown. A card peeking in at the edge
 * (under 30%) counts as gone; the gap between the two thresholds keeps a card
 * that is only nudged from replaying. Returns a cleanup function.
 */
export function replayOnView(el: Element, onEnter: () => void, onLeave: () => void): () => void {
  const target = el.closest("[data-replay-root]") ?? el;
  let shown = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) {
        return;
      }
      const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
      if (!shown && ratio >= SHOW) {
        shown = true;
        onEnter();
      } else if (shown && ratio < GONE) {
        shown = false;
        onLeave();
      }
    },
    { threshold: [0, GONE, SHOW] }
  );
  observer.observe(target);
  return () => observer.disconnect();
}
