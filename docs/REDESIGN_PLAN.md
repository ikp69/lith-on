# Lith-On Redesign Plan: Pages by Importance

**Date:** 29 November 2026
**Status:** Approved; Phase 0 in progress
**Governs alongside:** `design.md` (locked system, wins on any conflict), `AGENTS.md`, `rules.md`, `LITHON_DATA_VAULT.md`

## How the skills are used

- **Hallmark** (`.agents/skills/hallmark`). `design.md` locks the system, so Hallmark's themes and fonts do not apply. We use its Floor (the non-negotiable rules), its linter (`npm run hallmark:lint`, `npm run hallmark:render`) as a gate on every page, and its "one signature per page" idea. Hallmark's pure-white rules (7a/7b) are waived on the record: `design.md` §4 mandates `#FFFFFF`.
- **Stageshow** (`.agents/skills/stageshow`). Used only for software Lith-On really has (vault §1: in-house BMS, PCS, EMS with 6 algorithms, Cloud SCADA). Every faux screen is labelled "Illustrative interface" and uses only vault figures or neutral filler.
- **Supporting skills:** gsap-scrolltrigger and gsap-react (M4 to M7), make-interfaces-feel-better (polish), dataviz (every chart), frontend-ui-engineering (forms, accessibility).

## Owner decisions (29 Nov 2026)

| # | Question | Decision | Effect |
|---|---|---|---|
| 1 | Real EMS/SCADA screenshots? | Not yet available | Use `PhotoNeeded kind="screenshot"` slots where a real screen belongs. Stageshow illustrations may sit beside them, labelled illustrative. |
| 2 | Customer names and figures on case studies | Approved | Case studies may show them, still traced to the vault. |
| 3 | Photos for the 9 open slots | To be supplied later | `PhotoNeeded` slots stay until the photos arrive. |
| 4 | Response-time commitments | None anywhere on the site (29 Nov) | Removed from `/warranty-and-support`, `/services` (`ResponseZones` deleted; the section is now "Field service") and `/why-lith-on`. `content/warranty-and-support.md` §55–57 still lists 4–8 h / 24 h / 48 h; update the source file so it is not reused. |
| 5 | En dashes in numeric ranges (88–90%, 300–400 µm) | Keep (29 Nov) | The 10 remaining sloplint gate-19 FAILs are these ranges and are accepted on the record. |

## Baseline (29 Nov 2026)

Hallmark lint over `src/`: 97 FAIL, 4 REFLEX, 22 WARN (64 of the FAILs are colour literals). Ten pages use the Editorial hero, although `design.md` §8 assigns the Image hero to About, Services and the case study detail page. Nine `PhotoNeeded` slots are open.

## The three tiers (homepage excluded)

| Tier | Pages |
|---|---|
| **1: Revenue-critical** | `/products`, `/products/[slug]` (8), `/solutions`, `/industries`, `/technology`, `/case-studies` + `[slug]` (3), `/contact` |
| **2: Trust and evaluation** | `/about`, `/why-lith-on`, `/capabilities`, `/certifications`, `/calculator`, `/warranty-and-support`, `/services`, `/grid-services`, `/financing`, `/resources` |
| **3: Support and compliance** | `/blog` + `[slug]`, `/faqs`, `/sustainability`, `/distributor`, `/careers`, `/privacy-policy`, `/terms-and-conditions` |

Not in scope: `/applications` (permanent redirect to `/industries`), `/design-system` (internal).

---

## Phase 0: Shared foundations

### 0.1 Lint baseline (Hallmark Floor)
- [x] Move shadow and colour literals into tokens (`--shadow-*`, `--drop-shadow-*`, colour tokens) and use the token utilities.
- [x] Delete dead legacy CSS (`.glass-pill`, `.glass-panel-light`, `.card-architectural`, `.btn-*`, `.bg-architectural-grid`, `.animate-ticker`, `@keyframes progressFill`).
- [x] Replace `width`, `left` and `max-width` transitions with transforms.
- [x] Replace middle-dot meta strings and glued arrows; remove dashes from copy.
- [x] Make the navigation progress bar safe without scripts.
- [x] Add the Hallmark stamp and waivers to `globals.css`.

**0.1 result (29 Nov 2026):** sloplint over `src/` went from 97 FAIL / 4 REFLEX to 11 FAIL / 0 REFLEX (7b waived in the stamp). `npm run build` passes. `npx eslint src`: 0 errors, 4 warnings that were there before this work (`src/app/api/contact/route.ts` unused args, `NavigationFeedback.tsx` hook dependencies).

The remaining gate-19 FAILs are en dashes in numeric ranges, kept by owner decision 5.

