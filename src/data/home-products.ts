/**
 * Home & small business range, shown on /products/home; each product also has its
 * own page at /products/[slug] (owner request, 28 Dec 2026).
 *
 * Sources, in order of authority:
 *  1. Categories and models: the public price list
 *     (data-sources/_PRICES_FOR_LITH-ON_BHARAT_with_Retailer_Price.docx, Dec 2026).
 *     Prices are NOT published (owner, 7 Dec 2026). Never copy any price from that
 *     file into the site: it also holds internal trade prices.
 *  2. Specifications, features and "powers up to" counts: the product catalogue
 *     (data-sources/Product-Catalogue) as compiled in data-sources/lith-on-reco.
 *  3. Photos: owner studio photos, Dec 2026 (originals in
 *     data-sources/product-photos-2026-12/<product id>/<view>.png; web copies in
 *     public/images/products/home/<product id>/). None shows the "100% Made in
 *     Bharat" badge (owner, 30 Dec 2026): do not bring back a photo that has it. Browsers
 *     keep /images for a year, so a replaced photo needs a new file name (-v2). The 2.5 kW battery uses the
 *     1 kW photos (same shots; owner, 21 Dec 2026); the e-rickshaw battery still uses an older cut-out. Models without a photo use PhotoNeeded.
 *
 * Owner decisions, 7 Dec 2026: home-range warranty is 5 years; the small hybrid
 * is 3.6 kW / 24 V with a 25.6 V battery (price list, not the catalogue's
 * 3 kW / 48 V); the 10 kVA inverter is 10,000 VA (price list typo "1000VA");
 * the 5 kVA + 5 kW AC claim reads "2 hours+"; the stackable inverter and the
 * e-rickshaw battery (not in the price list) go at the end of the range.
 * See CLAIMS_REVIEW item 16.
 */

export type Spec = readonly [label: string, value: string];

export interface HomeVariant {
  label: string;
  specs?: Spec[];
}

/** Outside size in millimetres, from data-sources/sizeweightwidth.txt (owner, 19 Dec 2026). */
export interface HomeSize {
  w: number;
  d: number;
  h: number;
}

/** A picture of what connects to what. `x` and `y` place each label's top-left corner, as a percentage of the picture. */
export interface HomeDiagram {
  src: string;
  alt: string;
  caption: string;
  labels: { text: string; x: number; y: number }[];
}

export interface HomeProduct {
  /** Anchor on /products/home (#id) and key for lookups. */
  id: string;
  /** Page address, /products/[slug]. Must not clash with a slug in src/data/products.ts. */
  slug: string;
  name: string;
  /** One line under the name on the product's page. Restates facts from its own record. */
  tagline: string;
  /** Short facts shown under the name. */
  tags: string[];
  /** Path under /public, or undefined when a photo is still needed. */
  image?: string;
  alt?: string;
  /** Share of the photo's height the product fills (1 when the photo is cropped tight). Used to draw products to scale. */
  imageFill?: number;
  /** Outside size; drives the to-scale product photos. */
  size?: HomeSize;
  /** More images after `image`, stacked under it in the list view and swiped through on its page (not on grid cards). */
  gallery?: { src: string; alt: string }[];
  /** Rendered scenes of the product in a home, shown as "In place" on its page. Never caption as a named site. */
  /** `title` and `detail` are the two lines shown on the photo on hover. */
  scenes?: { src: string; alt: string; caption: string; title: string; detail: string }[];
  /** How it connects to solar, the grid and the home, shown beside the scenes. */
  diagram?: HomeDiagram;
  variants?: HomeVariant[];
  specs: Spec[];
  features: string[];
  /** Typical appliances it runs during a power cut (catalogue). */
  powers?: Spec[];
  backup?: string;
  /** A pairing that makes a complete system. */
  pair?: string;
  /** Ids of home products it is made to work with (from the features and `pair` lines). */
  worksWith?: string[];
  idealFor?: string;
}

export interface HomeFamily {
  id: string;
  title: string;
  /** Label used in menus. */
  short: string;
  /** Very short label for the filter chips on /products/home. */
  chip: string;
  lead: string;
  warranty?: string;
  products: HomeProduct[];
}

/** The tallest home product (10 kW hybrid, 1,477 mm). Product photos drawn to scale are sized against it. */
export const HOME_SCALE_MM = 1477;

const dimensions = (s: HomeSize, label = "Dimensions"): Spec => [label, `W${s.w} × D${s.d} × H${s.h} mm`];

/**
 * Home scenes (owner, 28 Dec 2026). The off-grid inverter is matched to the 5 kVA model because
 * it is wired to a 5 kW Premium battery (48 V); the label strip on it was garbled in the supplied
 * render and was replaced with the one from the 5 kVA studio photo (owner request, 28 Dec 2026).
 */
const SCENES = {
  "1kva-inbuilt-hallway": { src: "/images/products/home/scenes/1kva-inbuilt-hallway.webp", alt: "Lith-On 1 kVA inverter with built-in battery on a hallway wall, with a living room behind", caption: "Wall-mounted in a hallway", title: "Hallway", detail: "1 kVA inverter with built-in battery" },
  "1kva-inbuilt-dining": { src: "/images/products/home/scenes/1kva-inbuilt-dining.webp", alt: "Lith-On 1 kVA inverter with built-in battery on a wall beside a dining area", caption: "Wall-mounted beside a dining area", title: "Dining area", detail: "1 kVA inverter with built-in battery" },
  "5kva-offgrid-in-store-room": { src: "/images/products/home/scenes/5kva-offgrid-in-store-room.webp", alt: "Lith-On 5 kVA off-grid inverter connected to a 5 kW Premium battery in a store room", caption: "5 kVA off-grid inverter (left) with the 5 kW Premium battery, in a store room", title: "Store room", detail: "5 kVA off-grid inverter and 5 kW Premium battery" },
  "5kva-offgrid-on-balcony": { src: "/images/products/home/scenes/5kva-offgrid-on-balcony.webp", alt: "Lith-On 5 kVA off-grid inverter and 5 kW Premium battery on a utility balcony beside a kitchen", caption: "5 kVA off-grid inverter (left) with the 5 kW Premium battery, on a utility balcony", title: "Utility balcony", detail: "5 kVA off-grid inverter and 5 kW Premium battery" },
  "hybrid-battery-store-room": { src: "/images/products/home/scenes/hybrid-battery-store-room.webp", alt: "Black Lith-On hybrid inverter with built-in battery on a store room wall", caption: "Wall-mounted in a store room", title: "Store room", detail: "Hybrid inverter with built-in battery" },
  "hybrid-battery-laundry": { src: "/images/products/home/scenes/hybrid-battery-laundry.webp", alt: "Black Lith-On hybrid inverter with built-in battery on a laundry room wall", caption: "Wall-mounted in a laundry room", title: "Laundry room", detail: "Hybrid inverter with built-in battery" },
  "hybrid-ip21-living-room": { src: "/images/products/home/scenes/hybrid-ip21-living-room.webp", alt: "Lith-On IP21 hybrid solar inverter on a wall above a 5 kW Premium battery, beside a living room", caption: "IP21 hybrid inverter (top) with the 5 kW Premium battery, beside a living room", title: "Living room", detail: "IP21 hybrid inverter and 5 kW Premium battery" },
  "hybrid-ip21-dining": { src: "/images/products/home/scenes/hybrid-ip21-dining.webp", alt: "Lith-On IP21 hybrid solar inverter connected to a 5 kW Premium battery, beside a dining area", caption: "IP21 hybrid inverter (top) with the 5 kW Premium battery, beside a dining area", title: "Dining area", detail: "IP21 hybrid inverter and 5 kW Premium battery" },
  "hybrid-ip54-utility-room": { src: "/images/products/home/scenes/hybrid-ip54-utility-room.webp", alt: "Lith-On IP54 hybrid solar inverter on a wall above a 5 kW Premium battery in a utility room", caption: "IP54 hybrid inverter (top) with the 5 kW Premium battery, in a utility room", title: "Utility room", detail: "IP54 hybrid inverter and 5 kW Premium battery" },
  "hybrid-ip54-store-room": { src: "/images/products/home/scenes/hybrid-ip54-store-room.webp", alt: "Lith-On IP54 hybrid solar inverter connected to a 5 kW Premium battery in a store room", caption: "IP54 hybrid inverter (top) with the 5 kW Premium battery, in a store room", title: "Store room", detail: "IP54 hybrid inverter and 5 kW Premium battery" },
} as const;

