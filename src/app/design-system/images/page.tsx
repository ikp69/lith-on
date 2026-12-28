import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Internal: the new image set in data-sources/lith-on-vivek (copied to
 * public/images/vivek) beside the image each one would replace on the live site,
 * for the owner to approve slot by slot. The "shoot" group holds the factory
 * photoshoot pictures approved on 28 Dec 2026.
 * Not linked from the site, not indexed.
 */
export const metadata: Metadata = {
  title: "Image swap review (internal)",
  robots: { index: false, follow: false },
};

const V = "/images/vivek";

type Verdict = "swap" | "fills" | "confirm" | "keep";

const VERDICT: Record<Verdict, { label: string; className: string }> = {
  swap: { label: "Straight swap", className: "bg-lithon-blue text-white" },
  fills: { label: "Fills an empty slot", className: "border border-lithon-blue text-lithon-blue" },
  confirm: { label: "Needs your decision", className: "bg-ink text-white" },
  keep: { label: "Keep current", className: "border border-line text-ink-3" },
};

type Slot = {
  id: string;
  title: string;
  where: string;
  /** null: the slot is empty today or shows a "Photo needed" frame. */
  current: string | null;
  currentNote?: string;
  candidates: string[];
  verdict: Verdict;
  note: string;
  /** "cutout" shows white-background product shots contained; "scene" fills the frame. */
  kind: "cutout" | "scene";
};

type Group = { id: string; title: string; intro: string; slots: Slot[] };