Also changed in 0.1: the homepage hero's sector index now names every sector at rest (it used to reveal labels by animating `max-width`), and the `ScrollStory` "01 / 05" counter above each chapter heading is gone; the 0.2 progress line replaces it.

### 0.2 System component upgrades
- [x] `PageHero`: the Image variant already had full-bleed media, scrim, `LineReveal` and parallax; added `caption` (what and where the photo is) and a `signature` slot (one key fact, right of the headline from 1024px).
- [x] `ScrollStory` (M4): media cross-fade and stacked phone chapters were already there; added a chapter progress line (hairline, `scaleY` scrubbed, desktop with motion only). Verified in a browser.
- [x] `HorizontalRail` (M5): snap was already there; added arrow-key focus movement between items and a "01 / 03" counter, shown only when the rail overflows.
- [x] `Stat` / `StatBand`: already met (count up once, tabular figures, hairlines). No change.
- [ ] `ClosingCTA`: variant assignments are done per page in Phases 1 to 3.

### 0.3 New shared components
- [x] `PhotoNeeded kind="screenshot"`: placeholder for EMS/SCADA screens (decision 1).
- [x] `HotspotFigure`: real product photo with numbered marker buttons (hover, focus or press highlights the note); markers scale in once (M7). Cut-outs are capped at 75% of native width. Preview on `/design-system#Hotspots`; the marker for each note must sit on the part it describes.
- [x] `SpecSheet`: grouped table from 768px with row hover, stacked definition lists on phones, sticky model switcher of plain links (wraps from 1024px). **Live on all product pages**, replacing the inline table.
- [x] `EmsConsole` (Stageshow): kit vendored in `vendor/stageshow-kit` (alias `@stageshow-kit`). Cursorless, plays once in view, poster is the payoff: import draws in, the peak over contract demand is flagged, the mode rolls to Peak shaving, the line eases down to the hairline while state of charge counts down, the note holds. Compact 358 × 318 design. Labelled "Illustrative interface". Film results and the known false positives are in `src/components/technology/REHEARSAL.md`; rehearsal route `/design-system/ems`.
- [x] `ProofLedger`: one hairline row per site, headline `Stat`, supporting figures; `activeId` tints a row (for map linking), `#ledger-<id>` anchors. Preview on `/design-system#Ledger`.

---

## Phase 1: Tier 1

