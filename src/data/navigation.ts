/**
 * Lith-On navigation (design.md §9): Products · Solutions · Industries ·
 * Technology · Company. Used by the desktop mega-menu and the mobile sheet.
 * Descriptions are plain statements supported by LITHON_DATA_VAULT.md.
 */

export interface NavChild {
  label: string;
  href: string;
  description?: string;
  /** Short figure shown by product entries, e.g. "261 kWh · 125 kW". */
  meta?: string;
  /** Image for panels that show one (product cut-out or illustrative scene). */
  image?: string;
}

export interface NavItem {
  label: string;
  href: string;
  /** Label of the panel's overview link. */
  overview: string;
  description?: string;
  children?: NavChild[];
  /** Secondary links shown in a side column of the panel. */
  more?: NavChild[];
}

/**
 * Every other system in src/data/products.ts, shown under the four featured
 * families in the mega menu and the mobile menu; the footer lists all twelve
 * from BUSINESS_SYSTEMS (owner, 20 Nov
 * 2026: "show all products everywhere"). Keep in step with products.ts.
 */
export const MORE_PRODUCTS: NavChild[] = [
  { label: "Tele-Rack 100", href: "/products/tele-rack-100", meta: "10 kWh" },
  { label: "Resi-Shield 120", href: "/products/resi-shield-120", meta: "120 kWh" },
  { label: "Magna-C&I 215", href: "/products/magna-ci-215", meta: "215 kWh" },
  { label: "Magna-UTL 373", href: "/products/magna-utl-373", meta: "373 kWh" },
  { label: "Magna-UTL 418", href: "/products/magna-utl-418", meta: "418 kWh" },
  { label: "Solar-Hybrid 500", href: "/products/solar-hybrid-500", meta: "500 kWh" },
  { label: "Max-20HC-3440", href: "/products/max-20hc-3440", meta: "3.44 MWh" },
  { label: "Mega-40HC", href: "/products/mega-40hc-10000", meta: "10 MWh" },
];

/**
 * Home & small business range (src/data/home-products.ts), shown as its own
 * "For homes & shops" group beside the business systems so the two buyer
 * groups never mix (design.md, "Two audiences").
 */
export const HOME_RANGE_HREF = "/products/home";

/** The appliance calculator on /products/home (BackupFinder). One name everywhere (owner request, 28 Dec 2026). */
export const HOME_CALCULATOR: NavChild = { label: "Home & small business calculator", href: "/products/home#finder" };

export const HOME_NAV: NavChild[] = [
  { label: "Lithium batteries", href: "/products/home#batteries", meta: "1–12 kW", image: "/images/products/home/1kw-battery/front.webp" },
  { label: "Inverter with built-in battery", href: "/products/home#built-in", meta: "1–3 kVA", image: "/images/products/home/2kva-3kva-inbuilt/front-v2.webp" },
  { label: "Hybrid solar inverters", href: "/products/home#hybrid-battery", meta: "3.6–10 kW", image: "/images/products/home/10kw-hybrid-battery/front.webp" },
  { label: "Off-grid inverters", href: "/products/home#off-grid", meta: "5–10 kVA", image: "/images/products/home/5kva-offgrid/front.webp" },
];

/**
 * The published case studies, listed on /sitemap. Keep in
 * step with src/app/case-studies/[slug]/page.tsx and src/app/sitemap.ts.
 */
export const CASE_STUDY_LINKS: NavChild[] = [
  { label: "Invertis University campus microgrid", href: "/case-studies/invertis-university" },
  { label: "500-flat housing society", href: "/case-studies/residential-society-500" },
  { label: "Highway EV fast-charging hub", href: "/case-studies/ev-charging-hub" },
];

/**
 * All twelve business systems, smallest to largest, for the footer (owner,
 * 28 Dec 2026). Keep in step with src/data/products.ts.
 */