/** The same scene on the page of a product that is not the one pictured; the caption must say which model is. */
const sceneAs = (key: keyof typeof SCENES, caption: string) => ({ ...SCENES[key], caption });

/**
 * Connection diagrams (owner, 30 Dec 2026; originals in data-sources/home-diagrams-2026-12).
 * The text drawn into the supplied pictures was removed and is set here as real labels.
 */
const SOURCE_LABELS = [
  { text: "Solar", x: 30.5, y: 11 },
  { text: "Grid", x: 25.5, y: 87 },
];
const LOAD_LABELS = [{ text: "Home and appliances", x: 66, y: 10 }];

const DIAGRAMS = {
  inbuilt: {
    src: "/images/products/home/diagrams/inbuilt.webp",
    alt: "Diagram: solar panels and the grid connect to a white Lith-On inverter with built-in battery, which powers a home",
    caption: "Solar and the grid feed one unit, with the battery inside it. The unit powers the home.",
    labels: [...SOURCE_LABELS, { text: "Inverter + battery", x: 53, y: 17 }, { text: "Home and appliances", x: 67, y: 65 }],
  },
  "hybrid-battery": {
    src: "/images/products/home/diagrams/hybrid-battery.webp",
    alt: "Diagram: solar panels and the grid connect to a black Lith-On hybrid inverter with built-in battery, which powers a home and its appliances. The grid connection runs both ways",
    caption: "Solar and the grid feed one cabinet, with the battery inside it. The grid arrow points both ways because surplus solar can be exported.",
    labels: [...SOURCE_LABELS, { text: "Hybrid inverter + battery", x: 40, y: 18 }, ...LOAD_LABELS],
  },
  "hybrid-ip21": {
    src: "/images/products/home/diagrams/hybrid-ip21-v2.webp",
    alt: "Diagram: solar panels, the grid and a separate lithium battery connect to a Lith-On IP21 hybrid inverter, which powers a home and its appliances. The grid and battery connections run both ways",
    caption: "Solar, the grid and a separate lithium battery connect to the inverter. The grid arrow points both ways because surplus solar can be exported.",
    labels: [...SOURCE_LABELS, { text: "Hybrid inverter", x: 56, y: 20 }, { text: "Lithium battery", x: 61, y: 90 }, ...LOAD_LABELS],
  },
  "hybrid-ip54": {
    src: "/images/products/home/diagrams/hybrid-ip54-v2.webp",
    alt: "Diagram: solar panels, the grid and a separate lithium battery connect to a Lith-On IP54 hybrid inverter, which powers a home and its appliances. The grid connection runs both ways",
    caption: "Solar, the grid and a separate lithium battery connect to the inverter. The grid arrow points both ways because surplus solar can be exported.",
    labels: [...SOURCE_LABELS, { text: "Hybrid inverter", x: 56, y: 20 }, { text: "Lithium battery", x: 60.5, y: 92 }, ...LOAD_LABELS],
  },
} satisfies Record<string, HomeDiagram>;

const BATTERY_FEATURES = [
  "Grade-A LiFePO4 cells",
  "Built-in BMS protects against overcharge, over-discharge, short circuit, over-current and high temperature",
  "6,000+ charge cycles, 10+ years battery life",
  "Maintenance free: no water top-up, no acid",
];

const BUILT_IN_FEATURES = [
  "Pure sine wave output",
  "Built-in LiFePO4 battery with smart BMS",
  "6,000+ charge cycles",
  "Dedicated solar input",
  "Fast charging",
  "Wall-mount design with LCD display",
];

const HYBRID_FEATURES = [
  "Solar compatible with grid export (import and export with net metering)",
  "Built-in LiFePO4 battery, extendable with more batteries",
  "Home backup priority and smart energy management",
  "Multi-protection and advanced BMS",
];

const BUILT_IN_WARRANTY: Spec = ["Warranty", "5 years standard"];

