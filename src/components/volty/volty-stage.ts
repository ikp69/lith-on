import { VOLTY_PANEL_EVENT, type VoltyPanelDetail } from "./volty-events";

/**
 * One VOLTY on screen at a time (design.md §18).
 *
 * Page poses (VoltyPose) register here and stay hidden until the roaming
 * companion (VoltyRoamer) hands the screen over: he hops toward the pose and
 * fades out as it fades in. When the pose scrolls away he lands back on the page.
 * While the VOLTY panel is open, page poses hide too; the panel's VOLTY is the one on screen.
 */

/** Share of a pose that must be on screen before VOLTY moves there. */
const ENTER_RATIO = 0.85;
/**
 * Below this share he takes the screen back, sliding down from the pose's spot while it is
 * still partly visible. Kept well under ENTER_RATIO so he doesn't flicker at the edge.
 */
const EXIT_RATIO = 0.5;
/** The site header covers this much of the top of the screen. */
const HEADER = 80;

const poses = new Map<string, Element>();
const stageListeners = new Set<() => void>();
const shownListeners = new Set<() => void>();
let observer: IntersectionObserver | null = null;
let shownId: string | null = null;
let panelOpen = false;
let panelListening = false;

const emit = (listeners: Set<() => void>) => {
  for (const fn of listeners) {
    fn();
  }
};

function listenToPanel() {
  if (panelListening || typeof window === "undefined") {
    return;
  }
  panelListening = true;
  window.addEventListener(VOLTY_PANEL_EVENT, (event) => {
    panelOpen = (event as CustomEvent<VoltyPanelDetail>).detail.open;
    emit(shownListeners);
  });
}

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(() => emit(stageListeners), {
      rootMargin: `-${HEADER}px 0px 0px 0px`,
      threshold: [0, EXIT_RATIO, ENTER_RATIO, 1],
    });
  }
  return observer;
}

/** How much of the element is inside the visible page area (below the header), 0 to 1. */
function visibleRatio(el: Element) {
  const r = el.getBoundingClientRect();
  if (r.height <= 0 || r.width <= 0) {
    return 0;
  }
  const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, HEADER);
  const across = Math.min(r.right, window.innerWidth) - Math.max(r.left, 0);
  return across > 0 ? Math.max(0, seen) / r.height : 0;
}

/** A page pose registers its element; returns the unregister function. */
export function registerPageVolty(id: string, el: Element) {
  listenToPanel();
  poses.set(id, el);
  getObserver().observe(el);
  emit(stageListeners);
  return () => {
    poses.delete(id);
    observer?.unobserve(el);
    if (shownId === id) {
      shownId = null;
      emit(shownListeners);
    }
    emit(stageListeners);
  };
}

/**
 * The page pose that should hold the screen now, measured on the spot. The one
 * already shown keeps it until less than EXIT_RATIO of it is visible.
 */
export function pickPageVolty(keepId: string | null): string | null {
  let best: string | null = null;
  let bestRatio = 0;
  for (const [id, el] of poses) {
    const ratio = visibleRatio(el);
    if (id === keepId && ratio >= EXIT_RATIO) {
      return id;
    }
    if (ratio >= ENTER_RATIO && ratio > bestRatio) {
      best = id;
      bestRatio = ratio;
    }
  }
  return best;
}

export const pageVoltyElement = (id: string) => poses.get(id) ?? null;

/** Poses scrolled in or out, or one mounted or unmounted. */
export function onPageVoltiesChange(fn: () => void) {
  stageListeners.add(fn);
  return () => {
    stageListeners.delete(fn);
  };
}

/** The roaming companion hands the screen to this pose (null: back to him). */
export function showPageVolty(id: string | null) {
  if (id !== shownId) {
    shownId = id;
    emit(shownListeners);
  }
}

export function subscribeShown(fn: () => void) {
  listenToPanel();
  shownListeners.add(fn);
  return () => {
    shownListeners.delete(fn);
  };
}

export const isPageVoltyShown = (id: string) => shownId === id && !panelOpen;