**Progress (29 Nov 2026):**
- [x] `/products/[slug]`: `SpecSheet` with model switcher; "A closer look" `HotspotFigure` on C&I 261, Lith-On 1 MWh and Max-20HC-5000 (markers placed by eye on each product's own photo, text read from the product record: `src/data/product-hotspots.ts`, **positions need engineering confirmation**); `MobileQuoteBar` below 1024px once the hero actions scroll away, lifting the WhatsApp button above it. Not done: the open `PhotoNeeded` (needs the photo), datasheet files (none supplied).
- [x] `/technology`: `EmsConsole` beside the EMS screenshot slot in the control-stack section.
- [x] `/solutions`: already met. Scroll story with a live diagram per solution (kept instead of the console: its portrait media frame does not suit a landscape screen); `CompareTable` already hairline rows with a stacked phone layout.
- [x] `/products`: lineup already met the signature (real cut-outs on one floor line, by capacity; kept static rather than a scroll rail, to save motion budget); residential range already after C&I; closing already Split. Changed: the comparison table becomes stacked entries on phones (it opened with columns off-screen at 375px).
- [x] `/contact`: already met (four-step intake, `scaleX` progress, inline validation with focus on the first error, on-page success, `?product=` prefill, fraud notice). **Ops:** submissions email only once `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are set on the server.
- [x] `/industries`: hero already the sector index; chapter images now carry the "Illustrative scene" label (design.md §8, previously only the hero did); "01 / 07" ordinal eyebrows removed; closing Inline → Split with the genuine factory-floor photo. 2 `PhotoNeeded` remain (photos owed).
- [x] `/case-studies`: `DeploymentMap` pins are now buttons linked to their numbered rows (highlight, `aria-describedby`); overlapping Lucknow / Shravasti pins separated. Kept: the three media-led case features (a ledger would drop their media) and the `BeforeAfter` cost bars (not images, so a drag slider does not apply). Detail hero stays Editorial until genuine site photos exist for an Image hero.
- [x] `/technology`: `EmsConsole` added; IceBattery® draw-in already exists (`ThermalStep` in the scroll story). Kept six sections: each is a distinct topic, merging to reach "3 to 4" would bury content.

**Phase 1 open items needing material:** 4 product cut-outs, datasheet PDFs, case-study site photos (unlocks Image heroes), 2 Industries photos, real EMS/SCADA screenshots, engineering check of hotspot positions.

| Page | Hero / closing | Signature | Key changes |
|---|---|---|---|
| `/products/[slug]` | Product / to `/contact` | `HotspotFigure` on the real cabinet photo (IceBattery® 300–400µm, BMS, IP rating, under-20ms switchover where it applies) | `SpecSheet` with model switcher; datasheet action; sticky mobile RFQ bar; fill the open `PhotoNeeded` |
| `/products` | Product / Split | Real cut-outs in one row, ordered by capacity | `ProductsLineup` as a rail; `ProductCompareTable` on `SpecSheet`; residential range after C&I |
| `/contact` | Utility | Three-step `ContactIntake` with a `scaleX` progress bar and inline validation | Success state on the page; fraud warning; `?product=` prefill |
| `/solutions` | Image / Statement | `EmsConsole` in a `ScrollStory`, one chapter per EMS algorithm | `CompareTable` as hairline rows; screenshot slot for the real EMS view |
| `/technology` | Editorial / Inline | IceBattery® cross-section (the coating layer draws in) beside the `CutoverCompare` timeline | 3 to 4 chapters; BMS/EMS/SCADA section with a screenshot slot |
| `/industries` | Image / Split (was Inline) | Numbered sector index that swaps the photo on hover or focus | One figure per sector; 2 `PhotoNeeded`; "Illustrative scene" labels on renders |
| `/case-studies` + `[slug]` | Editorial / Image for detail | `DeploymentMap` pins linked to `ProofLedger` rows | Keyboard-operable `BeforeAfter` slider; names and figures approved (decision 2) |

## Phase 2: Tier 2

| Page | Hero / closing | Signature and changes |
|---|---|---|
| `/about` | Image (was Editorial) / Statement | Noida plant, full-bleed; timeline rail; `SitesSplit`; verified stats only |
| `/why-lith-on` | Editorial / Split (was Statement) | `MoatStack` pinned, one moat per step |
| `/capabilities` | Image (was Editorial) / Split | Manufacturing `ScrollStory` with the new factory photos; 3 `PhotoNeeded` |
| `/certifications` | Utility / Inline | IEC 61508, IEC 61850 and BIS as hairline rows; no logo wall |
| `/calculator` | Utility / add Inline | Count-up results; savings chart (dataviz); estimate caveat; results passed to `/contact` |
| `/warranty-and-support` | Editorial / add a closing | `TelemetryPanel` as a Stageshow monitoring still plus a SCADA screenshot slot; no response-time commitment (decision 4) |
| `/services` | Image (was Editorial) / Statement | `DeliverySteps` timeline; `ResponseZones` pending decision 4 follow-up |
| `/grid-services` | Product / Split | `ServiceDiagram` power flows draw on scroll; IEC 61850 / SCADA callout |
| `/financing` | Editorial / Inline | `FinanceEstimator` styled like the calculator; no invented rates |
| `/resources` | add Utility / Inline | `DatasheetLibrary` filters, file size and format, one-click download |

**Progress (29 Nov 2026):**
- [x] `/why-lith-on`: moat story already pinned one moat per step. Closing Statement → **Inline** (not Split: no unused genuine photo, and Inline breaks the About/Why statement pair).
- [x] `/capabilities`: the hero's "Photo needed" replaced by the genuine finished-cabinets photo (caption does not name the plant: its location is undocumented). Per-step assembly slots stay open (the photo shows finished units, not process stages).
- [x] `/calculator`: already met (payback chart, estimate caveat, inputs passed to `/contact`). The loose closing band became an Inline `ClosingCTA`.
- [x] `/resources`: kept its bespoke catalogue hero (stronger than a Utility hero); the "More help" paragraph became an Inline `ClosingCTA`.
- [x] `/grid-services`: diagrams already draw in (M7) with the IEC 61850 / SCADA callout. Closing Inline → **Split** with a photo slot (installation photos are portrait). The data-flow line animated forever; it now runs four cycles and rests (design.md §13).
- [x] Already met, no change: `/certifications` (hairline rows, three standards, no logo wall), `/warranty-and-support` (support panel is the closing; SCADA slot added in Phase 0), `/financing` (all figures owner-sourced), `/about` timeline rail, `/services` delivery steps.
- [ ] **Blocked on material:** Image heroes for `/about`, `/capabilities`, `/services`. The largest landscape photo is 1600 × 1200 and already used; a full-bleed hero needs about 2400 px wide (design.md §12). Editorial heroes stay until then.

**Resolved (owner, 29 Nov 2026): light Statement closing restored.** The blue panel from `fb3887c` is retired; `ClosingCTA` Statement is back to the 7ea5430 design (large statement over a hairline, lead and action in one row, quiet text links), matching design.md §11. No design.md change needed.

**Fixed (29 Nov 2026):** the homepage hero markers pulse three times on arrival, then rest (verified: 3 iterations). The footer cityscape keeps its continuous drift: owner decision, recorded as an approved exception in design.md §13.

## Phase 3: Tier 3

- `/blog` + `[slug]`: 68ch reading layout, `scaleX` reading progress, related rail, Article JSON-LD.
- `/faqs`: search, category tabs, deep links; keep `FaqJsonLd`.
- `/sustainability`: vault-checked figures only.
- `/distributor`, `/careers`: form polish to match `/contact`; recruitment fraud warning on Careers; careers `PhotoNeeded`.
- `/privacy-policy`, `/terms-and-conditions`: sticky table of contents; no new legal text.


**Progress (29 Nov 2026):**
- [x] `/blog/[slug]`: Article JSON-LD (publisher only, no date: blog.ts leaves dates out until the owner sets them), canonical and Open Graph URLs, a 2px reading-progress line under the header. Already met: 68ch measure, related links, "More insights" list. Not done: a related-posts rail (only a few posts exist; the hairline list reads better).
- [x] `/faqs`: phones now get the categories as a swipeable row (they had none); `/faqs#<question-id>` opens that answer and scrolls to it. Already met: hero search, sticky categories on desktop, native <details>, FaqJsonLd.
- [x] `/sustainability`: every figure traced (2.68 kg, 95%, 75%, 650,000 litres, 1,740 tonnes, 70 to 90% self-sufficiency: content/sustainability.md and the vault). No change.
- [x] `/distributor`, `/careers`: already met (shared FormField validation and states as on Contact; careers fraud notice). Careers `PhotoNeeded` remains (photo owed).
- [x] `/privacy-policy`, `/terms-and-conditions`: already met (sticky numbered contents, anchors). No new legal text.

---

## Definition of done (every page)

1. `npm run build` and `npx eslint src` show zero errors and warnings. (Met site-wide since 29 Nov 2026: the last 4 warnings were fixed; `_`-prefixed arguments are marked intentionally unused in eslint.config.mjs.)
2. `npm run hallmark:render` against the route: 0 FAIL; every REFLEX fixed or waived.
3. Every Stageshow piece's `film.mjs --gate` ends with `rehearsal passed`.
4. Motion budget: at most 2 sophisticated scroll pieces; works with reduced motion and without JavaScript.
5. Headline, sentence and primary action visible at 1280 × 800.
6. Neighbouring pages in a nav group do not share a hero or closing variant.
7. Every figure traces to `LITHON_DATA_VAULT.md`.

---

## Owner requests, 29 Nov 2026 (after Phase 3)

- Footer cityscape drift and homepage hero marker pulses stay continuous: recorded as approved exceptions in design.md §13.
- Chapter counters ("01 / 05", "01 / 07") restored in `ScrollStory` and on `/industries`. Hallmark gate 54 now reports the ScrollStory one as a FAIL (a Floor gate, not waivable); accepted by owner decision.
- Image heroes for About, Capabilities and Services: waiting for the owner's photos.
- New: `MobileQuoteBar` generalised (title, subtitle, label; shows after the first screen when there is no hero action to watch) and added to `/solutions`, `/industries`, `/case-studies` and each case study.
- New: product **Compare** on `/products`: a checkbox under each card (up to three), a tray with removable picks, and a side-by-side dialog from the product records ("On request" for unpublished values). `src/components/products/ProductCompare.tsx`.
- New: **Quick callback** on `/contact` (name and phone, intent `callback` through `/api/contact`), above the four-step form. `Field` gained an `idPrefix` so the two forms never share ids.
- **LiveOpsProof: parked** (owner, 29 Nov 2026). The component stays in `src/components/home/LiveOpsProof.tsx` but is not shown anywhere, including the design-system page. Revisit when a real Cloud SCADA feed exists (`data` prop: systems online, energy delivered today, diesel avoided today, 12 h state-of-charge trend, timestamp).

### Backlog (owner asked to keep in mind)
- **Shareable compare links:** encode the compare picks in the URL (e.g. `/products?compare=magna-ci,lt215`), so an engineer can send a colleague a link that opens the same comparison.
- Open, not changed: the "Utility integration" tile on `/grid-services` (four-cycle data-flow lines, plus a red status dot that pulses forever) conflicts with design.md §13; owner to decide.