export const HOME_FAMILIES: HomeFamily[] = [
  {
    id: "batteries",
    title: "Lithium batteries",
    short: "Lithium batteries",
    chip: "Batteries",
    lead: "LiFePO4 batteries that replace a lead-acid battery in the inverter you already have, or pair with a Lith-On inverter.",
    warranty: "5-year standard warranty",
    products: [
      {
        id: "1kw-battery",
        slug: "1kw-retrofit-battery",
        name: "1 kW retrofit battery",
        tagline: "Direct replacement for a 12 V lead-acid inverter battery",
        tags: ["12.8 V", "100 Ah", "1,280 Wh"],
        size: { w: 360, d: 143, h: 275 },
        imageFill: 0.903,
        image: "/images/products/home/1kw-battery/front.webp",
        alt: "Lith-On 12.8 V 100 Ah lithium battery, white steel case with a blue label and a red battery switch",
        // Studio photos, Dec 2026. Owner approval, 19 Dec 2026: VOLTY sitting on the 12.8 V battery as an extra image.
        gallery: [
          { src: "/images/products/home/1kw-battery/three-quarter-left.webp", alt: "Lith-On 12.8 V lithium battery from the front left, showing the carry handle" },
          { src: "/images/products/home/1kw-battery/side.webp", alt: "Side of the Lith-On 12.8 V lithium battery with two grab handles and the battery switch" },
          { src: "/images/vivek/volty/volty-on-12v-battery.webp", alt: "VOLTY, Lith-On's mascot, sitting on a Lith-On 12.8 V lithium battery" },
        ],
        specs: [
          ["Model", "NE-100012100"],
          ["Nominal voltage", "12.8 V"],
          ["Capacity", "100 Ah"],
          ["Energy", "1,280 Wh"],
          ["Usable energy", "95–97%"],
          ["Cells", "Grade-A LiFePO4 prismatic"],
          ["Cycle life", "6,000+"],
          ["Battery life", "10+ years"],
          ["Warranty", "5 years standard"],
          dimensions({ w: 360, d: 143, h: 275 }),
          ["Weight", "14.75 kg"],
        ],
        features: ["Direct replacement for a 12 V lead-acid inverter battery", ...BATTERY_FEATURES, "One battery outlasts 4 lead-acid replacements over 10+ years"],
      },
      {
        id: "2kw-battery",
        slug: "2-5kw-retrofit-battery",
        name: "2.5 kW retrofit battery",
        tagline: "Replaces a 24 V (2 × 12 V) lead-acid battery bank",
        tags: ["25.6 V", "100 Ah", "2,560 Wh"],
        size: { w: 383, d: 175, h: 321 },
        // Owner, 21 Dec 2026: the "2.5KW RETRO FIT" camera photos are the same shots as the 1 kW set; use them here too.
        imageFill: 0.913,
        image: "/images/products/home/1kw-battery/three-quarter-right.webp",
        alt: "Lith-On lithium retrofit battery, white steel case with a blue label and a red battery switch",
        gallery: [
          { src: "/images/products/home/1kw-battery/front.webp", alt: "Lith-On lithium retrofit battery from the front, showing the blue label" },
          { src: "/images/products/home/1kw-battery/side.webp", alt: "Side of the Lith-On lithium retrofit battery with two grab handles and the battery switch" },
        ],
        specs: [
          ["Model", "NE-100025100"],
          ["Nominal voltage", "25.6 V"],
          ["Capacity", "100 Ah"],
          ["Energy", "2,560 Wh usable"],
          ["Cells", "Grade-A LiFePO4"],
          ["Cycle life", "6,000+"],
          ["Battery life", "10+ years"],
          ["Warranty", "5 years standard"],
          dimensions({ w: 383, d: 175, h: 321 }),
          ["Weight", "25.20 kg"],
        ],
        features: ["Replaces a 24 V (2 × 12 V) lead-acid battery bank", ...BATTERY_FEATURES, "Outlasts up to 4 lead-acid replacements over 10+ years"],
      },
      {
        id: "5kw-eco",
        slug: "5kw-eco-battery",
        name: "5 kW lithium battery ECO",
        tagline: "Wall-mount battery that replaces 4 × 12 V 150 Ah lead-acid batteries",
        worksWith: ["5kva-offgrid"],
        tags: ["48 V / 51.2 V", "100 Ah", "Wall mount"],
        size: { w: 390, d: 185, h: 495 },
        imageFill: 0.947,
        image: "/images/products/home/5kw-eco/front-v2.webp",
        alt: "Lith-On 5 kW ECO wall-mount battery, a white panel with the Lith-On logo running down it",
        gallery: [
          { src: "/images/products/home/5kw-eco/three-quarter-v2.webp", alt: "Lith-On 5 kW ECO battery from the side, showing its black wall-mount frame" },
          { src: "/images/products/home/5kw-eco/lying-flat.webp", alt: "Lith-On 5 kW ECO battery lying flat, showing the handle, terminals and battery switch" },
        ],
        // No scene shows the ECO itself; these show the inverters it works with, wired to the Premium.
        scenes: [
          sceneAs("hybrid-ip21-living-room", "Shown with the 5 kW Premium battery. The ECO works with the same IP21 hybrid inverter."),
          sceneAs("5kva-offgrid-on-balcony", "Shown with the 5 kW Premium battery. The ECO works with the same 5 kVA off-grid inverter."),
        ],
        diagram: { ...DIAGRAMS["hybrid-ip21"], caption: "How a 5 kW battery connects to a hybrid inverter, with solar and the grid. The battery drawn is the 5 kW Premium." },
        variants: [
          { label: "48 V 100 Ah", specs: [["Nominal voltage", "48 V"], ["Usable energy", "4,800 Wh"]] },
          { label: "51.2 V 100 Ah", specs: [["Nominal voltage", "51.2 V"], ["Usable energy", "5,120 Wh"]] },
        ],
        specs: [
          ["Capacity", "100 Ah"],
          ["Cells", "Grade-A LiFePO4"],
          ["Cycle life", "6,000+"],
          ["Installation", "Wall mount"],
          ["Warranty", "5 years standard"],
          dimensions({ w: 390, d: 185, h: 495 }),
          ["Weight", "44.15 kg"],
        ],
        features: ["Replaces 4 × 12 V 150 Ah lead-acid batteries", ...BATTERY_FEATURES, "Value model for 48 V home and shop inverters"],
      },
      {
        id: "5kw-premium",
        slug: "5kw-premium-battery",
        name: "5 kW lithium battery Premium",
        tagline: "Wall-mount battery with an LCD display and 1C charge and discharge",
        worksWith: ["5kva-offgrid"],
        tags: ["48 V / 51.2 V", "100 Ah", "LCD display"],
        size: { w: 360, d: 210, h: 670 },
        imageFill: 0.96,
        image: "/images/products/home/5kw-premium/front-v2.webp",
        alt: "Lith-On 5 kW Premium wall-mount battery, white with a round display and side handle",
        gallery: [
          { src: "/images/products/home/5kw-premium/three-quarter-right-v2.webp", alt: "Lith-On 5 kW Premium battery from the front right, showing the battery switch and handle" },
          { src: "/images/products/home/5kw-premium/back.webp", alt: "Back of the Lith-On 5 kW Premium battery with its wall-mount rails" },
        ],
        scenes: [
          SCENES["hybrid-ip21-dining"],
          SCENES["5kva-offgrid-on-balcony"],
          SCENES["hybrid-ip54-store-room"],
          SCENES["5kva-offgrid-in-store-room"],
          SCENES["hybrid-ip21-living-room"],
          SCENES["hybrid-ip54-utility-room"],
        ],
        diagram: { ...DIAGRAMS["hybrid-ip21"], caption: "The 5 kW Premium battery connected to a hybrid inverter, with solar and the grid. The inverter charges the battery and draws on it to power the home." },
        variants: [
          { label: "48 V 100 Ah", specs: [["Nominal voltage", "48 V"], ["Energy", "4,800 Wh"], ["Charge voltage (max)", "54.7 V ±0.1 V"]] },
          { label: "51.2 V 100 Ah", specs: [["Nominal voltage", "51.2 V"], ["Energy", "5,120 Wh"], ["Charge voltage (max)", "58.4 V ±0.1 V"]] },
        ],
        specs: [
          ["Capacity", "100 Ah"],
          ["Max charge / discharge", "100 A (1C)"],
          ["Charge efficiency", "≥98%"],
          ["Self-discharge", "≤3% per 28 days"],
          ["Charge temperature", "0 to 45 °C"],
          ["Discharge temperature", "−20 to 60 °C"],
          ["Protection rating", "IP20"],
          ["Communication", "RS485, CAN 2.0"],
          ["Display", "LCD state of charge"],
          ["Warranty", "5 years standard"],
          dimensions({ w: 360, d: 210, h: 670 }),
          ["Weight", "51.55 kg"],
        ],
        features: ["Wall-mount cabinet with LCD display", ...BATTERY_FEATURES, "High-rate 1C charge and discharge", "Design life up to 15+ years at 25 °C"],
        pair: "Pair with the 5 kVA off-grid inverter to run 2 × 1.5-ton ACs plus fans and lights for 2 hours+.",
      },
      {
        id: "hv-battery",
        slug: "10kw-12kw-lfp-battery",
        name: "10 kW / 12 kW LFP battery",
        tagline: "High-voltage battery bank for the 7.5 kVA and 10 kVA off-grid inverters",
        worksWith: ["7kva-offgrid", "10kva-offgrid"],
        tags: ["96 V / 120 V", "100 Ah", "Stackable"],
        size: { w: 730, d: 185, h: 770 },
        imageFill: 0.955,
        image: "/images/products/home/hv-battery/front-v2.webp",
        alt: "Lith-On 10 kW / 12 kW LFP battery, a wide white cabinet with the Lith-On logo",
        // Owner, 21 Dec 2026: show both the wall cabinet ("power wall 10_12 kw" photos) and the earlier stacked
        // image until the owner confirms which one this model is. Specs still say floor standing, stackable.
        gallery: [
          { src: "/images/products/home/hv-battery/three-quarter-left-v2.webp", alt: "Lith-On 10 kW / 12 kW LFP battery from the front left, showing its black side and handles" },
          { src: "/images/products/home/hv-battery/terminals.webp", alt: "Underside of the Lith-On 10 kW / 12 kW LFP battery with its terminals, switch and fans" },
          { src: "/images/products/home/bat-stack.webp", alt: "Lith-On stackable battery: three white battery modules under a control unit with a display" },
        ],
        variants: [
          { label: "10 kW · 96 V", specs: [["Nominal voltage", "96 V"], ["Energy", "9,600 Wh"], ["Weight", "98 kg"]] },
          { label: "12 kW · 120 V", specs: [["Nominal voltage", "120 V"], ["Energy", "12,000 Wh"], ["Weight", "108 kg"]] },
        ],
        specs: [
          ["Capacity", "100 Ah"],
          ["Chemistry", "Lithium iron phosphate (LFP)"],
          ["Cycle life", "6,000+"],
          ["Installation", "Floor standing, stackable"],
          ["Warranty", "5 years standard"],
          dimensions({ w: 730, d: 185, h: 770 }),
        ],
        features: ["High-voltage battery bank for the 7.5 kVA and 10 kVA off-grid inverters", ...BATTERY_FEATURES],
      },
    ],
  },
  {
    id: "built-in",
    title: "Inverters with built-in battery",
    short: "Inverter with built-in battery",
    chip: "Inverter + battery",
    lead: "Off-grid solar inverter and LiFePO4 battery in one wall-mount unit. The simplest way to add backup to a home or shop.",
    warranty: "5-year standard warranty",
    products: [
      {
        id: "1kva-inbuilt",
        slug: "1kva-inverter-with-battery",
        name: "1 kVA inverter with built-in battery",
        tagline: "Runs fans, lights and a TV through a power cut, from one wall-mount unit",
        tags: ["1,000 VA", "12.8 V 100 Ah"],
        size: { w: 420, d: 180, h: 415 },
        imageFill: 0.931,
        image: "/images/products/home/1kva-inbuilt/front-v2.webp",
        alt: "Lith-On 1 kVA inverter with built-in battery, white with a round display",
        gallery: [
          { src: "/images/products/home/1kva-inbuilt/three-quarter-left-v2.webp", alt: "Side of the Lith-On 1 kVA inverter with the solar input, DC breaker and cooling grille" },
          { src: "/images/products/home/1kva-inbuilt/back-v2.webp", alt: "Back of the Lith-On 1 kVA inverter with its wall-mount rails" },
        ],
        scenes: [SCENES["1kva-inbuilt-hallway"], SCENES["1kva-inbuilt-dining"]],
        diagram: DIAGRAMS.inbuilt,
        specs: [
          ["Rating", "1,000 VA"],
          ["Built-in battery", "12.8 V 100 Ah LiFePO4"],
          ["Output", "Pure sine wave"],
          ["Cycle life", "6,000+"],
          ["Solar", "Dedicated solar input"],
          ["Mounting", "Wall mount"],
          BUILT_IN_WARRANTY,
          dimensions({ w: 420, d: 180, h: 415 }),
          ["Weight", "23 kg"],
        ],
        features: BUILT_IN_FEATURES,
        powers: [["Ceiling fans", "2–3"], ["LED TV", "1"], ["LED lights", "8–10"], ["RO purifier", "1"], ["Wi-Fi router", "1"]],
        backup: "Up to 3–4 hours",
      },
      {
        id: "2kva-inbuilt",
        slug: "2kva-inverter-with-battery",
        name: "2 kVA inverter with built-in battery",
        tagline: "Keeps a refrigerator, fans and lights running through a power cut",
        tags: ["2,000 VA", "25.6 V 100 Ah"],
        size: { w: 495, d: 208, h: 565 },
        imageFill: 0.951,
        image: "/images/products/home/2kva-3kva-inbuilt/front-v2.webp",
        alt: "Lith-On 2 kVA inverter with built-in battery, white with a round display",
        gallery: [
          { src: "/images/products/home/2kva-3kva-inbuilt/three-quarter-right-v2.webp", alt: "Side of the Lith-On 2 kVA inverter with its input and output terminals and breakers" },
          { src: "/images/products/home/2kva-3kva-inbuilt/back-v2.webp", alt: "Back of the Lith-On 2 kVA inverter with its wall-mount rails" },
        ],
        scenes: [
          sceneAs("1kva-inbuilt-hallway", "Wall-mounted in a hallway. The smaller 1 kVA model is shown."),
          sceneAs("1kva-inbuilt-dining", "Wall-mounted beside a dining area. The smaller 1 kVA model is shown."),
        ],
        diagram: DIAGRAMS.inbuilt,
        specs: [
          ["Rating", "2,000 VA"],
          ["Built-in battery", "25.6 V 100 Ah LiFePO4"],
          ["Output", "Pure sine wave"],
          ["Cycle life", "6,000+"],
          ["Solar", "Dedicated solar input"],
          ["Mounting", "Wall mount"],
          BUILT_IN_WARRANTY,
          dimensions({ w: 495, d: 208, h: 565 }),
          ["Weight", "43.45 kg"],
        ],
        features: BUILT_IN_FEATURES,
        powers: [["Ceiling fans", "2–3"], ["LED TV", "1"], ["LED lights", "8–10"], ["RO purifier", "1"], ["Wi-Fi router", "1"], ["Refrigerator", "1"]],
        backup: "Up to 3 hours",
      },
      {
        id: "3kva-inbuilt",
        slug: "3kva-inverter-with-battery",
        name: "3 kVA inverter with built-in battery",
        tagline: "Runs a refrigerator, four fans and a 500 W extra load through a power cut",
        tags: ["3,000 VA", "25.6 V 100 Ah"],
        size: { w: 495, d: 208, h: 565 },
        imageFill: 0.951,
        image: "/images/products/home/2kva-3kva-inbuilt/three-quarter-left-v2.webp",
        alt: "Lith-On 3 kVA inverter with built-in battery, white with a round display and a black side panel",
        gallery: [
          { src: "/images/products/home/2kva-3kva-inbuilt/front-v2.webp", alt: "Lith-On 3 kVA inverter with built-in battery from the front" },
          { src: "/images/products/home/2kva-3kva-inbuilt/three-quarter-right-v2.webp", alt: "Side of the Lith-On 3 kVA inverter with its input and output terminals and breakers" },
        ],
        scenes: [
          sceneAs("1kva-inbuilt-dining", "Wall-mounted beside a dining area. The smaller 1 kVA model is shown."),
          sceneAs("1kva-inbuilt-hallway", "Wall-mounted in a hallway. The smaller 1 kVA model is shown."),
        ],
        diagram: DIAGRAMS.inbuilt,
        specs: [
          ["Rating", "3,000 VA"],
          ["Built-in battery", "25.6 V 100 Ah LiFePO4"],
          ["Output", "Pure sine wave"],
          ["Cycle life", "6,000+"],
          ["Solar", "Dedicated solar input"],
          ["Mounting", "Wall mount"],
          BUILT_IN_WARRANTY,
          dimensions({ w: 495, d: 208, h: 565 }),
          ["Weight", "43.45 kg"],
        ],
        features: BUILT_IN_FEATURES,
        powers: [["Ceiling fans", "4"], ["LED TV", "1"], ["LED lights", "10"], ["RO purifier", "1"], ["Wi-Fi router", "1"], ["Refrigerator", "1"], ["Extra load", "500 W"]],
        backup: "Up to 3 hours",
      },
    ],
  },
  {
    id: "off-grid",
    title: "Off-grid inverters",
    short: "Off-grid inverters",
    chip: "Off-grid inverters",
    lead: "Pure sine wave inverters for 48 V, 96 V and 120 V lithium battery banks, for larger homes, shops and offices. Battery sold separately.",
    products: [
      {
        id: "5kva-offgrid",
        slug: "5kva-off-grid-inverter",
        name: "5 kVA off-grid inverter",
        tagline: "Pure sine wave inverter with a built-in MPPT solar charge controller",
        worksWith: ["5kw-premium", "5kw-eco"],
        tags: ["5,000 VA", "48 V / 51.2 V", "MPPT"],
        size: { w: 300, d: 415, h: 630 },
        imageFill: 0.955,
        image: "/images/products/home/5kva-offgrid/front.webp",
        alt: "Lith-On 5 kVA MPPT off-grid inverter, a ventilated cabinet with an LCD panel",
        gallery: [
          { src: "/images/products/home/5kva-offgrid/three-quarter.webp", alt: "Lith-On 5 kVA off-grid inverter from the front left" },
          { src: "/images/products/home/5kva-offgrid/back.webp", alt: "Back of the Lith-On off-grid inverter with three cooling fans, battery cables and isolator" },
        ],
        scenes: [SCENES["5kva-offgrid-in-store-room"], SCENES["5kva-offgrid-on-balcony"]],
        specs: [
          ["Rating", "5,000 VA"],
          ["Battery voltage", "48 V / 51.2 V"],
          ["Output", "Pure sine wave"],
          ["Solar charging", "MPPT"],
          ["Battery", "Lithium (LFP) compatible"],
          dimensions({ w: 300, d: 415, h: 630 }),
          ["Weight", "48 kg"],
        ],
        features: ["100% pure sine wave output", "Built-in MPPT solar charge controller", "Works with the 5 kW ECO and Premium lithium batteries", "Runs heavy-duty loads during power cuts"],
        pair: "With the 5 kW Premium battery it runs 2 × 1.5-ton ACs plus fans and lights for 2 hours+.",
      },
      {
        id: "7kva-offgrid",
        slug: "7-5kva-off-grid-inverter",
        name: "7.5 kVA off-grid inverter",
        tagline: "Pure sine wave inverter for a 96 V lithium battery bank",
        worksWith: ["hv-battery"],
        tags: ["7,500 VA", "96 V"],
        size: { w: 300, d: 415, h: 630 },
        imageFill: 0.955,
        image: "/images/products/home/7kva-offgrid/front.webp",
        alt: "Lith-On 7.5 kVA MPPT off-grid inverter, a ventilated cabinet with an LCD panel",
        gallery: [
          { src: "/images/products/home/7kva-offgrid/three-quarter.webp", alt: "Lith-On 7.5 kVA off-grid inverter from the front left" },
          { src: "/images/products/home/5kva-offgrid/back.webp", alt: "Back of the Lith-On off-grid inverter cabinet with three cooling fans, battery cables and isolator" },
        ],
        scenes: [sceneAs("5kva-offgrid-on-balcony", "On a utility balcony. The 5 kVA model is shown with its 5 kW Premium battery; the 7.5 kVA cabinet is the same size and pairs with the 10 kW 96 V battery.")],
        specs: [
          ["Rating", "7,500 VA"],
          ["Battery voltage", "96 V"],
          ["Output", "Pure sine wave"],
          ["Battery", "Lithium (LFP) compatible"],
          dimensions({ w: 300, d: 415, h: 630 }),
          ["Weight", "65 kg"],
        ],
        features: ["Pure sine wave output for sensitive loads", "Pairs with the 10 kW 96 V LFP battery", "For large homes, shops and offices"],
      },
      {
        id: "10kva-offgrid",
        slug: "10kva-off-grid-inverter",
        name: "10 kVA off-grid inverter",
        tagline: "Pure sine wave inverter for a 120 V lithium battery bank",
        worksWith: ["hv-battery"],
        tags: ["10,000 VA", "120 V"],
        size: { w: 300, d: 415, h: 630 },
        imageFill: 0.955,
        image: "/images/products/home/10kva-offgrid/front.webp",
        alt: "Lith-On 10 kVA MPPT off-grid inverter, a ventilated cabinet with an LCD panel",
        gallery: [
          { src: "/images/products/home/10kva-offgrid/three-quarter.webp", alt: "Lith-On 10 kVA off-grid inverter from the front left" },
          { src: "/images/products/home/5kva-offgrid/back.webp", alt: "Back of the Lith-On off-grid inverter cabinet with three cooling fans, battery cables and isolator" },
        ],
        scenes: [sceneAs("5kva-offgrid-on-balcony", "On a utility balcony. The 5 kVA model is shown with its 5 kW Premium battery; the 10 kVA cabinet is the same size and pairs with the 12 kW 120 V battery.")],
        specs: [
          ["Rating", "10,000 VA"],
          ["Battery voltage", "120 V"],
          ["Output", "Pure sine wave"],
          ["Battery", "Lithium (LFP) compatible"],
          dimensions({ w: 300, d: 415, h: 630 }),
          ["Weight", "73.55 kg"],
        ],
        features: ["Pure sine wave output", "Pairs with the 12 kW 120 V LFP battery", "A quieter alternative to a diesel generator", "For large homes, offices, clinics and small industries"],
      },
    ],
  },
  {
    id: "hybrid-battery",
    title: "Hybrid inverters with built-in battery",
    short: "Hybrid with built-in battery",
    chip: "Hybrid + battery",
    lead: "Solar, battery and grid in one cabinet, with grid export for net metering. For homes that have solar or plan to add it.",
    warranty: "5-year warranty",
    products: [
      {
        id: "3kw-hybrid-battery",
        slug: "3-6kw-hybrid-inverter-with-battery",
        name: "3.6 kW hybrid inverter with battery",
        tagline: "Solar, battery and grid in one cabinet, with a choice of two battery sizes",
        tags: ["3.6 kW", "24 V", "Grid export"],
        size: { w: 600, d: 227, h: 805 },
        imageFill: 0.96,
        image: "/images/products/home/3-5kw-hybrid-battery/front.webp",
        alt: "Lith-On 3.6 kW hybrid inverter with built-in battery, a black cabinet with a round display",
        gallery: [
          { src: "/images/products/home/3-5kw-hybrid-battery/three-quarter.webp", alt: "Lith-On hybrid inverter with built-in battery from the front left, showing a side handle" },
        ],
        scenes: [SCENES["hybrid-battery-store-room"], SCENES["hybrid-battery-laundry"]],
        diagram: DIAGRAMS["hybrid-battery"],
        variants: [
          { label: "25.6 V 100 Ah", specs: [["Built-in battery", "25.6 V 100 Ah LiFePO4 (2.56 kWh)"]] },
          { label: "25.6 V 200 Ah", specs: [["Built-in battery", "25.6 V 200 Ah LiFePO4 (5.12 kWh)"]] },
        ],
        specs: [
          ["Rated power", "3.6 kW"],
          ["System voltage", "24 V"],
          ["AC output", "230 V, 50 Hz"],
          ["Grid export", "Yes, net metering ready"],
          ["Communication", "RS485 / CAN / Wi-Fi"],
          ["Parallel capability", "Yes"],
          ["Warranty", "5 years"],
          dimensions({ w: 600, d: 227, h: 805 }),
          ["Weight", "44.15 kg"],
        ],
        features: HYBRID_FEATURES,
        idealFor: "Homes, villas, shops, offices",
      },
      {
        id: "5kw-hybrid-battery",
        slug: "5-5kw-hybrid-inverter-with-battery",
        name: "5.5 kW hybrid inverter with battery",
        tagline: "Solar, battery and grid in one cabinet, with up to 6,500 W of solar input",
        tags: ["5.5 kW", "48 V 100 Ah", "Grid export"],
        size: { w: 600, d: 227, h: 805 },
        imageFill: 0.961,
        image: "/images/products/home/3-5kw-hybrid-battery/three-quarter.webp",
        alt: "Lith-On 5.5 kW hybrid inverter with built-in battery, a black cabinet with a side handle and a round display",
        gallery: [
          { src: "/images/products/home/3-5kw-hybrid-battery/front.webp", alt: "Lith-On hybrid inverter with built-in battery from the front" },
        ],
        scenes: [SCENES["hybrid-battery-laundry"], SCENES["hybrid-battery-store-room"]],
        diagram: DIAGRAMS["hybrid-battery"],
        specs: [
          ["Rated power", "5.5 kW"],
          ["Built-in battery", "48 V 100 Ah LiFePO4"],
          ["Max PV input", "6,500 W"],
          ["PV voltage range", "120–500 V DC"],
          ["MPPT range", "120–450 V DC"],
          ["MPPT channels", "2"],
          ["AC output", "230 V, 50 Hz"],
          ["Max charge / discharge", "100 A / 100 A"],
          ["Communication", "RS485 / CAN / Wi-Fi"],
          ["Parallel", "Up to 6 units"],
          ["Grid export", "Yes"],
          ["Efficiency (max)", ">95%"],
          ["Warranty", "5 years"],
          dimensions({ w: 600, d: 227, h: 805 }),
          ["Weight", "62.70 kg"],
        ],
        features: HYBRID_FEATURES,
        idealFor: "Homes, farmhouses, shops, offices, remote areas",
      },
      {
        id: "10kw-hybrid-battery",
        slug: "10kw-hybrid-inverter-with-battery",
        name: "10 kW hybrid inverter with battery",
        tagline: "Solar, battery and grid in one cabinet, with up to 13,000 W of solar input",
        tags: ["10 kW", "48 V 200 Ah", "Grid export"],
        size: { w: 693, d: 200, h: 1477 },
        imageFill: 0.961,
        image: "/images/products/home/10kw-hybrid-battery/front.webp",
        alt: "Lith-On hybrid inverter with built-in battery, a tall black cabinet with a round display",
        diagram: { ...DIAGRAMS["hybrid-battery"], caption: `${DIAGRAMS["hybrid-battery"].caption} The 10 kW cabinet is taller than the one drawn.` },
        specs: [
          ["Rated power", "10 kW"],
          ["Built-in battery", "48 V 200 Ah LiFePO4"],
          ["Max PV input", "13,000 W"],
          ["PV voltage range", "200–500 V DC"],
          ["MPPT range", "200–450 V DC"],
          ["MPPT channels", "2"],
          ["AC output", "230 V, 50 Hz"],
          ["Max charge / discharge", "200 A / 200 A"],
          ["Communication", "RS485 / CAN / Wi-Fi"],
          ["Parallel", "Up to 6 units"],
          ["Grid export", "Yes"],
          ["Efficiency (max)", ">95%"],
          ["Warranty", "5 years"],
          dimensions({ w: 693, d: 200, h: 1477 }),
          ["Weight", "109.55 kg"],
        ],
        features: HYBRID_FEATURES,
        idealFor: "Large homes, commercial buildings, institutions, factories",
      },
    ],
  },
  {
    id: "hybrid",
    title: "Hybrid solar inverters",
    short: "Hybrid solar inverters",
    chip: "Hybrid inverters",
    lead: "Single-phase hybrid inverters with grid export. Pair with a Lith-On 24 V or 48 V lithium battery, sold separately.",
    warranty: "5-year warranty",
    products: [
      {
        id: "hybrid-ip21",
        slug: "hybrid-solar-inverter-ip21",
        name: "Hybrid solar inverter IP21",
        tagline: "Solar, battery and grid in one indoor inverter, in three ratings",
        worksWith: ["2kw-battery", "5kw-eco", "5kw-premium"],
        tags: ["3.6–10 kW", "Grid export", "Indoor"],
        image: "/images/products/home/hybrid-ip21/front.webp",
        alt: "Lith-On hybrid solar inverter IP21, a white wall-mount unit with a display panel",
        gallery: [
          { src: "/images/products/home/hybrid-ip21/back.webp", alt: "Underside of the Lith-On IP21 hybrid inverter with its AC, PV and battery terminals" },
        ],
        scenes: [SCENES["hybrid-ip21-living-room"], SCENES["hybrid-ip21-dining"]],
        diagram: DIAGRAMS["hybrid-ip21"],
        variants: [
          { label: "NE3624HF · 3.6 kW", specs: [["Model", "NE3624HF"], ["Rating", "3.6 kW"], ["Battery voltage", "24 V"]] },
          { label: "NE6248HFP · 6.2 kW", specs: [["Model", "NE6248HFP"], ["Rating", "6.2 kW"], ["Battery voltage", "48 V"]] },
          { label: "NE10048HFP · 10 kW", specs: [["Model", "NE10048HFP"], ["Rating", "10 kW"], ["Battery voltage", "48 V"]] },
        ],
        specs: [
          ["Phase", "Single phase"],
          ["Enclosure", "IP21, indoor"],
          ["Grid export", "Yes"],
          ["Warranty", "5 years"],
          dimensions({ w: 305, d: 120, h: 360 }, "Dimensions (3.6 kW)"),
          ["Weight (3.6 kW)", "7 kg"],
        ],
        features: ["Solar, battery and grid in one inverter", "Exports surplus solar to the grid", "Works with Lith-On 24 V and 48 V lithium batteries"],
      },
      {
        id: "hybrid-ip54",
        slug: "hybrid-solar-inverter-ip54",
        name: "Hybrid solar inverter IP54",
        tagline: "Solar, battery and grid in one inverter, for dusty and humid sites",
        worksWith: ["2kw-battery", "5kw-eco", "5kw-premium"],
        tags: ["4.2–6.2 kW", "Grid export", "IP54"],
        size: { w: 360, d: 120, h: 490 },
        imageFill: 0.96,
        image: "/images/products/home/hybrid-ip54/front.webp",
        alt: "Lith-On hybrid solar inverter IP54, a white wall-mount unit with a display panel",
        gallery: [
          { src: "/images/products/home/hybrid-ip54/three-quarter-left.webp", alt: "Lith-On IP54 hybrid inverter from the front left, showing its black cooling side" },
          { src: "/images/products/home/hybrid-ip54/three-quarter-right.webp", alt: "Lith-On IP54 hybrid inverter from the front right" },
        ],
        scenes: [SCENES["hybrid-ip54-utility-room"], SCENES["hybrid-ip54-store-room"]],
        diagram: DIAGRAMS["hybrid-ip54"],
        variants: [
          { label: "4.2 kW · 24 V", specs: [["Rating", "4.2 kW"], ["Battery voltage", "24 V"]] },
          { label: "6.2 kW · 48 V", specs: [["Rating", "6.2 kW"], ["Battery voltage", "48 V"]] },
        ],
        specs: [
          ["Phase", "Single phase"],
          ["Enclosure", "IP54, dust and splash protected"],
          ["Grid export", "Yes"],
          ["Warranty", "5 years"],
          dimensions({ w: 360, d: 120, h: 490 }),
          ["Weight", "11.70 kg"],
        ],
        features: ["IP54 enclosure for dusty and humid sites", "Exports surplus solar to the grid", "Works with Lith-On 24 V and 48 V lithium batteries"],
      },
    ],
  },
  {
    /* Not in the Dec 2026 price list; shown last on owner instruction (7 Dec 2026). */
    id: "more",
    title: "More from Lith-On",
    short: "Stackable inverter and e-rickshaw",
    chip: "More",
    lead: "A stackable inverter system for bigger loads and a lithium battery for e-rickshaws. Ask us about availability.",
    products: [
      {
        id: "stackable-inverter",
        slug: "stackable-inverter-system",
        name: "Stackable inverter system",
        tagline: "An inverter that grows with your load, up to 7 battery modules",
        tags: ["10–35 kVA", "Up to 7 batteries"],
        image: "/images/products/home/stackable-inverter/front-v2.webp",
        alt: "Lith-On stackable inverter system: an inverter unit with a display on top of three battery modules",
        gallery: [
          { src: "/images/products/home/stackable-inverter/three-quarter-right-v2.webp", alt: "Lith-On stackable inverter system from the front right, on castor wheels" },
          { src: "/images/products/home/stackable-inverter/connections.webp", alt: "Side of the Lith-On stackable inverter system with its breakers and module connections" },
        ],
        specs: [
          ["Rating", "10–35 kVA"],
          ["Batteries", "Add up to 7 battery modules"],
          ["Usable energy", "95–97%"],
          ["Replaces", "Diesel generators up to 50 kVA"],
        ],
        features: ["Grows with your load: add battery modules as you need them", "A silent alternative to a diesel generator", "For large homes, shops, offices and small industries"],
      },
      {
        id: "erickshaw",
        slug: "e-rickshaw-battery",
        name: "5 kW e-rickshaw battery",
        tagline: "LiFePO4 battery that replaces 4 × 150 Ah lead-acid batteries",
        tags: ["51.2 V", "LiFePO4", "3,500+ cycles"],
        image: "/images/products/home/erickshaw-battery.webp",
        alt: "Lith-On e-rickshaw battery pack in a grey steel case with two handles",
        specs: [
          ["Nominal voltage", "51.2 V"],
          ["Capacity", "86 Ah to 200 Ah LiFePO4"],
          ["BMS", "Embedded"],
          ["Cycle life", "3,500+"],
          ["Replaces", "4 × 150 Ah lead-acid batteries"],
        ],
        features: ["Same or more mileage than lead-acid", "Lighter and more compact", "Faster charging", "Maintenance free"],
      },
    ],
  },
];