const GROUPS: Group[] = [
  {
    id: "shoot",
    title: "Factory photoshoot: more photos (28 Dec 2026)",
    intro:
      "Pictures from the factory photoshoot, approved by the owner and live since 28 Dec 2026. “Before” shows what each slot had.",
    slots: [
      {
        id: "shoot-tele-rack",
        title: "Tele-Rack 100: first product photo",
        where: "/products/tele-rack-100, its catalogue cards, and the telecom section on /solutions",
        current: null,
        currentNote: "Photo needed",
        candidates: ["/images/products/rack/tele-rack-module.webp", "/images/products/rack/tele-rack-cabinet.webp", "/images/products/rack/rack-modules.webp"],
        verdict: "fills",
        note: "Owner confirmed these are the Tele-Rack 100. Two cut-outs for the product page and catalogue, and one photo in its rack.",
        kind: "cutout",
      },
      {
        id: "shoot-home-inside",
        title: "Home battery: open pack and finished pack",
        where: "New slot on /products/home, under “What is inside a home battery”",
        current: null,
        currentNote: "No photo today, only the interactive teardown",
        candidates: ["/images/factory/line/open-pack.webp", "/images/factory/line/finished-pack.webp"],
        verdict: "fills",
        note: "Real photos of the 5 kW Premium below the teardown figure. The round display matches its studio photo.",
        kind: "cutout",
      },
      {
        id: "shoot-warranty",
        title: "Diagnostics and spare parts",
        where: "New slot on /warranty-and-support#parts",
        current: null,
        currentNote: "No photo today",
        candidates: ["/images/factory/line/bms-board-check.webp"],
        verdict: "fills",
        note: "A technician checking a BMS board, beside the text saying BMS boards ship from the Ghaziabad plant.",
        kind: "cutout",
      },
      {
        id: "shoot-certifications",
        title: "Tested in-house",
        where: "New slot on /certifications, in “Testing and documentation”",
        current: null,
        currentNote: "No photo today",
        candidates: ["/images/factory/line/cell-data-operator.webp"],
        verdict: "fills",
        note: "An operator recording cell test data.",
        kind: "scene",
      },
      {
        id: "shoot-distributor",
        title: "Supply from the Ghaziabad plant",
        where: "New slot on /distributor, in “Why partner with Lith-On”",
        current: null,
        currentNote: "No photo today",
        candidates: ["/images/factory/line/closing-pack.webp"],
        verdict: "fills",
        note: "A technician fitting the cover on a finished battery. Cropped to leave out the station sign, which is misspelled (“Enclosuer”).",
        kind: "scene",
      },
      {
        id: "shoot-double-door",
        title: "Double-door cabinet",
        where: "/services, in “Field service”; as a cut-out, the product image of Solar-Hybrid 500",
        current: null,
        currentNote: "No photo today",
        candidates: ["/images/factory/line/double-door-cabinet.webp", "/images/products/ci-double-door-cabinet.webp"],
        verdict: "fills",
        note: "Owner: this is a C&I product. Solar-Hybrid 500 was the C&I product without an image.",
        kind: "cutout",
      },
    ],
  },
  {
    id: "cutouts",
    title: "Product cut-outs",
    intro:
      "White-background product shots. Each catalogue image is used in up to eight places, so one file change updates every one of them.",
    slots: [
      {
        id: "lithon-50",
        title: "Lith-On-50",
        where:
          "Homepage product row and Why Lith-On tabs, products menu, /products lineup, /products/lithon-50 (src/data/products.ts, navigation.ts, HomeProducts, WhyLithOnTabs, ProductsLineup)",
        current: "/images/products/catalogue/lithon-50.webp",
        candidates: [`${V}/products/lithon-50-angle-left-square.webp`, `${V}/products/lithon-50-angle-right-square.webp`],
        verdict: "swap",
        note: "Same cabinet, sharper and evenly lit. Pick left or right angle; the current file faces left.",
        kind: "cutout",
      },
      {
        id: "lt215",
        title: "Lith-On C&I 261 kWh (file name lt215)",
        where: "Same places as above, plus /products/ci-261 and the mode diagram on /technology (ModeDiagram.tsx)",
        current: "/images/products/catalogue/lt215.webp",
        candidates: [`${V}/products/lt215-front-square.webp`, `${V}/products/lt215-angle-square.webp`],
        verdict: "swap",
        note: "Same cabinet. The front view matches the current framing; the angled view shows the side logo.",
        kind: "cutout",
      },
      {
        id: "magna",
        title: "Magna C&I 260",
        where: "Same places, plus the homepage audience panels (HomeAudienceDoors, HomeAudienceSplit) and /products/magna-ci-215",
        current: "/images/products/catalogue/magna-ci-260.webp",
        candidates: [`${V}/products/magna-ci-260-angle-square.webp`],
        verdict: "swap",
        note: "Same cabinet with display panel, from a slightly wider angle.",
        kind: "cutout",
      },
      {
        id: "max",
        title: "Max-20HC container",
        where: "Same places, plus the /grid-services hero and spec panel, and /products/max-20hc",
        current: "/images/products/catalogue/max-20hc-5000.webp",
        candidates: [
          `${V}/products/max-20hc-front-wide.webp`,
          `${V}/products/max-20hc-angle-wide.webp`,
          `${V}/products/max-20hc-front-square.webp`,
          `${V}/products/max-20hc-angle-square.webp`,
        ],
        verdict: "confirm",
        note: "The new renders do not say whether they show the 5000 or the 3440 (/products/max-20hc-3440 has its own photo). Confirm the model before swapping. Wide files suit container slots, square files the cabinet-sized cards.",
        kind: "cutout",
      },
      {
        id: "max-3440",
        title: "Max-20HC-3440",
        where: "/products/max-20hc-3440",
        current: "/images/products/catalogue/max-20hc-3440.webp",
        candidates: [`${V}/products/max-20hc-front-wide.webp`],
        verdict: "confirm",
        note: "Only if the owner says the new renders are the 3440. Otherwise keep current.",
        kind: "cutout",
      },
    ],
  },
  {
    id: "sectors",
    title: "Sector scenes on /industries",
    intro:
      "Each sector section on /industries has one landscape frame (16:10). Two sectors show a \"Photo needed\" frame today.",
    slots: [
      {
        id: "industrial",
        title: "Manufacturing",
        where: "/industries#manufacturing (industries/industrial-sector.webp)",
        current: "/images/industries/industrial-sector.webp",
        candidates: [`${V}/sectors/industrial-plant-bess.webp`],
        verdict: "swap",
        note: "Same idea, with Lith-On branded cabinets and a brighter plant front.",
        kind: "scene",
      },
      {
        id: "commercial",
        title: "Commercial and offices",
        where: "/industries#commercial (industries/commercial-sector.webp)",
        current: "/images/industries/commercial-sector.webp",
        candidates: [`${V}/sectors/commercial-office-bess.webp`],
        verdict: "swap",
        note: "Office tower with a branded cabinet shelter.",
        kind: "scene",
      },
      {
        id: "hospital",
        title: "Healthcare",
        where: "/industries#healthcare (industries/hospital-sector.webp)",
        current: "/images/industries/hospital-sector.webp",
        candidates: [`${V}/sectors/hospital-bess.webp`],
        verdict: "swap",
        note: "Hospital is unmistakable (red cross on the roof).",
        kind: "scene",
      },
      {
        id: "campus",
        title: "Campus",
        where: "/industries#education (industries/campus-sector.webp)",
        current: "/images/industries/campus-sector.webp",
        candidates: [`${V}/sectors/education-campus-bess.webp`],
        verdict: "swap",
        note: "Applied 19 Dec, withdrawn the same day, then applied again 23 Dec (owner), without a label since 28 Dec (owner). Swap for a large Invertis photograph if one arrives; the real ones are too small (largest 1070 × 295).",
        kind: "scene",
      },
      {
        id: "residential",
        title: "Residential societies",
        where: "/industries#residential (hero-sec/scene-residential.webp)",
        current: "/images/hero-sec/scene-residential.webp",
        candidates: [`${V}/sectors/residential-apartments-bess.webp`],
        verdict: "swap",
        note: "Biggest improvement: the current image is the empty homepage hero background with no battery in it.",
        kind: "scene",
      },
      {
        id: "ev",
        title: "EV charging",
        where: "/industries#ev-infrastructure (Photo needed today)",
        current: null,
        currentNote: "Photo needed: \"Lith-On cabinet at a fuel station or EV charging hub\"",
        candidates: [`${V}/sectors/ev-charging-bess.webp`],
        verdict: "fills",
        note: "Matches the brief exactly. The EV hybrid-solution slide on that page stays as the supporting figure.",
        kind: "scene",
      },
      {
        id: "data",
        title: "Data centres and telecom",
        where: "/industries#data-centers (Photo needed today)",
        current: null,
        currentNote: "Photo needed: \"Indoor Lith-On installation in a server or telecom room\"",
        candidates: [`${V}/sectors/data-centre-bess.webp`],
        verdict: "confirm",
        note: "The brief asks for an indoor server-room shot; this is outdoor, beside a data-centre building. Use it, or keep the Photo needed frame until an indoor shot arrives?",
        kind: "scene",
      },
    ],
  },
  {
    id: "banners",
    title: "Heroes and closing sections",
    intro: "Wide images for page heroes and the closing call-to-action sections at the foot of a page.",
    slots: [
      {
        id: "solutions-hero",
        title: "/solutions hero",
        where: "/solutions PageHero (scenes/solutions-industrial.webp)",
        current: "/images/scenes/solutions-industrial.webp",
        candidates: [`${V}/sectors/industrial-plant-bess.webp`, `${V}/banners/solutions-container-warehouse-dusk.webp`],
        verdict: "swap",
        note: "Either works. The plant scene keeps today's mood; the warehouse at dusk is more striking but darker.",
        kind: "scene",
      },
      {
        id: "sustainability-hero",
        title: "/sustainability hero",
        where: "/sustainability PageHero (scenes/campus.webp)",
        current: "/images/scenes/campus.webp",
        candidates: [`${V}/sectors/education-campus-bess.webp`],
        verdict: "swap",
        note: "Same subject, branded cabinets, more greenery.",
        kind: "scene",
      },
      {
        id: "technology-hero",
        title: "/technology hero",
        where: "/technology has no hero image today",
        current: null,
        currentNote: "No image on this page today",
        candidates: [`${V}/banners/technology-glow-with-container.webp`, `${V}/banners/technology-glow-unbranded.webp`],
        verdict: "confirm",
        note: "Strong but dramatic: glowing cabinets at sunset. design.md §12 asks for natural colour and no artificial glow; check it reads as daylight-honest enough. Prefer the version with the Lith-On container.",
        kind: "scene",
      },
      {
        id: "grid-hero",
        title: "/grid-services hero",
        where: "/grid-services PageHero product cut-out (catalogue/max-20hc-5000.webp)",
        current: "/images/products/catalogue/max-20hc-5000.webp",
        candidates: [`${V}/products/max-20hc-substation.webp`],
        verdict: "confirm",
        note: "A container beside a substation suits utility work. The hero today uses the cut-out layout, so this needs a scene hero instead; model question as above.",
        kind: "scene",
      },
      {
        id: "products-closing",
        title: "Closing section, /products and /products/battery-energy-storage-systems",
        where: "ClosingCTA image (deck/container-field.webp)",
        current: "/images/deck/container-field.webp",
        candidates: [`${V}/products/max-20hc-solar-wind-sunset.webp`, `${V}/banners/solutions-container-warehouse-dusk.webp`],
        verdict: "swap",
        note: "The current image is a deck crop with an oversized logo; either new image is cleaner.",
        kind: "scene",
      },
    ],
  },
  {
    id: "in-context",
    title: "Products in a setting",
    intro:
      "Product pages show one cut-out today. These could add a second, in-context image lower on each page (a new slot, so a small layout change).",
    slots: [
      {
        id: "lt215-context",
        title: "/products/ci-261",
        where: "New slot on the product page",
        current: null,
        currentNote: "No in-context image today",
        candidates: [`${V}/products/lt215-outdoor-plant.webp`, `${V}/products/lt215-indoor-plant.webp`],
        verdict: "fills",
        note: "Outdoor fits an \"outdoor all-in-one cabinet\" best.",
        kind: "scene",
      },
      {
        id: "magna-context",
        title: "/products/magna-ci-215",
        where: "New slot on the product page",
        current: null,
        currentNote: "No in-context image today",
        candidates: [`${V}/products/magna-ci-260-factory-floor.webp`],
        verdict: "fills",
        note: "",
        kind: "scene",
      },
      {
        id: "l50-context",
        title: "/products/lithon-50",
        where: "New slot on the product page",
        current: null,
        currentNote: "No in-context image today",
        candidates: [`${V}/products/lithon-50-factory-floor.webp`, `${V}/products/lithon-50-factory-floor-2.webp`],
        verdict: "fills",
        note: "These are renders of a factory; never caption them as the Ghaziabad plant.",
        kind: "scene",
      },
    ],
  },
  {
    id: "home",
    title: "Home range",
    intro: "For /products/home.",
    slots: [
      {
        id: "home-story",
        title: "/products/home hero or a day-to-night strip",
        where: "/products/home hero (products/home/ib-2.webp)",
        current: "/images/products/home/ib-2.webp",
        candidates: [
          `${V}/home-story/home-story-wide.webp`,
          `${V}/home-story/home-story-1-solar-day.webp`,
          `${V}/home-story/home-story-2-battery-dusk.webp`,
          `${V}/home-story/home-story-3-home-night.webp`,
        ],
        verdict: "confirm",
        note: "The battery in these is a floor-standing Lith-On cabinet; no home-range product looks like it. Branded, it suggests a product we don't list. Options: caption as \"typical\", use only as mood behind a real cut-out, or ask for a version with a real home-range unit.",
        kind: "scene",
      },
      {
        id: "volty-12v",
        title: "VOLTY on the 12.8 V battery",
        where: "Beside the 12.8 V 100 Ah battery on /products/home (bat-1kw.webp)",
        current: "/images/products/home/1kw-battery/front.webp",
        candidates: [`${V}/volty/volty-on-12v-battery.webp`],
        verdict: "keep",
        note: "Live as an extra image of the 1 kW battery. design.md §18 (owner, 21 Dec 2026): VOLTY may be shown on Lith-On devices.",
        kind: "cutout",
      },
    ],
  },
  {
    id: "keep",
    title: "Keep the current image",
    intro: "Places where a new image looks like a fit but should not be used.",
    slots: [
      {
        id: "home-hero",
        title: "Homepage hero",
        where: "HomeHero.tsx: empty scene-*.webp backgrounds with bess-shelter-anchor.webp layered on top",
        current: "/images/hero-sec/scene-industrial.webp",
        candidates: [`${V}/sectors/industrial-plant-bess.webp`],
        verdict: "keep",
        note: "The new sector images already contain cabinets, so the layered shelter would show twice.",
        kind: "scene",
      },
      {
        id: "factory",
        title: "About, capabilities and factory photos",
        where: "/about, /capabilities, MegaMenu (factory/*.webp)",
        current: "/images/factory/factory-floor-cabinets.webp",
        candidates: [`${V}/products/lithon-50-factory-floor.webp`],
        verdict: "keep",
        note: "Real photos of the Ghaziabad plant. A generated factory must not replace them.",
        kind: "scene",
      },
    ],
  },
];