export const BUSINESS_SYSTEMS: NavChild[] = [
  { label: "Tele-Rack 100", href: "/products/tele-rack-100" },
  { label: "Lith-On-50", href: "/products/lithon-50" },
  { label: "Resi-Shield 120", href: "/products/resi-shield-120" },
  { label: "Magna-C&I 215", href: "/products/magna-ci-215" },
  { label: "Lith-On C&I", href: "/products/ci-261" },
  { label: "Magna-UTL 373", href: "/products/magna-utl-373" },
  { label: "Magna-UTL 418", href: "/products/magna-utl-418" },
  { label: "Solar-Hybrid 500", href: "/products/solar-hybrid-500" },
  { label: "Lith-On 1 MWh", href: "/products/lithon-1mwh" },
  { label: "Max-20HC-3440", href: "/products/max-20hc-3440" },
  { label: "Max-20HC-5000", href: "/products/max-20hc" },
  { label: "Mega-40HC", href: "/products/mega-40hc-10000" },
];

export interface NavGroup {
  title: string;
  href: string;
  links: NavChild[];
}

/**
 * Every home product by family, for the footer (owner, 28 Dec 2026: name the
 * home products as the business systems are named). Short forms of the names in
 * src/data/home-products.ts; each links to its own page, each family title to its
 * section on /products/home. Keep in step with that file.
 */