/** Every home product, flat, in page order. */
export const HOME_PRODUCTS: HomeProduct[] = HOME_FAMILIES.flatMap((f) => f.products);

export const homeProduct = (id: string) => HOME_PRODUCTS.find((p) => p.id === id);

export const homeProductBySlug = (slug: string) => HOME_PRODUCTS.find((p) => p.slug === slug);

export const homeFamilyOf = (p: HomeProduct) => HOME_FAMILIES.find((f) => f.products.includes(p));

export const homeProductPath = (p: HomeProduct) => `/products/${p.slug}`;

/** "1 kVA inverter…" → "1 kVA"; "10 kW / 12 kW LFP battery" → "10 kW / 12 kW" (shown as "10 / 12 kW" so it fits one line). */
const RATING = /^(\d[\d.]* k(?:W|VA)(?: \/ \d[\d.]* kW)?)\s/;

/** Headline figure (the rating in the name, otherwise the first tag) and the remaining short facts. */
export function homeRating(p: HomeProduct): { figure: string; facts: string[] } {
  const figure = RATING.exec(p.name)?.[1].replace(" kW / ", " / ") ?? p.tags[0];
  return { figure, facts: p.tags.filter((t) => t !== figure) };
}

/* ---------- WhatsApp ---------- */

export const WHATSAPP_NUMBER = "917000013009";