function Frame({ src, kind, caption, empty }: { src: string | null; kind: Slot["kind"]; caption: string; empty?: string }) {
  return (
    <figure className="min-w-0">
      <div
        className={cn(
          "relative overflow-hidden rounded-control",
          kind === "cutout" ? "aspect-square bg-white ring-1 ring-line" : "aspect-[16/10] bg-surface",
        )}
      >
        {src ? (
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className={kind === "cutout" ? "object-contain p-4" : "object-cover"}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center border border-dashed border-ink-3/40 p-4 text-center text-small text-ink-3">
            {empty ?? "Empty"}
          </div>
        )}
      </div>
      <figcaption className="mt-2 break-all text-label text-ink-3">{caption}</figcaption>
    </figure>
  );
}

function SlotRow({ slot }: { slot: Slot }) {
  const v = VERDICT[slot.verdict];
  return (
    <article id={slot.id} aria-labelledby={`${slot.id}-title`} className="scroll-mt-28 border-t border-line py-10">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <h3 id={`${slot.id}-title`} className="text-heading-3 text-ink">
          {slot.title}
        </h3>
        <span className={cn("rounded-full px-2.5 py-0.5 text-label", v.className)}>{v.label}</span>
      </div>
      <p className="mt-2 text-small text-ink-3">{slot.where}</p>
      {slot.note && <p className="mt-3 text-body text-ink-2 measure">{slot.note}</p>}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="mb-2 text-label text-ink-3">Before</p>
          <Frame
            src={slot.current}
            kind={slot.kind}
            caption={slot.current ? slot.current.replace("/images/", "") : "—"}
            empty={slot.currentNote}
          />
        </div>
        {slot.candidates.map((c, i) => (
          <div key={c}>
            <p className="mb-2 text-label text-lithon-blue">{slot.candidates.length > 1 ? `New, option ${i + 1}` : "New"}</p>
            <Frame src={c} kind={slot.kind} caption={c.replace(`${V}/`, "lith-on-vivek/").replace("/images/", "")} />
          </div>
        ))}
      </div>
    </article>
  );
}

