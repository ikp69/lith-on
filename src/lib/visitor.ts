/**
 * Remembers a visitor's name, email and phone on this browser after their
 * first successful form, so document requests take one click and the contact
 * form starts prefilled. Stored in localStorage only (never sent anywhere by
 * this module), cleared by "Not you?", and forgotten after 90 days.
 */

export interface Visitor {
  name: string;
  email: string;
  phone: string;
}

const KEY = "lithon-visitor";
/** Earlier catalogue-only flag; removed when details are saved or forgotten. */
const LEGACY_KEY = "lithon-catalogue-lead";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

export function readVisitor(): Visitor | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      return null;
    }
    const data = JSON.parse(raw) as Partial<Visitor> & { savedAt?: number };
    const fresh = typeof data.savedAt === "number" && Date.now() - data.savedAt < MAX_AGE_MS;
    if (fresh && isText(data.name) && isText(data.email) && isText(data.phone)) {
      return { name: data.name, email: data.email, phone: data.phone };
    }
    window.localStorage.removeItem(KEY);
    return null;
  } catch {
    // Storage unavailable (private mode) or unreadable: behave as a first visit.
    return null;
  }
}

/** Saves the details when all three are present; otherwise does nothing. */
export function saveVisitor(values: Record<string, string | undefined>) {
  const { name, email, phone } = values;
  if (!(isText(name) && isText(email) && isText(phone))) {
    return;
  }
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ name: name.trim(), email: email.trim(), phone: phone.trim(), savedAt: Date.now() }));
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    // Storage unavailable: the form simply shows again next time.
  }
}

export function forgetVisitor() {
  try {
    window.localStorage.removeItem(KEY);
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** "i•••@company.com" */
export function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  return domain ? `${user.charAt(0)}•••@${domain}` : email;
}

/** "Ishwar · i•••@company.com": enough to recognise yourself on a shared screen. */
export function visitorSummary(v: Visitor): string {
  return `${v.name.split(" ")[0]} · ${maskEmail(v.email)}`;
}
