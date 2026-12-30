# Design System & Visual Specification — Lith-On Website

**Status:** Authoritative Design Specification  
**Version:** 3.0 (Visual, UX & Motion system, approved 17 November 2026)  
**Date:** November 17, 2026  
**Companion documents:** `docs/visual-audit/LITHON_VISUAL_UX_MOTION_AUDIT.md` (section-by-section plan), `docs/MOTION_SYSTEM.md` (motion implementation)  
**Target Brand:** Lith-On Bharat Energy Private Limited  

---

## 1. Design Philosophy

The Lith-On website embodies a visual aesthetic that is:
**Light, premium, minimal, editorial, architectural, and technology-focused.**

Lith-On is an advanced Indian manufacturer of industrial Battery Energy Storage Systems (BESS) and heavy-duty lithium battery packs with deep engineering roots, a 20,000 sq. ft. automated manufacturing facility in Ghaziabad, and its corporate office in Noida. 

The website must convey high engineering credibility and sophisticated visual presentation. It must:
- Feel like a world-class industrial clean-technology brand.
- Let authentic product engineering, high-resolution installation photography, and generous whitespace carry the visual impact.
- **Never** look like a generic SaaS template, an off-the-shelf corporate theme, or a website dominated by dark-blue backgrounds.
- Avoid gimmicks: no neon glow effects, no purple gradients, no cluttered card grids, and no decorative animations that distract from technical facts.

---

## 2. Visual References & Aesthetic Interpretation

Directly inspired by the approved reference design (the clean, architectural solar & storage hero composition):

### Architectural Hero Anatomy (The Reference Structure)

> **Superseded in v3.0 where it conflicts with §8:** the hero now carries a headline, one sentence and at most two actions. Floating chip clusters and badge shelves are no longer used; keep the reference only for its light, architectural mood.
1. **Floating Capsule / Pill Navigation**:
   - A floating pill-shaped container (`rounded-full bg-white/40 backdrop-blur-md border border-white/50 shadow-sm px-6 py-2.5`) suspended over the top canvas.
   - Brand logo on the left, centered clean text navigation links, and a high-contrast pill CTA on the right (`Start RFQ`).
2. **Split Oversized Typography**:
   - Massive, confident headlines split across the left and right flanks (e.g., `Industrial ⚡` on the left, `Storage` or `Infrastructure` on the right) in clean Manrope light/regular weight (`font-light tracking-tight text-white`).
   - The central installation photography rises up naturally between the two words, creating a 3D architectural framing effect.
3. **Floating Asymmetric Feature Card**:
   - A floating frosted translucent panel (`rounded-2xl bg-white/30 backdrop-blur-md border border-white/40 p-5 text-white`) positioned on the mid-left:
     - High-emphasis sub-label (e.g., `Lith-On C&I 261 kWh` in Lith-On Red `#F74530` or gold accent).
     - Concise 2-line technical description (sub-20ms switchover, 60°C ambient tolerance).
     - Circular micro-CTA link (`View datasheet`).
4. **Bottom Tri-Panel Architectural Shelf**:
   - Three cohesive, rounded cards resting along the lower viewport edge:
     - **Panel 1 (Left — Institutional Proof)**: Metric callout (`500+ MWh Deployed`, `25+ Countries`, or verified institutional client trust).
     - **Panel 2 (Center — Hardware Focus)**: Prominent arched / elevated card showcasing authentic Lith-On BESS enclosures (`Lith-On C&I` or `Lith-On 1 MWh`) in natural daylight.
     - **Panel 3 (Right — Engineering Shield)**: Severe climate resilience badge (`IceBattery® 300–400µm Ceramic Shield`, `60°C Ambient Heat Resilience`, `IP55 Outdoor Rated`).

### Adaptation to Lith-On (Engineering vs. Residential)
- **Lith-On Context**: While the reference image depicts a residential solar home, Lith-On's lead business is **Commercial & Industrial (C&I), High-Rise Residential GRAP Compliance, and Utility-Scale BESS**. It also sells a **Home & small business** range (batteries and inverters for homes, shops and small offices), which has its own page and rules (§2a).
- We adapt the visual composition (soft atmospheric sky, architectural framing, floating translucent cards, and split oversized typography) while featuring **genuine industrial BESS hardware, commercial facility photography, and authentic engineering data**.

### 2a. Two audiences: business and homes (owner decision, 7 Dec 2026)
The site serves two buyer groups that must never be confused. One visual system, two clearly separated doors.

| | For business & utilities | For homes & shops |
|---|---|---|
| **Name in the UI** | "For business & utilities"; products by name (Lith-On-50, Lith-On C&I…) | "Home & small business" (page), "For homes & shops" (menu label) |
| **Where** | `/products/battery-energy-storage-systems` (catalogue), `/products/[slug]`, Solutions, Industries | `/products/home` and one page per product at `/products/[slug]` (owner, 28 Dec 2026) (plus its door on the `/products` hub, the menu group and the homepage two-door band) |
| **Units** | kWh, kW, MWh, tariffs, payback | kVA, V/Ah, appliances, hours of backup |
| **Main action** | Request sizing or a consultation (`/contact`) | WhatsApp (pre-filled with the model) and phone. No form, no "buy" or "enquire" buttons, no checkout |
| **Proof** | Case studies, deployments, certifications, payback | Cycle life, warranty, lithium vs lead-acid, client names |
| **Warranty** | 10-year manufacturer warranty | 5-year standard warranty. Never show "10-year" on home pages |
| **Prices** | Not shown | Not shown (owner, 7 Dec 2026) |