export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const HOME_WHATSAPP_MESSAGE = "Hello Lith-On, I would like to know more about your lithium batteries and inverters for my home or shop.";

export const productWhatsappLink = (name: string) => whatsappLink(`Hello Lith-On, I am interested in the ${name}. Please share details and the nearest dealer.`);

/* ---------- Backup finder (data-sources/lith-on-reco) ---------- */

export interface Appliance {
  key: string;
  name: string;
  watts: number;
  /** Start-up surge multiple for motor loads. */
  surge?: number;
  /** Listed under "More appliances". */
  extra?: boolean;
}

export const APPLIANCES: Appliance[] = [
  { key: "led", name: "LED bulb", watts: 9 },
  { key: "fan", name: "Ceiling fan", watts: 75 },
  { key: "tv", name: "LED TV", watts: 80 },
  { key: "router", name: "Wi-Fi router", watts: 12 },
  { key: "fridge", name: "Refrigerator", watts: 180, surge: 3 },
  { key: "cooler", name: "Air cooler", watts: 180 },
  { key: "ro", name: "RO purifier", watts: 40 },
  { key: "ac15", name: "1.5-ton AC", watts: 1500, surge: 2 },
  { key: "tube", name: "LED tube light", watts: 20, extra: true },
  { key: "bldc", name: "BLDC fan", watts: 30, extra: true },
  { key: "laptop", name: "Laptop", watts: 65, extra: true },
  { key: "pc", name: "Desktop PC", watts: 200, extra: true },
  { key: "cctv", name: "CCTV, 4 cameras", watts: 40, extra: true },
  { key: "mixer", name: "Mixer grinder", watts: 500, surge: 1.5, extra: true },
  { key: "wash", name: "Washing machine", watts: 500, surge: 2, extra: true },
  { key: "pump", name: "Water pump, 1 HP", watts: 750, surge: 3, extra: true },
  { key: "micro", name: "Microwave", watts: 1200, extra: true },
  { key: "ac1", name: "1-ton AC", watts: 1000, surge: 2, extra: true },
];

