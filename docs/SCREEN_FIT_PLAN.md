# Screen-fit plan: sections that are taller than the screen

Status (14 Dec 2026): **approved by the owner; Phase 2 done on `/technology` and home; Phase 3 started.** `StackedCards` is built and previewed on `/design-system#Stacked` for review (not on a live page yet). The rule it implements is design.md §6, "One section, one screen".

Correction to §1: the home "Four product families" rail is pinned by GSAP ScrollTrigger (`pin: true`), which the first measurement did not detect (it only looked for `position: sticky`). Its pinned frame already fits, so it is off the list; Phase 0's script must treat GSAP pin spacers as pinned frames.

## 1. The problem, measured

On 14 Dec 2026 we measured every top-level section of 20 pages on the production build (`next start`, headless Edge) at 1440 × 900 and 1280 × 800. "Usable" means the screen minus the 80px header: 820px at 900 and 720px at 800.

| Kind | Sections over the usable height | Typical size | Cause |
| :--- | :--- | :--- | :--- |
| **Slightly over** | about 30 | 103–170% | A heading block (about 150px) stacked *above* a figure or photo 560–820px tall, plus 80px padding top and bottom. Media is sized from the column width (aspect ratio), not from the screen height. |
| **Long lists** | 10 | 190–720% | Every item stacked down the page: home product families 372%, industries 718%, case studies 470% and 273%, certifications 231% and 218%, capabilities "Six steps" 246%, grid services "Five services" 212%, datasheets 194%, events 154%. |

Worst pages: `/technology` (8 of 11 sections over), home (6 of 11), `/case-studies`, `/certifications`, `/industries` (3 of 5 or 6). Only `/products/home` uses a pinned frame. The home hero is a scroll-driven scene and is tall on purpose.

## 2. What razorpay.com does (measured the same way)

- **Not every section fits the screen.** On `/payment-gateway/`, sections run 105–133% and the FAQ 171–191%. Section padding is 64–120px, fixed. What fits is **the frame the visitor sees at one time**.
- **Stacked sticky cards** for the long list (home, "The all-in-one finance platform"). The block is 4,420px (491%), but:
  - Six product cards are each a fixed **624–656px** tall.
  - Each card is `position: sticky`, with its `top` 20px lower than the one before (80, 100, 120 … 180px). As you scroll, each card slides up over the previous one and they pile like a deck, so the edge of each earlier card stays visible.
  - A **sticky chip bar** (80px) above the stack names the card in view, jumps to any card, and carries the "Get Started Now" button.
- **Inside a card, overflow goes sideways, never down:** a row of tabs ("Top products, On website/app, Plugins …") and *one* row of four cards with a next arrow. There is never a second row.
- Sizes are fixed pixels (a Framer site, designed for screens at least 800px tall). No `vh` sizing.

## 3. Comparison

| | Razorpay | Lith-On today | Lith-On target |
| :--- | :--- | :--- | :--- |
| Long list of parallel items | Stacked sticky cards + sticky chip bar | Stacked down the page (200–700%) | `StackedCards` (new), or `TabbedPanels` / `HorizontalRail` |
| Many cards in a card | One row + tabs + next arrow | Grids of 2–3 rows | One row on desktop; more goes into a rail or tabs |
| Figure sections | n/a | Heading above a full-width figure (115–170%) | Heading beside the figure, and the figure capped from the screen height |
| Section padding | 64–120px fixed | 80px (64 / 112) fixed | Height-aware: 80px on tall screens, shrinking to 56px on short ones |
| Sizing basis | Fixed px | Column width | Screen height (`svh`) for media and frames |
| What must fit | The visible frame | (rule says the whole section) | The section, *or* its pinned / stacked frame |

## 4. Implementation plan

Each phase is reviewed on `/design-system` before it goes on a live page (AGENTS.md).

### Phase 0: measurement (tooling)

- Add `scripts/measure-sections.mjs`: it opens each route at 1440 × 900 and 1280 × 800 and reports each section's height against the usable height. A section passes if it fits, or if its tallest sticky frame fits. It flags failures.
- It needs `playwright-core` as a **devDependency**, driving the installed Edge or Chrome; no browser download. **Owner approval needed** for the new dependency (AGENTS.md: avoid new dependencies unless clearly needed). Alternative: keep the script outside the repo and run it by hand.

### Phase 1: global tokens (globals.css)

- `--header-h: 80px` and `--screen: calc(100svh - var(--header-h))`, the usable height.
- Height-aware section padding on desktop: `padding-block: clamp(56px, 9svh, 80px)` for `section`, with matching clamps for `section-tight` and `section-loose`. At 900 tall this stays 80px; at 800 it gives 72px. This saves 16–48px a section without changing the look on tall screens.
- Utility `fit-media`: `max-height: calc(var(--screen) - var(--fit-reserve, 200px))` for images and figures, with the figure width capped from its aspect ratio, as `SlideFigure fitScreen` already does.

### Phase 2: figure sections, heading beside the figure

**`/technology` done (14 Dec 2026).** Measured on a production build, every section now fits: 73–99% of the usable height at 1280 × 800 (was 115–167%) and 65–99% at 1440 × 900. What changed:

- `FigureSplit` (new, `src/components/system/FigureSplit.tsx`) for the five Anatomy sections, Cutover and EMS: heading and facts in a 6-column side column, figure in the other 6, capped with `.fit-screen` (tokens `--header-h`, `--screen` in globals.css).
- Inside the system: the seven subsystem facts open from their names (disclosure rows), two columns.
- IceBattery®: `section-tight`; the three further notes ("Coating plus active cooling", "Warm in cold weather too", "Inside surfaces") sit behind a disclosure under the figure.
- EMS: `section-tight`; the "can also run" modes in the side column; the screenshot slot (PhotoNeeded) under the illustrative console, now 3:1.
- LFP cells: the four cell figures (8,000+ cycles, 90% DoD, > 95% RTE, < 2.5% / month) moved from the stat band into the side column. The three-layer list was removed: the figure's caption names the same layers.
- Six modes: `ModeConsole` (14 Dec 2026) puts the heading and mode list beside the drawing instead of above it, with `section-tight` padding, so the drawing keeps about 800px of width with no height cap (705–713px tall at 1280 × 800 and 1440 × 900).

**Home done (14 Dec 2026).** Measured on a production build, the four home sections that were over now fit: 98–100% of the usable height at 1280 × 800 (was 108–136%) and 86–92% at 1440 × 900. The hero, "Four problems" (sticky ScrollStory) and the product rail (GSAP pin) already fitted. What changed:

- Engineering: `TabbedPanels` has a new beside layout (`intro` prop; each panel may carry an `aside`). Heading, chips and the active topic's words sit in a 5-column side column; the diagram takes the other 7 and is capped from the screen height (container figure with `.fit-screen`, other stages `clamp(300px, var(--screen) − 220px, 460px)`). Both halves are tab panels of the same tab (`aria-controls` names both). "Our technology" now sits beside each topic's own link instead of beside the heading.
- Manufacturing: heading and photo collage share the 5-column side; the six steps take 7 columns, so each step's line fits on one row. The collage is slightly flatter (760:490) and its slots overlap less.
- Results: the heading sits in the right column above "More results"; the Invertis photo strip is flatter (1070:230); "All case studies" sits beside "Read the Invertis case study".
- Why Lith-On: columns 6/6 (was 5/7) so the company facts and lead wrap less; product cut-out heights are capped from the screen height (`min(vw, svh)`); spacing in the certifications card tightened.

- For Anatomy figures and large photos: put the heading, lead and figure keys in a 4-column side column and the figure in 8 columns, on desktop only. This removes the roughly 150px heading block that sits above the figure today.
- Cap every Anatomy card (`.bx`) from the screen height: `max-width: calc((var(--screen) - 120px) * var(--fig-ratio))`, centred.
- Applies to: `/technology` (7 sections), home "Engineering" and "Manufacturing", `/about` "Engineered and built in-house", `/warranty-and-support`, `/grid-services` "Already on utility sites", `/case-studies` "Deployed for", `/leadership`.

### Phase 3: `StackedCards` (new component, the Razorpay pattern)

- A section with a sticky chip bar (scroll-spy; reuses the `SectionNav` logic) and N cards, each `position: sticky`.
  - Card `top`: `var(--header-h) + chip bar height + n × 20px`, with at most 4 visible offsets.
  - Card height: `var(--screen) - chip bar height - 4 × 20px - 24px`, so every card fits.
- Inside a card: a heading, one line of copy, and **one row** of items (photo or figure + 3–4 facts), with a "View all" link where needed.
- Phones (< 1024px) and `prefers-reduced-motion`: a plain stacked list, with no sticky behaviour.
- Accessibility: each card is an `<article>` with its own heading; the chip bar is a `<nav>` of anchor links; DOM order is the reading order.
- Built 14 Dec 2026 (`src/components/system/StackedCards.tsx`, CSS in `globals.css`). Measured on a production build: cards are 575px tall at 1280 × 800 and 675px at 1440 × 900, stick at 129 / 153 / 177 / 201px, and every chip lands its card exactly on its sticky position. The site's Lenis smooth scroll adds a fixed −96px to in-page anchors, so the chips scroll themselves.
- Use for:
  - `/industries` list: **on hold** (owner, 14 Dec 2026: do not put StackedCards on /industries for now)
  - `/capabilities` "Six steps, every system"
  - `/grid-services` "Five services, one system"
  - `/case-studies` "Installed across India"

### Phase 4: lists and walls → existing components

- `/certifications` "Our certifications" and "Seven-certification wall": `TabbedPanels` by type, or `HorizontalRail`.
- `/resources` "Datasheets" and "Events and press": `TabbedPanels` by product or year.
- `/case-studies` top grid, `/careers` "Life at Lith-On", `/distributor` "Sell lithium power made in India": `HorizontalRail`, one row.
- `/solutions` "Battery storage or a diesel generator?" and `/products/home` "outlasts four lead-acid": tighten the table or move it into a split layout.

### Phase 5: verify and close

- Run the Phase 0 script on every route. Target: 0 failures at 1440 × 900, and at most the exempt pages at 1280 × 800.
- `npm run build`, `npx eslint src`. Spot-check 1024px and phones.
- Update the design.md §6 measurements and this file's status.

## 5. Questions for the owner

1. Approve `StackedCards` (the Razorpay stacked sticky cards) as a new pattern? It is reviewed on `/design-system` first.
2. Add `playwright-core` as a devDependency for the measurement script, or keep the script outside the repo?
3. Order: we suggest Phase 1 → 2 (`/technology` first, the worst page) → 3 (home products, industries) → 4.