export const HOME_PRODUCT_GROUPS: NavGroup[] = [
  {
    title: "Lithium batteries",
    href: "/products/home#batteries",
    links: [
      { label: "1 kW retrofit", href: "/products/1kw-retrofit-battery" },
      { label: "2.5 kW retrofit", href: "/products/2-5kw-retrofit-battery" },
      { label: "5 kW ECO", href: "/products/5kw-eco-battery" },
      { label: "5 kW Premium", href: "/products/5kw-premium-battery" },
      { label: "10 kW / 12 kW LFP", href: "/products/10kw-12kw-lfp-battery" },
    ],
  },
  {
    title: "Inverters with battery",
    href: "/products/home#built-in",
    links: [
      { label: "1 kVA built-in", href: "/products/1kva-inverter-with-battery" },
      { label: "2 kVA built-in", href: "/products/2kva-inverter-with-battery" },
      { label: "3 kVA built-in", href: "/products/3kva-inverter-with-battery" },
    ],
  },
  {
    title: "Off-grid inverters",
    href: "/products/home#off-grid",
    links: [
      { label: "5 kVA off-grid", href: "/products/5kva-off-grid-inverter" },
      { label: "7.5 kVA off-grid", href: "/products/7-5kva-off-grid-inverter" },
      { label: "10 kVA off-grid", href: "/products/10kva-off-grid-inverter" },
    ],
  },
  {
    title: "Hybrid with battery",
    href: "/products/home#hybrid-battery",
    links: [
      { label: "3.6 kW hybrid", href: "/products/3-6kw-hybrid-inverter-with-battery" },
      { label: "5.5 kW hybrid", href: "/products/5-5kw-hybrid-inverter-with-battery" },
      { label: "10 kW hybrid", href: "/products/10kw-hybrid-inverter-with-battery" },
    ],
  },
  {
    title: "Hybrid solar inverters",
    href: "/products/home#hybrid",
    links: [
      { label: "Hybrid IP21", href: "/products/hybrid-solar-inverter-ip21" },
      { label: "Hybrid IP54", href: "/products/hybrid-solar-inverter-ip54" },
    ],
  },
  {
    title: "More from Lith-On",
    href: "/products/home#more",
    links: [
      { label: "Stackable inverter", href: "/products/stackable-inverter-system" },
      { label: "E-rickshaw battery", href: "/products/e-rickshaw-battery" },
    ],
  },
];

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    overview: "All products",
    description: "From home batteries to 10 MWh containers",
    children: [
      { label: "Lith-On-50", href: "/products/lithon-50", meta: "50 kWh · 48 kW", description: "Compact cabinet, indoor or outdoor", image: "/images/vivek/products/lithon-50-angle-left-square-trim.webp" },
      { label: "Lith-On C&I", href: "/products/ci-261", meta: "261 kWh · 125 kW", description: "Outdoor all-in-one IP55 cabinet", image: "/images/vivek/products/lt215-front-square-trim.webp" },
      { label: "Lith-On 1 MWh", href: "/products/lithon-1mwh", meta: "1 MWh · 500 kW", description: "All-in-one weatherproof system", image: "/images/vivek/products/magna-ci-260-angle-square-trim.webp" },
      { label: "Max-20HC-5000", href: "/products/max-20hc", meta: "5 MWh · 2.5 MW", description: "20-ft high-cube ISO container", image: "/images/vivek/products/max-20hc-front-wide-trim.webp" },
    ],
    more: [
      { label: "Datasheets and downloads", href: "/resources" },
      { label: "Savings calculator", href: "/calculator" },
      { label: "Warranty and support", href: "/warranty-and-support" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    overview: "All solutions",
    description: "What storage does for a facility",
    children: [
      { label: "Diesel replacement", href: "/solutions#dg-reduction", description: "Replace diesel generator backup with silent storage" },
      { label: "Peak demand shaving", href: "/solutions#peak-shaving", description: "Keep grid draw under your contracted maximum demand" },
      { label: "Solar shifting", href: "/solutions#solar-shifting", description: "Store midday solar for the evening peak" },
      { label: "Backup power", href: "/solutions#backup-power", description: "Cutover in under 20 ms when the grid fails" },
      { label: "Microgrids", href: "/solutions#microgrids", description: "Storage with solar for remote and off-grid sites" },
    ],
    more: [
      { label: "Services and commissioning", href: "/services" },
      { label: "Grid services", href: "/grid-services" },
      { label: "Financing", href: "/financing" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    overview: "All industries",
    description: "Where Lith-On systems are used",
    children: [
      { label: "Education and campuses", href: "/industries#education", description: "Universities, colleges and schools", image: "/images/vivek/sectors/education-campus-bess.webp" },
      { label: "Manufacturing", href: "/industries#manufacturing", description: "Factories and process lines", image: "/images/vivek/sectors/industrial-plant-bess.webp" },
      { label: "Commercial buildings", href: "/industries#commercial", description: "Offices, malls and tech parks", image: "/images/vivek/sectors/commercial-office-bess.webp" },
      { label: "Residential societies", href: "/industries#residential", description: "Gated communities and high-rise housing", image: "/images/vivek/sectors/residential-apartments-bess.webp" },
      { label: "Healthcare", href: "/industries#healthcare", description: "Hospitals and clinics", image: "/images/vivek/sectors/hospital-bess.webp" },
      { label: "EV charging", href: "/industries#ev-infrastructure", description: "Fast-charging hubs and fleet depots", image: "/images/vivek/sectors/ev-charging-bess.webp" },
      { label: "Data centres and telecom", href: "/industries#data-centers", description: "Server rooms and tower sites", image: "/images/vivek/sectors/data-centre-bess.webp" },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
    overview: "Our technology",
    description: "The engineering inside each cabinet",
    children: [
      { label: "IceBattery® thermal shield", href: "/technology#icebattery", description: "300–400 µm ceramic coating, 15–30 °C cooler inside" },
      { label: "Grid-to-battery cutover", href: "/technology#waveform", description: "Switchover in under 20 milliseconds" },
      { label: "Control stack", href: "/technology#stack", description: "In-house BMS, PCS, EMS and SCADA" },
      { label: "LFP cells", href: "/technology#lifepo4", description: "8,000+ cycles (C&I) / 6,000+ (residential) at 88–90% DoD" },
    ],
    more: [
      { label: "Insights", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    overview: "About Lith-On",
    description: "Who we are and where we build",
    children: [
      { label: "Manufacturing", href: "/capabilities", description: "Our 20,000 sq. ft. plant in Ghaziabad" },
      { label: "Case studies", href: "/case-studies", description: "Documented results from installed systems" },
      { label: "Certifications", href: "/certifications", description: "IEC, ISO and BIS standards we build to" },
      { label: "Why Lith-On", href: "/why-lith-on", description: "How we compare" },
      { label: "Sustainability", href: "/sustainability", description: "Diesel displacement and recycling" },
    ],
    more: [
      { label: "Distributors", href: "/distributor" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const PRIMARY_CTA = {
  label: "Request a Consultation",
  href: "/contact",
};
