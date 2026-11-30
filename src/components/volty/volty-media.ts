/** Safari can't show transparent WebM, so VOLTY's clips fall back to animated WebP there. */
export function isSafari() {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}

/** The sky landing ends this many seconds into the idle cycle, so the hand-off is seamless. */
export const LAND_HANDOFF = 2.6;
