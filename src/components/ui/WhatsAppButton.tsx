import { WHATSAPP_NUMBER } from "@/lib/phone";
/**
 * Lith-On's WhatsApp link, used by the VOLTY panel (VoltyPanel.tsx).
 * The floating WhatsApp button was removed (owner, 16 Dec 2026): VOLTY is the
 * one floating launcher, and his panel keeps a WhatsApp link.
 */

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Lith-On Bharat Energy team, I would like to inquire about your BESS and lithium battery systems for my facility."
)}`;
