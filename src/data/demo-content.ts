/**
 * DEMO CONTENT: every value in this file is a stand-in, added on the owner's
 * instruction (11 Dec 2026: "anything that needs real data, put demo data as of
 * now"). None of it is verified. Each section that shows it carries the visible
 * <SampleContent /> tag, so `grep -rn "SampleContent" src` lists every spot on
 * the site, and docs/OWNER_REVIEW.md (section "Demo content to replace") lists
 * what is needed. Replace the values here; the pages read from this file only.
 *
 * Send real details to tech@lith-onbharat.com.
 */

export const DEMO_CONTACT_EMAIL = "tech@lith-onbharat.com";

/* ---------- Leadership (About, /leadership) ---------- */

export interface Leader {
  id: string;
  name: string;
  role: string;
  bio: string;
}

/** Names, roles and bios to be supplied. The About page states only "IIT alumni lead the company". */
export const LEADERS: Leader[] = [
  {
    id: "founder",
    name: "Founder name (to be confirmed)",
    role: "Founder and Managing Director",
    bio: "Sample biography. Replace with the founder's background, education and the reason for starting Lith-On in 2022.",
  },
  {
    id: "cto",
    name: "Technology lead (to be confirmed)",
    role: "Director, Technology",
    bio: "Sample biography. Replace with the background of the person leading BMS, PCS and EMS development.",
  },
  {
    id: "operations",
    name: "Operations lead (to be confirmed)",
    role: "Director, Manufacturing and Operations",
    bio: "Sample biography. Replace with the background of the person running the Ghaziabad plant.",
  },
];

export const FOUNDER_QUOTE = {
  text: "Sample quote. Replace with a one-line statement from the founder about why Lith-On builds storage in India.",
  attribution: "Founder name (to be confirmed), Founder and Managing Director",
};

/** Four leadership priorities for /leadership (numbered 01–04). Wording is a draft built from facts already on the site. */
export const LEADERSHIP_PRIORITIES = [
  { title: "Engineering for Indian conditions", text: "Systems designed for summer heat up to 60 °C ambient, unstable grids and diesel restrictions." },
  { title: "Building in India", text: "Assembly and testing at the 20,000 sq. ft. Ghaziabad plant, with 250 MWh of annual capacity." },
  { title: "Software developed in-house", text: "Battery management, power conversion, energy management and SCADA software built by our own team." },
  { title: "Growing beyond India", text: "Systems deployed across Asia, the Middle East, Africa and North America." },
];

/* ---------- In-house R&D (About) ---------- */

/** Figures to be supplied by the client (Microtek shows patents, software copyrights and R&D headcount). */
export const RND_STATS = [
  { value: 3, label: "Patents filed", note: "Sample figure, to be confirmed" },
  { value: 30, unit: "+", label: "Engineers in R&D", note: "Sample figure, to be confirmed" },
  { value: 4, label: "Software stacks built in-house", note: "BMS, PCS, EMS and SCADA" },
];

/* ---------- Global presence (About) ---------- */

/**
 * Country list from the closing slide of the client's decks (docs/OWNER_REVIEW.md R2).
 * The vault says only "Asia, Middle East, Africa, North America"; the owner has
 * not yet confirmed that countries may be named.
 */
export const EXPORT_COUNTRIES = ["India", "South Africa", "Kenya", "Italy", "Spain", "Indonesia", "Vietnam"];

/* ---------- Recognition (About) ---------- */

export const AWARDS = [
  { year: "2026", title: "Award name (to be confirmed)", body: "Awarding body (to be confirmed)" },
  { year: "2025", title: "Award name (to be confirmed)", body: "Awarding body (to be confirmed)" },
  { year: "2025", title: "Exhibition or recognition (to be confirmed)", body: "Event name (to be confirmed)" },
];

/* ---------- Service coverage (Warranty and support) ---------- */

/** Microtek shows engineers, service points and turnaround. No turnaround is shown: the owner ruled out response-time commitments (29 Nov 2026). */
export const SERVICE_STATS = [
  { value: 25, unit: "+", label: "Field service engineers", note: "Number to be confirmed" },
  { value: 12, unit: "+", label: "States served", note: "Number to be confirmed" },
];

/* ---------- Careers ---------- */

export interface Job {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
}

/** Sample openings. Replace with real roles, or empty the list: the page then shows "No open roles right now". */
export const OPEN_ROLES: Job[] = [
  { id: "bms-firmware", title: "Firmware engineer, battery management (sample role)", team: "Battery management and firmware", location: "Noida", type: "Full time" },
  { id: "pcs-hw", title: "Power electronics engineer (sample role)", team: "Power electronics", location: "Noida", type: "Full time" },
  { id: "qa-plant", title: "Quality engineer, end-of-line testing (sample role)", team: "Manufacturing and testing", location: "Ghaziabad", type: "Full time" },
  { id: "site-commissioning", title: "Commissioning engineer (sample role)", team: "Projects and commissioning", location: "On site, across India", type: "Full time" },
  { id: "sales-ci", title: "Sales engineer, commercial and industrial (sample role)", team: "Sales and applications", location: "Noida", type: "Full time" },
];

/* ---------- Media (Resources) ---------- */

export const EVENTS = [
  { id: "event-1", date: "2026", title: "Exhibition name (to be confirmed)", place: "City (to be confirmed)" },
  { id: "event-2", date: "2025", title: "Exhibition name (to be confirmed)", place: "City (to be confirmed)" },
  { id: "event-3", date: "2025", title: "Conference or site visit (to be confirmed)", place: "City (to be confirmed)" },
];

export const PRESS = [
  { id: "press-1", date: "2026", outlet: "Publication (to be confirmed)", title: "Headline of the article (to be confirmed)" },
  { id: "press-2", date: "2025", outlet: "Publication (to be confirmed)", title: "Headline of the article (to be confirmed)" },
];

/* ---------- Video testimonials (Case studies) ---------- */

/** No customer or partner videos exist yet. Each card shows a video-needed slot. */
export const VIDEO_TESTIMONIALS = [
  { id: "video-1", title: "Customer video (to be supplied)", who: "Facility manager, commercial site (to be confirmed)" },
  { id: "video-2", title: "Partner video (to be supplied)", who: "Distributor, home and small business range (to be confirmed)" },
  { id: "video-3", title: "Site walk-through (to be supplied)", who: "Commissioning team (to be confirmed)" },
];

/* ---------- Social profiles (Footer) ---------- */

/**
 * Official profile URLs to be supplied. Until then each link opens the
 * platform's search for "Lith-On Bharat Energy", which is honest and never 404s.
 */
const Q = encodeURIComponent("Lith-On Bharat Energy");
export const SOCIAL_LINKS = [
  { id: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/search/results/all/?keywords=${Q}` },
  { id: "youtube", label: "YouTube", href: `https://www.youtube.com/results?search_query=${Q}` },
  { id: "facebook", label: "Facebook", href: `https://www.facebook.com/search/top?q=${Q}` },
  { id: "x", label: "X", href: `https://x.com/search?q=${Q}` },
];