- **Naming:** "Residential societies" stays a C&I industry (housing societies buy storage systems). "Home & small business" means individual homes, shops and small offices. Do not call the home range "residential".
- **Language:** home pages may use plain consumer language ("power cut", "what will it run?"). Business pages keep the engineering register.
- **Separation:** never mix home models into business lists (catalogue filters, comparison tables, the sizing form's product list) or business systems into home lists. Cross-links between the two are one line, not a mixed grid.
- **URLs (owner decision, 8 Dec 2026):** `/products` is the hub with one door per audience and no product grid. The business catalogue lives at `/products/battery-energy-storage-systems`, the home range at `/products/home`. Product detail pages stay flat at `/products/[slug]` (not nested under a category) so their URLs never change if categories are reorganised. Slugs are lowercase words joined by hyphens: no `&`, no abbreviations such as `c&i`. Business-only links ("Browse storage systems", "Compare") go to the catalogue; generic "Products" links go to the hub.
- **Home calculator** (owner request, 28 Dec 2026): the appliance calculator at `/products/home#finder` is called "Home & small business calculator" everywhere (`HOME_CALCULATOR` in `src/data/navigation.ts`), never "residential". It is linked from the footer (Products column and home band), the Products menu, the homepage home-range strip, `/products`, `/calculator`, `/sitemap` and every home product page. "Savings calculator" stays the business tool.
- **Home product pages** (owner request, 28 Dec 2026; `HomeProductPage`): the business product page's layout with home content. Photo carousel, headline rating, highlights, what it runs in a power cut, what it works with, specifications with a switcher limited to its own family, and related home products. Actions are WhatsApp and phone; no form, datasheet, quote button or diesel comparison. Battery pages carry the lithium vs lead-acid band. Cards on `/products/home` open these pages (the specification dialog is retired).
- **Homepage:** a two-door band after the proof strip (`HomeAudienceSplit`), text links only, so the hero keeps the page's one primary action.
- **Homepage on phones and tablets** (below 1024px; owner approval, 17 Dec 2026): the band is replaced by "Which are you?" (`HomeAudienceDoors`), two picture cards right under the hero, one per audience. The hero adds one text link, "Power backup for your home or shop →" (`/products/home`), under its actions, and the products section ends with one line, "Looking for home backup? See the home range →", instead of the home-range strip. Both stay one-line cross-links.
- **Homepage "Why Lith-On"** (owner approval, 17 Dec 2026; `WhyExpandingBento`): one heading with two tabs, "For business & utilities" (opens first) and "For homes & shops". Each tab is its own expanding bento of five tiles, so the two audiences never share a grid. One tile is always open; tapping another moves it to the top-left and grows it (2×2 on desktop's 4 columns, full width on phones' 2 columns) while the rest slide into place (spring, no bounce, instant with reduced motion). Tile grounds: surface, pale blue-grey and white with a hairline, never a pastel rainbow. The home tab uses home-range facts only: 5-year warranty, lithium vs lead-acid figures marked "typical", "built in Ghaziabad" (owner, 17 Dec 2026), and no certifications (owner chose to leave them off). One VOLTY sits on the open tile's top edge (§18).
- **Client names** appear as text, never logos (logos need permission; the Indian Army crest is restricted).
- **Product lineups** (owner decisions, 19 Dec 2026): products stand on one floor line inside a `surface` panel, each with its name and one short fact centred underneath. No floor rule, no boxed frames; the products rise in one after another (M1).
  - **Business** (`ProductsLineup`, `/products/battery-energy-storage-systems` hero): the four catalogue families by capacity, caption "Not to scale".
  - **Home** (`HomeRangeLineup`, `/products/home` hero): four home products, smallest to tallest. Each image's height is 0.5 + 0.4 × (real height ÷ 1,477 mm, the tallest home product), so order holds and small units stay legible; the caption says "Not to scale" and every product shows its real height ("H 565 mm · …"). The product grid further down `/products/home` uses the business catalogue card style (owner decision, 21 Dec 2026): each product fills its stage like `ProductCard`, not to scale, with the rating as the headline figure and the real size ("W × D × H mm") in its spec rows.
  - **`/products` hub doors**: each door opens with a lineup panel of three products in the same style (business: Lith-On-50, Lith-On 1 MWh, Max-20HC-5000 with capacity; home: 1 kW retrofit battery, 2 kVA inverter + battery, 5 kW Premium battery with real height). On phones the panel is 4:3 and every caption keeps the same height so the floor line holds.
  - **Not chosen** (owner, 19 Dec 2026): the overlapping product group (`HomeHeroCluster`). It stays on `/design-system#HomeHero` for reference only.
- **Home hero facts** (owner approval, 19 Dec 2026; `HomeRangeStats`): the `/products/home` hero ends with four facts (LiFePO4, 6,000+ charge cycles, 5-year warranty, product count), each over a small drawing that plays once when the strip scrolls into view (M7): cells filling a battery, a 30-tick cycle dial, five warranty years, one dot per product grouped by family. Figures count up (M3). Figures in ink and drawings in Lith-On Blue, not red (§3). Four across from 1024px; a 2 × 2 grid below, with smaller drawings and figures and a shorter note. Every value comes from `src/data/home-products.ts`; the warranty note names only the families that carry the 5-year warranty.

---

## 3. Brand Colour Tokens

Lith-On's brand colours are precision accents, **not** full-page flood fills.

| Token Name | Hex Code | Role & Usage Rules |
| :--- | :--- | :--- |
| **Lith-On Red** | `#F74530` | **Primary Brand Accent**: High-emphasis calls to action (primary buttons), active status indicators, key numerical callouts, and subtle interactive details. Use sparingly so it remains visually punchy. |
| **Lith-On Red Ink** | `#C2301E` (hover `#A32716`) | **Accessible red**: the brand red measures only 3.59:1 on white, so small red text (under 24px) and filled red buttons carrying white text use this deeper shade (5.6:1). `#F74530` stays for large display numbers, icons, status dots, borders and red text on dark surfaces. |
| **Lith-On Blue** | `#0B3388` | **Secondary Brand Accent**: Technical highlights, selected links, engineering icons, certification badges, and subtle brand reinforcement. Establishes trust and engineering credibility. |

### Colour Usage Rules
1. **Never** use `#0B3388` or dark blue as the full-page or default section background. **Exception (owner decisions, 29 Nov and 17 Dec 2026):** one Lith-On blue section band per page is allowed, for any content that suits a strong band (a statistic band, the standards, an engineering story). It follows the strong-ground rules in §11: never the closing section, never next to the page's dark band, and never holding a red button.
2. **Never** create a website where every section is blue.
3. Avoid alternating large red and blue backgrounds simply to display brand colours.
4. Keep at least 85% of page surfaces white or light neutral.
5. Use red deliberately and sparingly—when everything is red, nothing stands out.
6. Use blue selectively for technical authority and brand recognition.
7. Preserve strict WCAG AA contrast (minimum 4.5:1 for body copy, 3:1 for large headings).
8. Do not introduce unrelated purple, cyan neon gradients, or multi-colour decorative flourishes.
9. Do not recolour or distort the official Lith-On logo.
10. **Third-party marks keep their own colours (owner decision, 23 Dec 2026).** Social-network logos (for example LinkedIn's "in" mark in LinkedIn blue `#0A66C2`) are shown in their owner's official colour and shape, never recoloured to the Lith-On palette. Use only the mark itself, at icon size, and never use its colour for text, buttons or grounds.
11. If a dark surface is required for a specific purpose (e.g., deep technical terminal, evening product photograph, or compact footer), treat it as an intentional exception, not the default theme.

### 3a. Home-range illustration colours (owner decisions, 14 Dec 2026)

Allowed **only inside home-range illustrations** (the house in the house ladder, `src/components/home-range/LadderHouse.tsx`, and later home-range figures), never for text, buttons, section grounds or business pages. They make a home drawing feel lived-in and show, at a glance, what has power. Brand red and blue keep their roles: **blue marks what a Lith-On system powers**, red is only the status dot on the Lith-On unit and the "Power cut" tag. The night scene is an illustration on its own card, not a dark section, so it does not count as the page's dark surface (§11).

**The rule of contrast:** at night, a room the system backs up is the warmest, lightest thing in the picture; a room without backup is the darkest, darker than the sky outside. An appliance that is on is blue (pale blue body, Lith-On Blue line); one that is off is grey in a lit room and nearly invisible in a dark one.

| Group | Name | Hex | Use |
| :--- | :--- | :--- | :--- |
| Light | Lamp light | `#FFF1D6` | Wall of a room the system keeps lit |
| Light | Lamp | `#F2B544` | Lit bulb, its light cone (faded) and the sun |
| Power | Appliance on | `#DCE6FA` + Lith-On Blue | Body and line of an appliance the system runs; TV screen on is Lith-On Blue |
| Power | Appliance off (lit room) | `#FFFFFF` / `#AEB5C0` | Body and line of an appliance that is not running |
| Power | TV off | `#2A303C` (`#262C38` in a dark room) | Blank screen |
| Night | Night sky | `#6B7794` | Sky during a power cut: a muted dusk blue-grey, lighter than the dark rooms so the house carries the darkness (owner, 14 Dec 2026: not a deep blue) |
| Night | Moon and stars | `#F4EEDB` | Moon, stars, moonlit window glint, icon on the night card |
| Night | Dark room | `#323A4A` | Wall of a room without backup; also the "Power cut" pill and card |
| Night | Dark furniture | `#3D4657` / `#586174` | Fill and line of furniture and appliances in a dark room |
| Night | Dark cloth | `#4A5770` | Blankets and sofa in a dark room |
| Night | Window at night | `#3A4661` | Window glass |
| Night | Night roof / panels | `#454D5D` / `#5C6679` | Roof and idle solar panels |
| Night | Night lawn | `#56635B` | Ground strip |
| Night | Night trees | `#748B76` / `#637A66` | Trees and plants |
| Night | Pole and railing | `#B4BBC8` (tree trunk `#4A5262`) | Grid pole, terrace railing |
| Day | Day sky | `#EEF4FB` | Daytime sky, window glass by day |
| Day | Day room | `#FAFAF8` | Room walls by day |
| Day | Roof / idle panels | `#4B5563` / `#B7C0CC` | Roof; panels not shown working |
| Day | Lawn | `#E3E8DD` | Ground strip |
| Day | Sage / deep sage | `#A9BFA6` / `#8FA98C` | Trees and plants |
| Day | Cloth | `#C9D6EE` | Blankets and soft furnishings |

---

## 4. Neutral Background & Typography Palette

The site is built upon a light-first, natural architectural neutral system:

| Role | Token / Hex | Semantic Purpose |
| :--- | :--- | :--- |
| **Pure White** | `#FFFFFF` | Primary canvas for heroes, main articles, and alternating content sections. |
| **Second ground** (`canvas-warm`) | `#EEF0F3` | Secondary section background: a cool off-white 6% under white, so the alternation reads on every screen (was `#FAFAF8`, which was indistinguishable from white; changed 29 Nov 2026). The token keeps its old name. |
| **Light Neutral Grey** | `#F3F4F6` | Subtle contrast surface for technical comparison panels, specification tables, and input fields. |
| **Pale Blue-Grey Surface** | `#F0F4F8` | Optional light accent surface for engineering telemetry cards and badge containers. |
| **Subtle Border Neutral** | `#E5E7EB` / `#E2E8F0` | Delicate 1px structural dividing lines for cards, tables, and navigation boundaries. |
| **Primary Text (Charcoal)** | `#111827` (Slate 900) | High-contrast, near-black tone for all headings, body copy, and data values. |
| **Secondary Text (Neutral)** | `#4B5563` (Gray 600) | Calm, readable neutral tone for supporting descriptions, subtitles, and captions. |
| **Muted Metadata** (`ink-3`) | `#646B78` | Low-emphasis labels, timestamps, and breadcrumbs. Darkened from `#6B7280` on 29 Nov 2026 so it holds 4.5:1 on `surface` and `canvas-warm`. |
| **Stage Dark** (`stage-dark`) | `#0E1116` | The single permitted dark photographic band per page (§11). Never a CTA background. |
| **Strong Line** (`line-strong`) | `#D1D5DB` | Secondary-button outlines and emphasised dividers. |

---

## 5. Typography System

**Manrope is the only typeface**, loaded through `next/font/google` as `--font-manrope`. Do not add fonts. Monospace is reserved for model codes (LO-MC-260) and true tabular data inside spec tables; everywhere else numbers use Manrope with tabular figures.

### Type scale (tokens in `src/app/globals.css`, utilities `text-display-xl` … `text-label`)

| Token / utility | Desktop | Phone | Weight | Line height | Tracking | Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-xl` | 88px | 44px | 300 | 0.98 | -0.035em | Homepage hero only |
| `display-l` | 64px | 36px | 300 | 1.02 | -0.03em | Inner-page heroes |
| `heading-1` | 48px | 30px | 400 | 1.08 | -0.025em | Section headings |
| `heading-2` | 32px | 24px | 500 | 1.15 | -0.02em | Sub-sections, feature titles |
| `heading-3` | 22px | 19px | 500 | 1.25 | -0.01em | Item titles |
| `lead` | 20px | 17px | 400 | 1.55 | normal | One-sentence section intros |
| `body` | 17px | 16px | 400 | 1.65 | normal | Running text |
| `small` | 14px | 14px | 400 | 1.5 | normal | Captions, metadata |
| `label` | 13px | 13px | 600 | 1.3 | normal | Labels, tabs, tags |
| `stat-xl` | 120px | 64px | 300 | 0.9 | -0.04em | Hero statistics (tabular figures) |
| `stat-l` | 64px | 40px | 300 | 1 | -0.03em | Inline statistics |

Sizes scale fluidly between 375px and 1440px with `clamp()`.

### Rules
- Headlines aim for 7 words or fewer.
- **The two-tone headline (second line in Lith-On Blue, weight 500) is used at most once per page**, for that page's main statement.
- Body text is never smaller than 16px; captions never smaller than 13px.
- **Case rule:** labels, tags, table heads, captions, nav links and buttons are sentence case with normal tracking. Uppercase only for acronyms (BESS, IEC, CAQM GRAP), model codes and the registered company name.
- Muted text is never lighter than `ink-3` (#646B78) on light surfaces (4.5:1).

---

## 6. Spacing, Grid & Containers

- **Base scale (8px):** 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112.
- **Section rhythm** (utilities `section`, `section-tight`, `section-loose`): default 80px desktop / 56px phone; tight 64px / 48px between closely related sections; loose 112px / 72px around a statement section. Vary the rhythm deliberately; never one gap everywhere. (Reduced from 128 / 96 / 160 on 11 Dec 2026 so sections fit one screen; this also brings design.md in line with the 80–120px range in AGENTS.md.)
- **Section opener spacing:** `SectionIntro` leaves 32px (phone) / 40px (desktop) between the heading block and the section's content.
- **One section, one screen (desktop):** at 1440 × 900 and 1280 × 800, **what the visitor sees at one time** fits inside the usable screen under the header (`--screen`, about `100svh − 80px`): either the whole section (heading + main content), or the pinned or stacked frame of a section that scrolls through its content. References: microtek.in (every home section 55–85% of the screen) and razorpay.com (a 4,420px product block that shows one 624–656px sticky card at a time). Measured gaps and the rollout: `docs/SCREEN_FIT_PLAN.md`.
  - **Long lists of parallel items** (product families, industries, process steps, services, case studies): never stack them all down the page. Use, in this order of preference: `TabbedPanels` (3–6 topics), `HorizontalRail` (one row, swipe or arrow), `StackedCards` (sticky cards that pile like a deck under a sticky chip bar, after razorpay.com), or `ScrollStory` (pinned media + chapters).
  - **One row of cards on desktop.** A row of 3–4 cards may sit inside a section or card; more goes into a rail, tabs or a "View all" link, never into a second or third row (razorpay.com: tabs + one row + next arrow).
  - **Heading beside, not above, a large figure.** When a figure or photo is taller than about half the screen, put the heading, lead and keys in a side column (4 of 12) and the figure in the other 8, so the heading block does not push the figure below the fold.
  - **Size media to the screen, not only to the column:** cap tall figures with `max-h-[calc(var(--screen)-…)]` and cap a fixed-ratio figure's width from the screen height (as `SlideFigure fitScreen` does), rather than a fixed aspect ratio alone.
  - **Height-aware padding:** on desktop, section padding may shrink on short screens (`clamp(56px, 9svh, 80px)` for the default rhythm) so the rhythm above stays true at 900px tall and gives back space at 800px.
  - **Check it, don't eyeball it:** measure on a production build (`npm run build` + `next start`) at both sizes; a section passes if it fits, or if its sticky frame fits.
  - Exempt: long-form reading pages (legal, blog articles, FAQs) and forms, which scroll by nature; the home hero's scroll-driven scene. Phones (< 1024px) stack normally.
- **Grid:** 12 columns, 24px gutters (16px on phones).
- **Container** (`container-site`): max 1360px, centred, 24px side padding (16px on phones). Reading measure (`measure`): 68ch. Full-bleed media breaks out of the container on purpose.
- **Radii, one per level:** `radius-media` 20px (large media, panels), `radius-control` 12px (inputs, small cards), full round for buttons and tags only.

---

## 7. Layout Principles

1. **Avoid Repetitive Three-Card Grids**: Do not force every section into a uniform row of 3 rounded boxes. Instead, use:
   - Split asymmetric compositions (60% image / 40% text).
   - Horizontal editorial data strips.
   - Clean tabular specification matrixes.
   - Restrained two-column side-by-side technical breakdowns.
   - Full-bleed architectural photography dividers.
2. **Open Structure Over Boxed Containers**: Use whitespace, subtle 1px divider lines, and typography scale to organize content rather than enclosing every single paragraph in a card.
3. **Selective Overlapping Panels**: Offset panels inspired by modern architecture (e.g., an authentic BESS photograph overlapping a subtle neutral panel) add tactile dimension without cluttered glassmorphism.

### 7a. Homepage on phones and tablets (owner approval, 17 Dec 2026)
Below 1024px the homepage has its own layout; desktop is unchanged.
- **Swipe cards** (`SwipeCards`) for "Five problems" and "Engineering": one card per topic in a native swipe rail, the next card peeking in at the edge. A chip row above stays pinned under the header (`--header-pinned`) while the section is on screen, follows the swipe and jumps to a card on tap. All cards in a rail share one height, so card copy is kept to near-equal lengths (phone copy lives beside the desktop copy in the component; same facts). Charts and figures start when a card comes on screen and replay each time it is swiped back in. Problem charts drop their heading line on cards and show "Schematic" in the corner. Engineering cards hide the figure's level buttons and caption (the figure cycles on its own) and carry one BESS.engineer CC BY 4.0 credit line under the rail.
- **Capacity ladder** for the four product families: one row per family, smallest to largest, each a link with its cut-out, capacity, power and format, and a bar on the same log scale as the desktop axis (10 kWh to 10 MWh), labelled as such.
- **Bottom action bar** (`HomeActionBar`) once the hero's actions have scrolled away, hidden over the footer: "For business / Get sizing" (Lith-On Red, `/contact?type=assessment`) and "On WhatsApp / Home backup".
- "Photo needed" slots stay off phones until real photographs arrive.

---

## 8. Hero-Section Guidelines

Every page uses one of four `PageHero` variants (`src/components/system/PageHero.tsx`). The variant is chosen by the page's material, and neighbouring pages in the same nav group should not all use the same one.

| Variant | Composition | Use for |
| :--- | :--- | :--- |
| **Product** | Product cut-out large on a light stage, headline and one sentence beside it | Homepage, Products, product detail |
| **Image** | Full-bleed photograph, headline on a gentle scrim | Solutions, Industries, About, Case study detail, Services |
| **Editorial** | Very large statement with a supporting visual or numbered index | Technology, Why Lith-On, Warranty, Financing |
| **Utility** | Compact headline and lead, no visual | Contact, FAQs, Certifications, Legal, Calculator |

Rules:
- Headline, one sentence and at most two actions (primary + secondary). No chip clusters.
- The headline, sentence and primary action are visible at 1280 × 800 without scrolling.
- Rendered environments and generated renders need no label (decided 12 Dec 2026, see §12 "Illustrative renders and explainer figures"). The "Illustrative scene" and "Illustrative render" labels and the `illustrative` prop were removed from the whole site on 28 Dec 2026 (owner). Never name a real customer, site or project under a render (anti-pattern 6).
- Overlays: a black-to-transparent scrim of at most 60% only behind text.
- **Catalogue heroes** (owner decision, 19 Dec 2026): `/products/battery-energy-storage-systems` and `/products/home` share one layout instead of a `PageHero` variant: breadcrumb; headline on the left (7 columns) with the lead and actions on the right (5 columns), bottom-aligned; then a full-width product lineup panel (§2a "Product lineups"). The home page adds its fact strip (`HomeRangeStats`) under the panel.

---

## 9. Navigation & Header

- **Five primary items:** Products · Solutions · Industries · Technology · Company. Supporting pages live inside their groups: Company holds About, Capabilities, Why Lith-On, Case Studies, Certifications, Sustainability, Distributors, Careers and Contact; Products holds the business catalogue (`/products/battery-energy-storage-systems`), Resources, Calculator, Warranty and the Home & small business range (`/products/home`); Solutions holds Services, Grid Services and Financing; Technology holds Insights (`/blog`) and FAQs. Every public page sits in exactly one header group, and a panel never lists its own overview page twice (updated 26 Nov 2026).
- **Header:** white, compact; becomes translucent (`bg-white/85` + blur) with a hairline after scrolling. Logo left, nav centre, one primary action right ("Get quote"). From the `xl` breakpoint (1280px) a quiet two-line phone link ("Talk to an engineer" over the toll-free number, 1800-202-3343) sits just left of "Get quote", for B2B buyers who prefer to call (owner decision 11 Dec 2026, inspired by microtek.in's header contact). It is a text link, never a second button, and is hidden below `xl` so the nav keeps its room; phones keep the call icon in the bar. The number also appears inside the menus.
- **Pinned and sticky elements sit under the shrunk header.** After scrolling, the header slides up 16px, so its visible edge is at 65px (80px + 1px border − 16px). Every pin and sticky offset (hero, `ScrollStory`, `HorizontalRail`, `SectionNav`, reading progress) uses `--header-pinned` in CSS or `HEADER_PINNED` (`src/components/layout/header-metrics.ts`) in JS, never a hard-coded 80px, so the gap above a pinned frame matches its side and bottom gaps (11 Dec 2026).
- **Mega-menus:** full-width panels that can show product cut-outs or a featured image; open on hover and on keyboard focus; close on Escape. The Products panel has two labelled groups, "For business & utilities" (left, wider) and "For homes & shops" (right, after a hairline), with shared links and the phone number in a bottom row (§2a). The mobile sheet uses the same two subheadings.
- **Mobile:** full-screen sheet with large rows and the primary action anchored at the bottom. At the top, two audience doors ("For business & utilities", "For homes & shops"). Each group opens into two-column tiles: a 40px white well holding a 20px Lith-On Blue icon (or the product cut-out), a 16px medium label and a 13px figure or description, the same on every tile. Products first asks "For business & utilities" or "For homes & shops", then lists only that category's products, with a back link (owner, 17 Dec 2026).
- **Footer directory** (owner, 28 Dec 2026): the footer groups links by what a visitor is looking for and does not copy the header groups. Four columns: Products (starting points only: all products, business battery storage, home & small business, savings calculator, home & small business calculator, datasheets), Solutions (with Industries and Case studies), Resources (Technology, certifications, warranty, FAQs, Insights) and Company. Below them, a product band on the same rails names every product once: "Business systems" on the left (all twelve, smallest to largest) and "Home & small business" on the right (every home product under its family). Model names never appear in the four columns. Individual Insights articles stay behind the Insights link. New public pages are added to `/sitemap` first, and to the footer only if they are key pages.
- **Footer on phones and tablets:** the link columns and the product band fold into accordions (44px rows), with "Business systems" and "Home & small business" straight after Products; desktop keeps the columns (owner, 17 Dec 2026).
- **Page transitions:** a subtle fade + rise via React `<ViewTransition>` (see `docs/MOTION_SYSTEM.md`). The header is anchored and never moves during a transition.

---

## 10. Buttons & Interactive Controls

One `Button` component (`src/components/system/Button.tsx`) with three variants, 48px tall (40px small), pill-shaped, sentence case, with all states (default, hover, focus-visible, active, disabled, loading):

| Variant | Look | Use |
| :--- | :--- | :--- |
| `primary` | Lith-On Red Ink `#C2301E` fill, white text; hover `#A32716` | The one main action in a view |
| `secondary` | Ink outline on light; white outline on dark | Second action |
| `tertiary` | Text link with an arrow icon spaced 8px from the label; underline grows on hover | Inline navigation, "View product" |

- Never two filled buttons side by side.
- Focus ring: 2px Lith-On Blue, 2px offset (white on dark surfaces), appearing instantly.
- Hover feedback uses colour and a 4px arrow nudge, never layout shifts.

---

## 11. Surfaces, Cards & Dark Sections

### Surfaces
`canvas` #FFFFFF · `canvas-warm` #EEF0F3 (the second section ground) · `surface` #F3F4F6 (spec tables, inputs, behind product cut-outs) · `line` #E5E7EB hairlines.

### Cards are the exception, not the default
Use a card only when the information genuinely benefits from being grouped (a product in a catalogue, a selectable option, a form). Prefer, in this order: open layouts with hairline separators, asymmetric editorial splits, full-width photography, large typography, horizontal rails, interactive diagrams. Product photography is shown without containers wherever possible.

When a card is used: `radius-control` or `radius-media`, a 1px `line` border **or** a soft shadow (never both), and no card inside a card.

### Dark photographic band (`stage-dark` #0E1116)
- **At most one per page.**
- Used for visual contrast and storytelling: a full-bleed photograph, a dramatic statistic, a defence or extreme-environment story.
- **Never for closing calls to action**, and never simply as a replacement for the old blue banners.
- Text on it uses white and `#C9CED6`; the red accent stays `#F74530` (it has more contrast on dark).
- At most one also means none is fine. Anatomy figures always sit on their own light card (`bx-plate`, `data-theme="light"`) and never count as a page's dark surface. Since 14 Dec 2026 the homepage has no dark surface: the engineering tabs show Anatomy figures, which replaced the dark IceBattery diagram stage (owner decision 14 Dec 2026).

### Strong grounds (owner decisions, 29 Nov and 17 Dec 2026)
- A page body carries **at most two strong grounds**: one Lith-On blue band (#0B3388) and one dark band (`stage-dark` or `ink` #111827). Either may be used alone; never two blue or two dark bands. An image hero's photograph does not count.
- The two are never next to each other (at least one light section between them), neither is the closing section, and each holds its section's strongest content (a statistic band, an engineering story, a defence story, the standards).
- The dark band sits mid-page or later, never directly under the hero. The blue band may sit directly under the hero when it is a statistic band.
- **No red on blue:** a blue band never holds a red button or red figures (red against full-strength blue looks harsh). Its action is a white or tertiary on-dark button; stat accents stay white.
- Text on either uses `on-dark` and `on-dark-2`; buttons use `tone="dark"`. Links on blue use a light blue (#B9CBF5), never Lith-On Blue.
- Red ink (#C2301E) is never a section ground. It may appear only as a thin accent band carrying one short statement. A red bento tile (below) is a tile, not a section ground.

### Gradient bento tiles (owner decision, 19 Dec 2026)
Inside a `BentoGrid`, tiles may use soft gradient grounds instead of flat grey. `BentoTile surface=` with classes in `src/app/globals.css`:

| Surface | Class | Ground | Use for |
| :--- | :--- | :--- | :--- |
| `wash` | `.tile-wash` | Pale blue gradient with a soft blue glow at the top right | Most tiles: engineering facts, standards, IceBattery® |
| `tint-red` | `.tile-warm` | Pale warm gradient with a faint red glow at the top left | Proof figures: deployments, plant, capacity |
| `blue` | `.tile-blue` | Deep Lith-On blue gradient (#1243A8 → #0B3388 → #071D4F) | The grid's lead tile: a product cut-out or the key figure |
| `red` | `.tile-red` | Red gradient (#D83522 → #8A2112) | One critical figure (for example &lt;20 ms) |

Optional `.tile-rings` (an `aria-hidden` layer) adds faint concentric rings in the bottom-right corner, on any of the four.

Rules:
- **At most one `blue` and one `red` tile per grid**, never side by side or one directly above the other. The other tiles are `wash`, `tint-red`, `surface` or `plain`, so a grid never reads as red-and-blue stripes.
- Tiles do not count toward the page's strong grounds (one blue band, one dark band); but a bento with a `blue` or `red` tile never sits inside the page's blue or dark band, and never next to it.
- `blue` and `red` re-point the text tokens to white, so content needs no colour changes. **No red on blue**: no red button or red figure on the `blue` tile; the `red` tile holds no button at all, only a figure, a label, a short line and at most a white tertiary link.
- Text on `red` stays in the upper-left and middle of the tile, over the darker part of the gradient, where white is above 4.5:1. Large figures only (`text-stat-l`) for the headline number.
- No neon, no hue shifts beyond blue and red, no glowing borders, no animated gradients. Gradients are never behind photographs, maps or Anatomy figures (those keep their own light card).
- Reviewed on `/design-system#BentoGradient` before any live page uses it.

### Pattern grounds (owner decision, 29 Nov 2026)
Repeating SVG patterns drawn from Lith-On's engineering world, in `src/app/globals.css`. Apply `ground-pattern` plus one `pattern-*` class to a section; add `pattern-on-dark` on a dark or blue ground and `pattern-fade` to clear the pattern behind the heading. Previewed at `/design-system#Patterns`.

| Class | Pattern | Use for |
| :--- | :--- | :--- |
| `pattern-grid` | Engineering grid | Spec tables, compare tables, calculators, tools |
| `pattern-dots` | Dot grid | Quiet statement sections, the dark defence band |
| `pattern-plus` | Plus marks | Standards and certification |
| `pattern-hex` | Cell honeycomb | Cells, IceBattery, pack engineering |
| `pattern-wave` | AC waveform | Power quality, the under-20 ms cutover |
| `pattern-circuit` | Busbar lines | Solar, grid services, EMS flows |
| `pattern-cells` | Cell rows | Manufacturing, process, parts |
| `pattern-hatch` | Diagonal hatch | Fraud and safety notices only |

Rules:
- **One patterned section per page** (a fraud notice plate counts as the page's one).
- The tile is a colourless mask; its colour comes from a token. Strength is tokenised: `--pattern-opacity-light` 0.07, `--pattern-opacity-dark` 0.14, 0.05 on a notice plate with running text.
- Never animated, never behind photographs, maps or interactive diagrams, never on the hero or the closing section.

### Closing sections
Each page ends with one of four light, editorial `ClosingCTA` variants: **Statement** (large type + action), **Split** (image + action), **Inline** (one line + action), **Image** (large photograph or swipeable set + action on an overlapping white panel). Rotate variants across pages.
- **Image** (owner decision, 21 Dec 2026): a 16:9 photograph or swipeable `ImageCarousel` (`tone="photo"`: thin edge arrows and dots, no autoplay) inside the page width on `canvas-warm`, about two-thirds of it, with the heading, lead and actions on a white `canvas` panel (`radius-media`, `shadow-panel`) that overlaps only the photo's left edge from 1024px; on phones the panel stacks below the photo. Text and the red button never sit directly on the photograph, so this is not a dark photographic band.

---

## 12. Imagery & Asset Guidelines

- **Source of Truth**: All photography and technical schematics originate from `data-sources/` and verified project assets.
- **Equipment Authenticity**: Depict genuine Lith-On hardware:
  - Lith-On C&I 261 kWh Outdoor All-in-One Cabinet.
  - Lith-On-50 50 kWh Modular Enclosure.
  - Lith-On 1 MWh Weatherproof Container.
  - Max-20HC-5000 5.0 MWh Utility Container.
  - Ghaziabad 20,000 sq. ft. manufacturing facility and testing bays.
  - Home range studio cut-outs in `public/images/products/home/` (from `data-sources/lith-on-reco/img`). Catalogue and proposal scenes with houses, people or air conditioners are renders: do not use them as product photos (approved "In place" scenes: see "Home scenes" below). Never show any image or label reading "Made in China", or the company's former name.
- **Generated product cut-outs and scenes** (owner decision, 19 Dec 2026): the renders in `public/images/vivek/` (from `data-sources/lith-on-vivek`) are approved as the product images of the Lith-On-50, Lith-On C&I 261, Magna / Lith-On 1 MWh and Max-20HC, and as sector, hero and "In place" scenes. Product images keep the renders' own white background, never removed (owner, 19 Dec 2026). The site uses `*-trim.webp` copies: the same render with the empty white border trimmed to a thin margin, so it sizes like the catalogue cut-outs. On a grey stage they are blended with `mix-blend-multiply`. They show only the product's look: no capacity, rating or label text in them is a source. Never caption one as a named customer, site or project (anti-pattern 11): where a section names one (for example the Invertis University figures on `/industries`), show that site's own photograph or a `PhotoNeeded` slot, never a render. One exception: the Education chapter on `/industries` keeps the generated campus scene, with no label (owner, 28 Dec 2026); its alt text never names Invertis. "A closer look" markers (`src/data/product-hotspots.ts`) sit on the photo they were placed on; since 28 Dec 2026 (owner) the Max-20HC-5000 and Lith-On 1 MWh use the sharper renders from the top of their pages, with the markers placed again. Changing a photo always means placing its markers again.
- **Home scenes** (owner decision, 28 Dec 2026): the ten renders in `public/images/products/home/scenes/` are approved as "In place" scenes on home product pages, below Highlights, in the same section the business pages use (`ProductScenes`): small photos with a short caption, all visible at once (two or three side by side, a single one beside the heading, stacked on phones), never one full-width picture or a carousel. Always show the complete picture (owner request, 30 Dec 2026): no cropped versions, and the frame takes the pictures' own shape (1660 × 986 on home pages, 16:9 on business pages). Which scene goes with which product is set in `src/data/home-products.ts` (`scenes`). They show the product in use, not its specifications: never use them as the product photo, never read a rating from a label in them, and never caption one as a named customer or site.
- **Home connection diagrams** (owner request, 30 Dec 2026): four supplied drawings in `public/images/products/home/diagrams/` (originals in `data-sources/home-diagrams-2026-12/`) show how a home product connects to solar, the grid and the home. On pages that have one, `ProductConnections` replaces the plain "In place" section: the diagram and two scenes sit in one row of three equal columns from 1024px (owner request, 30 Dec 2026), all in the same frame, the scenes' own shape, and further scenes sit in a row below. The files carry no lettering: labels are real text, set in `src/data/home-products.ts` (`diagram`), and hidden where the picture is narrower than 352px, such as on small phones, where the caption explains the flow. When a scene or diagram shows a different model from the page's product, its caption says which model is shown.
- **Illustrative renders and explainer figures** (decided 12 Dec 2026): Exploded views, teardowns, cutaways and isometric figures of BESS hardware may be generated rather than photographed, including drawings of Lith-On equipment. No "Illustrative" or "Schematic" label is required (decided 12 Dec 2026). Numbers in a figure still come from a cited source, and third-party data (for example BESS.engineer, CC BY 4.0) keeps its credit line. New figures are reviewed on `/design-system` first; the Anatomy kit lives in `src/components/iso/` and figures in `src/components/figures/`. Where no source shows Lith-On's own design, a figure may show a "typical" example (title or caption says so) with no assumed numbers; simulations on assumed inputs stay on `/design-system`, marked "assumed" (AGENTS.md, Asset Authenticity). Once approved, one figure component serves every page it appears on (for example the homepage engineering tabs and `/technology`), so a change to a figure changes every page that shows it. Diagrams that a figure replaces stay on `/design-system#Retired` for reference, never on a live page.
- **Image Processing**: Clean, natural color balance with true daylight tones. Avoid hyper-saturated cybernetic filters or artificial lens flares. One exception (owner decision, 19 Dec 2026): the `/technology` hero uses the sunset render with lit cabinets (`vivek/banners/technology-glow-with-container.webp`). Do not reuse its glow look elsewhere.
- **Grey photo backdrops** (19 Dec 2026): a few home-range studio photos were shot on light grey (#F7F7F7: `bat-1kw`, `bat-stack`, `inv-stack`, `erickshaw-battery`; #FBFBFB: `inv-5`). `mix-blend-multiply` cannot hide grey, so `globals.css` lifts those images' brightness just enough to turn the backdrop white (about 3%, invisible on the product). The files stay unchanged. Add any new photo with a grey backdrop to that rule rather than editing the file.
- **Accessibility**: All images must include descriptive, informative `alt` text. Purely decorative elements must carry empty `alt=""`.
- **Fit the frame to the photo**: Portrait photographs go in portrait frames (4:5 or taller). Never stretch a photo much past its native pixel size or crop a portrait into a wide frame.
- **Photo-needed slots** (owner decision, 26 Nov 2026): Where the only available image is too small for its frame, carries slide text, or is not genuine, show `PhotoNeeded` instead. It is a deliberately visible reminder (dashed frame, "Photo needed", what to shoot and the minimum size) and stays until the photograph arrives. `grep -rn "PhotoNeeded" src` lists every open slot. Replace all of them before launch.
- **Slides and infographics** (owner decision, 26 Nov 2026): Deck slides, infographics and catalogue crops may be shown as-is, text included, through `SlideFigure`: a caption, the source deck and slide, a link to the full-size file, and `alt` text that summarises the figures. Their numbers must match `LITHON_DATA_VAULT.md`. Use them as supporting figures inside a page, never as a hero. Crops live in `public/images/deck/`.

---

## 13. Motion & Interaction

Motion is a design language of its own and is used **intentionally, not maximally**. Full specification and API: `docs/MOTION_SYSTEM.md`.

### Budget
- On any page: **at most two sophisticated scroll experiences** (pinned story or scroll-driven rail), a few interactive components, subtle entrances elsewhere, and **some sections completely static**.
- At most one entrance reveal per section. Nothing animates continuously (no pulsing, floating or looping), except a diagram the visitor is actively interacting with.
- **Approved exceptions** (owner decisions, recorded so audits do not flag them):
  - **Footer cityscape drift** (29 Nov 2026): the footer's line-art cityscape drifts slowly right to left, continuously, on every page (`.animate-cityscape`, one loop every 90 s). It stays still under `prefers-reduced-motion: reduce`.
  - **Homepage hero district markers** (29 Nov 2026): the red markers on the city map pulse continuously (a blink plus two rippling rings, staggered across the city), so they read as clickable. Still under `prefers-reduced-motion: reduce`.
  - **Microgrid flow** (owner, 22 Dec 2026; `MicrogridVisual` in `ChallengeVisuals.tsx`, live on `/solutions#microgrids` and, since 30 Dec 2026, in the homepage's "Five problems" section): once the diagram has drawn, soft light pulses run continuously along its two blue power lines (solar to battery, battery to site), so power reads as flowing. The lines stay solid so they are not confused with the dashed standby/optional lines. Final drawing, no flow, under `prefers-reduced-motion: reduce`.
  - **Engineering figures** (owner, 30 Dec 2026; `ContainerExplode`, `IceBatteryShield`, `CutoverFigure`, `LfpCell` and `BmsChain` in `src/components/figures/`, live in "The engineering inside each cabinet" on the homepage and on `/technology`): these five Anatomy figures loop through their states continuously while on screen, and hovering does not pause them. Using a figure's buttons holds the chosen view for about 6 s, then the loop resumes. They stop off screen and do not loop under `prefers-reduced-motion: reduce`. The homepage topic tabs never advance on their own.
  - **VOLTY mascot** (29 Nov 2026): VOLTY's sky landing and his hands-on-hips stance loop (at the bottom of the screen and inside the open panel; 8 Dec 2026, replacing the fist-raise idle loop there) are allowed while visible. He no longer wanders along the bottom edge (owner, 8 Dec 2026). Also allowed: as are his homepage landing inside the city image and his flight into the panel. His 5 s power pose (fist raised, 30 Nov 2026) plays once per trigger, never on a loop. He is the one character on the site; see §18. Still poses under `prefers-reduced-motion: reduce`.

  - **Expanding tiles** (owner, 21 Dec 2026; `SolarCycleBento`, live on `/solutions#solar-cycle` since 21 Dec 2026): a row of three photo tiles that, at rest, sit at equal width with no gap and square inner corners so they read as one picture (the three images are exact thirds of one scene, and the row is at least 16:9 so every crop is trimmed top and bottom by the same amount and the seams line up). Hovering, focusing or pressing a tile splits the row (12px gaps, all corners round), widens that tile (flex-grow 2.4 against 1), zooms its photo to 1.03 and fades in its description (a lead sentence and two or three sourced points); the others narrow. Pointer or focus leaving the row puts the picture back together. 900 ms, ease-out `cubic-bezier(0.25,1,0.5,1)` (softer than the default ease-out, no overshoot), description fading in after 300 ms. This animates width, gap and corner radius, an exception to "animate transform and opacity only" that is kept to rows of three or four tiles. Its entrance (the row rises as one piece, then the three captions rise left to right) counts as the section's one entrance. Text sits on the photos over a scrim of at most 60% (§6). Below 1024px: a swipe row (scroll-snap, the next tile peeks in, "Swipe to see all three steps" under it), every tile open with its full text. At rest a copy of the whole scene sits behind the tiles so no seam ever shows white. Reduced motion: no entrance, instant changes.

### The eleven patterns (the only ones allowed)
| # | Pattern | Library |
| :--- | :--- | :--- |
| M1 | Reveal: fade + 24px rise, once | Motion |
| M2 | Line reveal: headline lines rise from a mask | Motion |
| M3 | Count-up: numbers count to their value with tabular figures | Motion |
| M4 | Scroll story: media pins while chapters scroll past (desktop only) | GSAP ScrollTrigger |
| M5 | Scroll rail: vertical scroll drives a horizontal track (desktop), which can also be dragged or swiped sideways in both directions (owner, 28 Dec 2026); native swipe on phones | GSAP ScrollTrigger |
| M6 | Parallax media: image drifts inside its frame | GSAP ScrollTrigger |
| M7 | Diagram draw: SVG strokes and values animate in view | GSAP or Motion |
| M8 | Hover: image scale 1.03 inside a clipped frame, arrow nudge, underline grow. Product-page scenes zoom to 1.08 (owner request, 30 Dec 2026; their diagrams stay at 1.03 so no label is cut off); on scenes a title and one line of detail rise over a dark fade at the foot of the photo. The caption stays below, so phones miss nothing | CSS |
| M9 | Page transition: subtle fade + 12px rise | React `<ViewTransition>` |
| M10 | Scroll word reveal: a statement's words brighten from 15% to full opacity in reading order, tied to scroll (owner, 23 Dec 2026). One statement per page at most; first use `/about` "Our story" | GSAP ScrollTrigger |
| M11 | Photo reveal (owner request, 30 Dec 2026; `PhotoReveal`): each photo fades in while the picture settles from 1.16 to its normal size inside its frame, once, 90ms apart along a row. Used in "How it connects" and "In place" on product pages, where the row counts as the section's one entrance | CSS + Motion `inView` |

Smooth scrolling: **Lenis**, synchronised with ScrollTrigger, disabled for reduced motion and on touch devices (native scrolling is kept on phones).

### Tokens
Durations `fast` 250ms, `standard` 500ms, `relaxed` 800ms, `deliberate` 1200ms; ease-out `cubic-bezier(0.16,1,0.3,1)`; ease-in-out `power3.inOut`; stagger 60ms (lines) / 90ms (items).

### Rules
- Animate `transform` and `opacity` only. Exception: expanding tiles (§13 Budget, approved exceptions) may animate width, gap and corner radius.
- `prefers-reduced-motion: reduce` makes M1–M3 instant, turns M4/M5 into ordinary stacked/swipe layouts, and disables M6, M9, M11, M10 (text shows fully lit) and Lenis.
- All content is present and readable without JavaScript; motion only enhances.
- Desktop and phone are designed as separate experiences: pinned stories become stacked chapters with their own images, scroll rails become native swipe, hover interactions become tap interactions. Never sacrifice phone usability to keep a desktop animation.

---

## 14. Accessibility & Quality Standards

- **Contrast**: Text elements must meet or exceed WCAG 2.1 AA standards (minimum 4.5:1 for body copy against light backgrounds).
- **Semantics**: Meaningful HTML5 structure (`<main>`, `<header>`, `<footer>`, `<section>`, `<nav>`, `<article>`).
- **Keyboard Navigation**: All interactive elements (menus, tabs, dialogs, accordions) must be operable via Tab, Enter, and Space with visible focus indicators.
- **Form Controls**: Explicit labels associated with input IDs, visible error states, and clear submission confirmations.

---

## 15. Explicit Anti-Patterns (What NOT to Do)

1. **NO Default Dark-Blue Theme**: Do not build the website with dark-blue (`#0B132B`) as the universal page background. One blue standards section per page is the only exception (§3, §11).
2. **NO Wall-to-Wall Blue**: Do not create pages where every section has a solid blue background.
3. **NO Red/Blue Striping**: Do not alternate whole-section red and whole-section blue backgrounds.
4. **NO Neon Gradients**: Avoid cybernetic gradients (e.g., cyan-to-purple or electric neon lines).
5. **NO Repetitive Card Grids**: Avoid repeating identical 3-card containers across multiple consecutive sections.
6. **NO Fictional Claims**: Never invent technical specs, prices, customer names, or compliance certificates.
7. **NO Unnecessary Dependencies**: Rely on Next.js, Tailwind CSS, Lucide React, Radix UI, GSAP, Motion and Lenis. Anything else needs a documented reason.
8. **NO Card-Everything Layouts**: Cards only where grouping genuinely helps (§11).
9. **NO Maximum Motion**: Stay within the motion budget (§13).
10. **NO Identical Page Openings or Endings**: Choose `PageHero` and `ClosingCTA` variants deliberately.
11. **NO Invented Installations**: Renders and explainer figures are allowed without a label (§12), but never caption one as a named customer, site or project that it does not show.
12. **NO Mixed Audiences**: Do not put home-range products and business storage in one grid, table or sizing-form list (the support form may list both), and never show the C&I 10-year warranty next to home products (§2a).

---

## 16. Core Component Library

Built once in `src/components/system/` and previewed at `/design-system` (internal, not indexed, not linked).

| Component | Purpose |
| :--- | :--- |
| `Button` | Three variants (§10) |
| `PageHero` | Four variants (§8) |
| `SectionIntro` | Heading + optional one-sentence lead; no eyebrow pill |
| `SiteGallery` | Case-study site photographs (owner, 28 Dec 2026): one mosaic right under the heading, in place of the hero photo. Each tile keeps its photo's own shape and carries a short label. Used on `/case-studies/invertis-university` |
| `MediaFrame` | Image frame: aspect ratio, caption, optional parallax (M6), cut-out mode on `surface` |
| `PhotoNeeded` | Visible placeholder for a photograph still owed (§12) |
| `FigureSplit` | Heading and facts beside, not above, a large figure (§6): a 6/6 (or 5/7) split from 1024px with the side column centred on the figure; optional `fit` caps the figure from the screen height (`.fit-screen`). Phones: intro, figure, facts. Live on /technology since 14 Dec 2026 |
| `SlideFigure` | A deck slide or infographic with caption, source and full-size link (§12); on desktop its width is capped from the screen height (`fitScreen`, §6) |
| `Stat`, `StatBand` | Statistics with tabular figures and optional count-up (M3); the band is open, separated by hairlines |
| `ProductsLineup`, `HomeRangeLineup` | Catalogue hero lineups (§2a "Product lineups", §8 "Catalogue heroes"): products on one floor line in a `surface` panel, name and one fact under each, rising in sequence. Business: not to scale. Home: height order kept, real height under each |
| `HomeRangeStats` | `/products/home` fact strip (§2a "Home hero facts"): four facts, each over a drawing that plays once in view (M7) with count-up (M3); 2 × 2 below 1024px. `replay` only on `/design-system` |
| `BentoGrid`, `BentoTile` | Asymmetric 12-column compositions. Surfaces: `plain`, `warm`, `surface`, `dark`, `media`, and since 19 Dec 2026 the gradient tiles `wash`, `tint-red`, `blue`, `red` (§11 "Gradient bento tiles") |
| `ImageCarousel` | Added 19 Dec 2026; one style everywhere since 28 Dec 2026 (owner). Several images in one frame: thin bare arrows near the left and right edges and small round dots at the bottom centre, no pill or circle behind either. Swipe on touch and trackpad, drag with a mouse. It loops without rewinding (owner, 30 Dec 2026): after the last image the first one slides in from the same side. `tone="stage"` (product cut-outs, on the home and business product pages): light grey arrows (`ink-3` at 75%, about 3:1 on `surface`, so never lighter) that turn blue on hover, and a blue dot for the current photo; side padding keeps the product clear of the arrows. `tone="photo"` (`/solutions` and the closing sections): white arrows and dots over a soft dark scrim at the edges (at most 50%); where photos are shown whole (`fit="contain"`, Split closing section) a small shadow on the arrows and dots replaces the scrim. Images never change on their own, except `autoplay` on `/solutions` (every 5 s, stops on hover or focus, off under reduced motion, no pause button: owner, 22 Dec 2026). If a panel covers the left edge, set `--edge-left` so the arrow stays clear. Home-range products stack their photos in the list view (owner request, 21 Dec 2026). Never inside a button or link. |
| `Lightbox` | Added 30 Dec 2026 (owner request). Full-screen gallery for the pictures in "How it connects" and "In place" on product pages: near-black glass backdrop (`#08080A` at 86%, 26px blur), the picture grows out of the photo that was clicked, round glass previous and next buttons at the sides, the cross in the top right corner, the count top left and the caption below. Arrow keys, swipe, Escape and a click outside the picture work too; a single picture has no arrows. A small expand icon on each picture shows that it opens. |
| `HorizontalRail` | Scroll-driven rail on desktop (M5) that can also be dragged with the mouse or swiped sideways on a trackpad, native swipe with snap on phones, keyboard-operable |
| `ScrollStory` | Pinned media + scrolling chapters on desktop (M4); stacked chapters with their own images on phones |
| `SolarCycleBento` | **Live on `/solutions#solar-cycle` (owner, 21 Dec 2026); also on `/design-system#SolarCycle`.** The solar-plus-storage cycle as three expanding photo tiles (Day, Surplus, Peak & outage) with text on the photo; one picture at rest, splits and widens the hovered tile; a swipe row on phones. Replaced deck slide 5 on `/solutions`. Open: the scene shows a house and a cabinet matching no Lith-On product (`/design-system/images`, home-story). Motion in §13 "Expanding tiles". |
| `StackedCards` | **Proposed (14 Dec 2026), review on `/design-system` first.** Sticky cards, each sized to fit the screen, that pile like a deck (each sticks 20px lower than the last) under a sticky chip bar marking the card in view. For 4–8 parallel items that each need a photo or figure (product families, industries, process steps). Plain stacked list on phones and with reduced motion. After razorpay.com's product stack (§6) |
| `TabbedPanels` | One panel at a time behind a row of chips (WAI-ARIA tabs); every panel stays in the HTML. Use when a section has 3–6 parallel topics that would stack past one screen (§6). Beside layout (`intro` prop, per-panel `aside`): heading, chips and the topic's words in a side column, the diagram beside them (home Engineering, 14 Dec 2026). Inspired by microtek.in's product filter chips |
| `SectionNav` | Sticky in-page bar of anchor chips under the header, marking the section in view. For long utility pages (Warranty and support, Services). Never on a page with a `ScrollStory`, whose pinned intro also sticks under the header. Inspired by microtek.in's customer-care tabs |
| `ClosingCTA` | Statement, Split, Inline, Image (§11) |
| `Reveal`, `LineReveal`, `CountUp`, `Parallax` | Motion primitives M1, M2, M3, M6 |

## 17. Composition Palette

Every section uses one composition, and **no page uses the same composition twice in a row**:
Statement · Split asymmetric (5/7) · Full-bleed image · Bento · Scroll story · Horizontal rail · Stat band · Editorial list (hairline rows) · Spec table · Interactive diagram.

## 18. Mascot: VOLTY

VOLTY is Lith-On's mascot and on-site guide (approved by the owner, 29 Nov 2026). He is a deliberate break from §1's "no gimmicks": a single, friendly character who points visitors to their next step. He never replaces product photography or technical facts.

**Sources.** Character sheet and masters: `data-sources/VOLTY/` (`VOLTY-web-assets/README.md` lists every pose). Web copies: `public/images/volty/`. Use only these files; never redraw him or alter his suit, colours or logo.

**Global companion** (`src/components/volty/VoltyCompanion.tsx`, mounted in the root layout; the figure is `VoltyRoamer.tsx`). Approved by the owner, 30 Nov 2026; replaces the round launcher, slide-in and waving figure.
- He lands from the sky (sky-landing clip, plays once) at the bottom-right of the screen, then crossfades into his **hands-on-hips stance** and stays there (owner, 8 Dec 2026). He does not wander along the bottom edge; he only moves when dragged, when he flies off to open the chat or the panel, or for the hand-off to a page pose below. Mobile bottom bars lift his ground line (`html[data-quote-bar]`).
- **Stance loop** (owner, 8 Dec 2026): made from `data-sources/VOLTY/VOLTY-hero-stance.mp4` (white background removed), with its first 0.8 s dropped (owner, 12 Dec 2026: the opening frames, cape hanging straight down, are cut, leaving 4.2 s of the clip), eased forward and back like a pendulum (the cape slows to rest at each end before swinging back, in-between frames blended), a seamless 10 s loop. Web copies: `public/videos/volty/volty-stance-loop.webm` (transparent VP9, on the same 840×900 canvas as the old idle loop with the same head, feet and face centre) and `public/images/volty/volty-stance-loop-480.webp` / `volty-stance-loop.webp` (animated, for Safari and the panel). The old fist-raise idle loop (`volty-idle`) stays only on the homepage city hero and for his hop out of it, which starts on the hero's exact frame; he switches to the stance as he lands in the corner.
- There is no floating WhatsApp button (removed by the owner, 16 Dec 2026); VOLTY is the only floating launcher and stands tight in the bottom-right corner (owner, 30 Dec 2026). WhatsApp stays in his panel and elsewhere on the site.
- **Tips are switched off sitewide** (owner, 23 Dec 2026): no tip bubble appears on any page, including the phone homepage's "Business or home?" tip. The switch is `SHOW_TIPS` in `VoltyCompanion.tsx`; the bubble design below is kept for when tips return.
- When tips are on, once per page type per session he says the page's tip in a bubble above his head (`VoltyBubble.tsx`): white card with a hairline border, 20px radius and a tail pointing at his head; "VOLTY · energy guide" header, the message in ink, the page's first action as a small Lith-On Red pill and "More options" (opens the panel) as a text button. It grows in once from the tail, shows three typing dots for 0.9 s, then the message fades in (no dots under reduced motion). On the homepage the tip waits until the city hero (`data-volty-hero`) has scrolled off the screen; it is marked as seen only once it has actually shown. Copy lives in `volty-script.ts` and follows the content rules in AGENTS.md (no new specs, prices or claims).
- Visitors can drag him anywhere; he shows the stance while held. On the first drop of each visit he raises a fist once (power pose, 5 s), then stands again; later drops go straight back to the stance (owner, 8 Dec 2026). A click (or Enter) sends him flying off the top of the screen, and the **Lith-On chat** opens (owner, 16 Dec 2026; see *VOLTY's chat* below). The "More options" button in his bubble opens the non-modal panel instead, with him diving into its header (`VoltyPanelArrival.tsx`); the panel holds next steps, WhatsApp and call, and is also the fallback when the chat cannot load. When either closes he lands back on the page and takes the keyboard focus again.
- **Homepage** (desktop cinematic hero only, `src/components/hero2/CityVolty.tsx`): as soon as the city image is on screen he dives in from its top edge, inside the image, and lands on the central plaza with a thud, then idles with the fist-raise loop (no power pose on page load). Scrolling into the tour while he stands on the plaza makes him hop out of the image from that spot, in an arc down to the bottom-right corner, growing to his usual size and landing with a squash (no sky landing; owner, 2 Dec 2026). If he is still diving in at that moment, he jumps out of the image instead and lands at the bottom of the screen as above. Only one VOLTY is ever on screen.
- **Hand-off to page poses** (approved by the owner, 2 Dec 2026; `volty-stage.ts`). Only one VOLTY is ever on screen. Page poses start hidden. When about 85% of one is on screen, the roaming VOLTY hops toward it, shrinking to its size, and fades out as the pose fades in, lining up his head and body with the pose's, so it reads as him moving there. When less than half of the pose is still on screen he takes over again from the same spot: he fades in over the pose as it fades out, then hops off it in an arc back to his bottom-right corner, leaning into the hop and growing back to his own size, and lands with a squash (approved by the owner, 2 Dec 2026; arc to the corner, owner, 17 Dec 2026). The sky landing stays the default for every other arrival (first visit, panel closed with no pose on screen, a pose removed by navigation or already fully below the screen). A pose already on screen when the page loads simply fades in and he does not land. If two poses are on screen, only one is shown. While the panel is open, page poses fade out (the panel's VOLTY is the one on screen). Reduced motion: an instant swap, no hop.
- **Size and place** (owner, 30 Dec 2026): one size per screen, the same on every page: about 202px tall on desktop (1024px and up), 125px on tablets (640–1023px) and 68px on phones. He stands in the bottom-right corner, his body about 25px from the edge on desktop, 23px on tablets and 12px on phones.
- **Steady while scrolling** (owner, 30 Dec 2026): on every page below 1024px he stands above a bottom bar (`html[data-quote-bar]`), so its buttons stay clear. Otherwise he stays visible in his corner while the page scrolls behind him, even over text, pictures, buttons or links; he never fades in and out because of what is under him. His tap area is only his own figure. Where a visitor drops him on desktop, he stays.
- **Phones and tablets, every page** (homepage: owner, 17 Dec 2026; all pages: owner, 30 Dec 2026): he rests small (62%) and upright in the bottom-right corner: no dragging and no sky landing. He still hands off to page poses as on desktop (owner, 17 Dec 2026): he hops from his small corner size up to the pose, and back down to the corner, small again, when it scrolls away. A single tap opens the **Lith-On chat** straight away (owner, 17 Dec 2026; it used to grow him first and need a second tap). There is no flight: he leaves the corner and the chat opens, and his accessible name is "Chat with Lith-On" at every size. He grows to his usual size only to say his tip, and shrinks back after a few idle seconds. With tips on, his tip on the homepage is "Business or home? I'll point you the right way." with two outlined pills, "For business" and "For my home", in a compact bubble (no "More options").
- Visitors can mute his sounds from the panel (remembered). The "Stop VOLTY's pop-up tips" switch shows only while tips are on.
- Anything on the site can summon him with `summonVolty()` (`volty-events.ts`).
- Reduced motion: a still standing pose at the bottom-right, no wandering, no flights; the chat (or panel) opens straight away.
- **VOLTY's chat** (owner, 16 Dec 2026; `volty-chat.ts`). The chat is the Lith-On chatbot widget, `https://chatbot.lith-onbharat.com/widget.js`. It is loaded only on VOLTY's first click (during his flight), never on page load. VOLTY is its only launcher: the widget's own round button and first-visit nudge are hidden. VOLTY is seen inside the chat (owner, 16 Dec 2026). As it opens, a 140px pale blue-grey band sits at the top, like the panel's header: he dives in from the sky and stands in his stance loop (same figure, size and Safari fallback as `VoltyPanelArrival.tsx`; already standing when opened without his flight). After 0.7 s he flies, whole, into the greeting's 32px avatar circle along a slight leftward arc, shrinking until he stands inside it (700 ms, ease-in-out); the band folds to nothing over the same time, giving the messages the room. Then the tiny figure fades out as his face (`volty-bust.webp`) fades in, filling the circle (300 ms). While the band shows, the widget's expand, reset and close buttons sit on it in white circles, top right; as it folds they settle into the header row as plain icons. The header shows the Lith-On logo and the title "VOLTY" (owner, 16 Dec 2026: "Lith-On Assistant" removed from the title); the chat dialog's accessible name is "Chat with VOLTY, Lith-On's energy guide". His face is the avatar on every reply (the empty pale circle shows while he flies in). Reduced motion: no band, the chat opens straight to the header. Otherwise the widget draws its own panel, copy and answers; the site only adds these changes. The widget has no JS API, so the site presses its hidden launcher and watches its `aria-expanded`; if the widget changes that markup, VOLTY's click falls back to the panel.

**Poses on pages** (`VoltyPose`):
| Pose | Where |
| :--- | :--- |
| Sitting | Perched on the top edge of the product photo frame on product pages (desktop) |
| Pointing left / right | Beside a result or form, pointing at it (calculator results card) |
| Thumbs up | Form success states (contact, distributor) |
| Thinking | FAQ hero |
| Shrug | 404 page, FAQ search with no results |
| Waving | Page tips; still fallback for reduced motion |

**Power pose** (approved by the owner, 30 Nov 2026): VOLTY raises a fist, 5 s, played once and then back to his stance loop. Made from `data-sources/VOLTY/VOLTY-MP4.mp4` with the white background removed. Masters: `data-sources/VOLTY/VOLTY-web-assets/animations/volty-power-pose.webm` + `.webp`. Web copies: `public/videos/volty/volty-power-pose.webm` (transparent VP9, drawn at the idle clip's scale and foot line) and `public/images/volty/volty-power-pose.webp` (animated, for Safari).
- Use it only as a short reaction to something the visitor did, such as the first time the visitor drops the roaming VOLTY after dragging him (once per visit). Never on page load, never looped, never as a pose on a page.
- It counts as one VOLTY appearance under the rules below and replaces whatever he was showing; it never plays next to a second VOLTY.
- Skipped entirely under `prefers-reduced-motion: reduce`.
- Used by the companion (`VoltyRoamer.tsx`) and the homepage landing (`CityVolty.tsx`).

**Rules.**
- Only one VOLTY on screen at a time, companion included: the companion hands over to a page pose as described above. Never more than two poses on a page.
- He sits beside or on the edge of real photographs, never inside them as if part of the scene. Product imagery stays genuine (§12): the product photo itself is never altered.
- **VOLTY on devices** (owner decision, 21 Dec 2026): VOLTY may be shown on or with Lith-On devices, including renders where he sits on a product (for example `vivek/volty/volty-on-12v-battery.webp`, VOLTY on a Lith-On 12.8 V battery, an extra image of the 1 kW battery on `/products/home`). Such an image is never the product's main photo, and the device in it need not match the current studio photo exactly.
- Decorative by default (`alt=""`); the text next to him carries the meaning.
- No poses on legal pages (privacy, terms) or inside data tables, specification sheets or diagrams; only the docked companion appears there.
- Sound effects play only after the visitor has clicked, tapped or pressed a key on the page (the browser's user-activation rule), are synthesised in code (`volty-sound.ts`), and can be muted from the panel. Currently: the thud of the homepage landing.

