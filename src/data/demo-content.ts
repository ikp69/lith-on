/**
 * DEMO CONTENT: values here are stand-ins added on the owner's instruction
 * (11 Dec 2026: "anything that needs real data, put demo data as of now").
 * Sections that show a stand-in carry the visible <SampleContent /> tag, so
 * `grep -rn "SampleContent" src` lists every spot, and docs/OWNER_REVIEW.md
 * ("Demo content to replace") lists what is needed.
 *
 * 23 Dec 2026 (owner): the demo leadership, R&D figures, country list, awards,
 * events and press, videos and sample job roles were removed from the site
 * until real details arrive. Service coverage stays, shown without the sample
 * tag (owner, 23 Dec 2026); its figures are still unconfirmed.
 */

/* ---------- Service coverage (Warranty and support) ---------- */

/** Microtek shows engineers, service points and turnaround. No turnaround is shown: the owner ruled out response-time commitments (29 Nov 2026). */
export const SERVICE_STATS = [
  { value: 25, unit: "+", label: "Field service engineers" },
  { value: 12, unit: "+", label: "States served" },
];

/* ---------- Careers ---------- */

export interface Job {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
}

/** Current openings. Empty: the "Open roles" section stays hidden until real roles are added here. */
export const OPEN_ROLES: Job[] = [];

/* ---------- Social profiles (Footer) ---------- */

/** Official profiles (owner, 23 Dec 2026). Add others here as they are confirmed. */
export const SOCIAL_LINKS = [{ id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/neoclo-energy-pvt-ltd" }];
