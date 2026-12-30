/**
 * Lith-On's phone numbers (owner, 30 Dec 2026).
 * The toll-free number is the public number across the site.
 * SUPPORT_PHONE is a customer support engineer, and the WhatsApp number.
 * CO_FOUNDER_PHONES are personal lines: show them on /contact only, never in
 * the header, footer, menus, calls to action or structured data.
 */
export const TOLL_FREE = "1800-202-3343";
export const TOLL_FREE_HREF = "tel:18002023343";
/** International format for schema.org structured data. */
export const TOLL_FREE_SCHEMA = "+91-1800-202-3343";

export const SUPPORT_PHONE = "+91 92173 67944";
export const SUPPORT_PHONE_HREF = "tel:+919217367944";
/** International format for schema.org structured data. */
export const SUPPORT_PHONE_SCHEMA = "+91-9217367944";

/** Every WhatsApp link uses this (the support engineer's number). */
export const WHATSAPP_NUMBER = "919217367944";

export const CO_FOUNDER_PHONES = [
  { label: "+91 70000 13009", href: "tel:+917000013009" },
  { label: "+91 70000 17005", href: "tel:+917000017005" },
] as const;