export default function ImageSwapReviewPage() {
  const count = (v: Verdict) => GROUPS.flatMap((g) => g.slots).filter((s) => s.verdict === v).length;
  return (
    <div className="bg-canvas">
      <div className="container-site py-16">
        <p className="text-label text-ink-3">
          <Link href="/design-system" className="text-lithon-blue underline-offset-4 hover:underline">
            Design system
          </Link>{" "}
          / Images
        </p>
        <h1 className="mt-3 text-heading-1 font-light text-ink">Image swap review</h1>
        <p className="mt-4 text-body text-ink-2 measure">
          The factory photoshoot pictures added 28 Dec 2026, then the 31 images in <code>data-sources/lith-on-vivek</code>, each beside the image it would replace on the live site.
          Owner decisions on the 31 images, applied 19 Dec 2026: every slot was taken except the Invertis campus section, the home-range hero (unchanged) and the two
          &ldquo;Keep current&rdquo; slots. Where several options were chosen they show as a swipeable gallery; the closing
          section on /products cross-fades its three images. Those groups stay as the before-and-after record.
        </p>
        <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {(Object.keys(VERDICT) as Verdict[]).map((k) => (
            <div key={k} className="flex items-center gap-2">
              <dt className={cn("rounded-full px-2.5 py-0.5 text-label", VERDICT[k].className)}>{VERDICT[k].label}</dt>
              <dd className="tabular text-small text-ink-2">{count(k)}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label="Image groups" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-small">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="text-lithon-blue underline-offset-4 hover:underline">
              {g.title}
            </a>
          ))}
        </nav>
      </div>
      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`} className="scroll-mt-28 pb-16">
          <div className="container-site">
            <h2 id={`${g.id}-heading`} className="text-heading-2 text-ink">
              {g.title}
            </h2>
            <p className="mt-2 mb-4 text-body text-ink-2 measure">{g.intro}</p>
            {g.slots.map((s) => (
              <SlotRow key={s.id} slot={s} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
