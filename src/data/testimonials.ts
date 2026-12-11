/**
 * Customer quotes, each tied to the system that was installed (e.g. "C&I
 * 260 kWh, hospital wing, Lucknow"). Rendered by src/components/case-studies/Testimonials.tsx,
 * which shows nothing while this list is empty.
 *
 * Add a quote ONLY with written approval from the customer, verbatim, with the
 * name, role and organisation exactly as they agreed to be credited
 * (AGENTS.md: no invented customer names, case studies or claims).
 * Note the approval reference in `approval` so it can be traced.
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation: string;
  /** Product and size as installed, e.g. "Lith-On-50, 96 kWh". */
  system: string;
  /** Site type and city, e.g. "Diagnostic centre, Noida". */
  site: string;
  /** Optional link to the matching case study, e.g. "/case-studies/ntpc-shravasti". */
  href?: string;
  /** Internal: where the customer's approval is recorded. Not displayed. */
  approval: string;
}

export const TESTIMONIALS: Testimonial[] = [];
