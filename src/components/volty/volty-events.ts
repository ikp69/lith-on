/**
 * Summon VOLTY from anywhere on the site, e.g. a "Ask VOLTY" link in a page
 * section. The companion listens for this event. A future chatbot or a
 * "lightning arrival" sequence can hook into the same entry point.
 */

export const VOLTY_SUMMON_EVENT = "volty:summon";
/** Fired by the companion whenever the panel opens or closes. */
export const VOLTY_PANEL_EVENT = "volty:panel";

export type VoltySummonDetail = {
  /** true opens the full panel; false shows the speech bubble only. */
  open?: boolean;
  /** VOLTY dives into the panel header from above (roaming VOLTY flew off-screen first). */
  arrive?: boolean;
  /** Open the Lith-On chatbot instead of the panel (VOLTY's click). Falls back to the panel if the chat cannot load. */
  chat?: boolean;
};

export type VoltyPanelDetail = { open: boolean };

/**
 * Homepage hero: VOLTY lands inside the city image (CityVolty). When he jumps
 * out of it, the companion takes over at the bottom of the screen.
 */
export const VOLTY_HERO_LEFT_EVENT = "volty:hero-left";
/** Same query as the hero's cinematic stage; only there does VOLTY land in the image. */
export const CITY_CINEMATIC_QUERY = "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Remembered as well as announced: the hero can finish before the companion starts listening.
let heroLeft = true;

/** CityVolty mounted and is about to land in the image. */
export function claimHero() {
  heroLeft = false;
}

/**
 * The hero's VOLTY handing over while he stands in the image: the companion starts where
 * he stands (measured live, in viewport pixels), at his size and idle frame, and hops down
 * to his corner. The hero stays on screen until the companion calls release(), once its
 * own video has a frame to show, so there is never a blank moment.
 */
export type VoltyHeroExit = {
  measure: () => { feetX: number; feetY: number; height: number } | null;
  idleTime: number;
  release: () => void;
};
export type VoltyHeroLeftDetail = { from: VoltyHeroExit | null };

/** Pass `from` when he is standing in the image; without it the companion lands from the sky. */
export function announceHeroLeft(from: VoltyHeroExit | null = null) {
  heroLeft = true;
  window.dispatchEvent(new CustomEvent<VoltyHeroLeftDetail>(VOLTY_HERO_LEFT_EVENT, { detail: { from } }));
}

export const hasHeroLeft = () => heroLeft;

export function summonVolty(detail: VoltySummonDetail = { open: true }) {
  window.dispatchEvent(new CustomEvent<VoltySummonDetail>(VOLTY_SUMMON_EVENT, { detail }));
}

export function announcePanel(open: boolean) {
  window.dispatchEvent(new CustomEvent<VoltyPanelDetail>(VOLTY_PANEL_EVENT, { detail: { open } }));
}
