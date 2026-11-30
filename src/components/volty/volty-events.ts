/**
 * Summon VOLTY from anywhere on the site, e.g. a "Ask VOLTY" link in a page
 * section. The companion listens for this event. A future chatbot or a
 * "lightning arrival" sequence can hook into the same entry point.
 */

export const VOLTY_SUMMON_EVENT = "volty:summon";

export type VoltySummonDetail = {
  /** true opens the full panel; false shows the speech bubble only. */
  open?: boolean;
};

export function summonVolty(detail: VoltySummonDetail = { open: true }) {
  window.dispatchEvent(new CustomEvent<VoltySummonDetail>(VOLTY_SUMMON_EVENT, { detail }));
}
