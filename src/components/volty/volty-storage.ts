/**
 * Per-visitor memory for VOLTY. Storage can be blocked (private windows,
 * strict privacy settings), so every access is guarded and VOLTY simply
 * behaves as if nothing was stored.
 */

const INTRO_KEY = "volty:intro";
const POWER_KEY = "volty:power";
const TIPS_KEY = "volty:tips";
const QUIET_KEY = "volty:quiet";

function read(store: "local" | "session", key: string): string | null {
  try {
    return (store === "local" ? window.localStorage : window.sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

function write(store: "local" | "session", key: string, value: string | null) {
  try {
    const s = store === "local" ? window.localStorage : window.sessionStorage;
    if (value === null) {
      s.removeItem(key);
    } else {
      s.setItem(key, value);
    }
  } catch {
    // Storage unavailable: VOLTY just repeats himself next time.
  }
}

/** Has VOLTY made his full entrance in this browser session? */
export const hasIntroduced = () => read("session", INTRO_KEY) === "1";
export const markIntroduced = () => write("session", INTRO_KEY, "1");

/** Has he raised his fist after a drop this session? Once per visit (owner, 8 Dec 2026). */
export const hasPowered = () => read("session", POWER_KEY) === "1";
export const markPowered = () => write("session", POWER_KEY, "1");

function seenTips(): string[] {
  const raw = read("session", TIPS_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export const hasSeenTip = (id: string) => seenTips().includes(id);
export const markTipSeen = (id: string) => write("session", TIPS_KEY, JSON.stringify([...new Set([...seenTips(), id])]));

/** Visitor asked VOLTY to stop popping up. Remembered across visits. */
export const isQuiet = () => read("local", QUIET_KEY) === "1";
export const setQuietStored = (quiet: boolean) => write("local", QUIET_KEY, quiet ? "1" : null);

const MUTED_KEY = "volty:muted";

/** Visitor turned VOLTY's sound effects off. Remembered across visits. */
export const isMuted = () => read("local", MUTED_KEY) === "1";
export const setMutedStored = (muted: boolean) => write("local", MUTED_KEY, muted ? "1" : null);