export type Load = Record<string, number>;

export const LOAD_PRESETS: { name: string; load: Load }[] = [
  { name: "1 BHK essentials", load: { led: 4, fan: 2, tv: 1, router: 1 } },
  { name: "2–3 BHK home", load: { led: 8, fan: 4, tv: 1, router: 1, fridge: 1, ro: 1 } },
  { name: "Home with AC", load: { led: 8, fan: 3, tv: 1, router: 1, fridge: 1, ac15: 1 } },
  { name: "Shop or office", load: { tube: 6, fan: 4, pc: 3, router: 1, cctv: 1, ac15: 1 } },
];

/** Complete systems: continuous output in W (kVA × 0.8 for off-grid) and battery energy in Wh. */
export interface HomeSystem {
  productId: string;
  watts: number;
  wh: number;
  note?: string;
}

export const HOME_SYSTEMS: HomeSystem[] = [
  { productId: "1kva-inbuilt", watts: 800, wh: 1280 },
  { productId: "2kva-inbuilt", watts: 1600, wh: 2560 },
  { productId: "3kva-inbuilt", watts: 2400, wh: 2560 },
  { productId: "3kw-hybrid-battery", watts: 3600, wh: 2560, note: "With the 25.6 V 100 Ah battery" },
  { productId: "3kw-hybrid-battery", watts: 3600, wh: 5120, note: "With the 25.6 V 200 Ah battery" },
  { productId: "5kva-offgrid", watts: 4000, wh: 5120, note: "With the 5 kW Premium battery, 51.2 V" },
  { productId: "5kw-hybrid-battery", watts: 5500, wh: 4800 },
  { productId: "7kva-offgrid", watts: 6000, wh: 9600, note: "With the 10 kW LFP battery, 96 V" },
  { productId: "10kva-offgrid", watts: 8000, wh: 12_000, note: "With the 12 kW LFP battery, 120 V" },
  { productId: "10kw-hybrid-battery", watts: 10_000, wh: 9600 },
];

/* ---------- Clients (dealer proposal, slide 2; names as text, no logos) ---------- */

export const CLIENTS = {
  government: ["Indian Army", "NTPC", "RVUNL", "SECI", "MSETCL", "ITI Limited"],
  industry: ["RSPL Group", "Microtek", "Jio-bp", "SELCO", "Mineralia Impex", "Kajaria Ceramics", "Tierra Surfaces", "SPRP", "Comeron", "Livguard"],
} as const;
