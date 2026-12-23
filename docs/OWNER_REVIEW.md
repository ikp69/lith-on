# Owner review: open questions from the deck audit

**Created:** 25 Nov 2026 · **How to use:** write the answer under each item ("Answer:"), then tell the developer. Nothing here blocks the build. Content marked *review* goes on the site for the initial review exactly as described in "What the site shows", and is corrected after your answer.

Related files: `docs/DECK_CONTENT_AUDIT.md` (the audit), `content/deck-content.md` (editable copy of every block), `docs/DECK_IMPLEMENTATION_PLAN.md` (build steps).

---

## Facts to confirm

### R1. Gurugram society and the EV hub: built projects, or modelled proposals?
- **Why it matters:** both come from sales decks ("BESS in Housing Society Presentation", "Hyundai Lith-On presentation") whose numbers are modelled. `/case-studies` calls them "Documented Savings". Kenya was removed for the same reason.
- **What the site shows for review:** both case studies stay live with their figures; new tables (EV bill breakdown, Gurugram five-year cost) are added. Blocks: `cs-ev-bill`, `cs-gurugram-five-year`, `ind-residential` (case link).
- **If they are proposals:** relabel as "Modelled scenario" and drop past-tense results.
- **Answer:**

### R2. Export countries
- **Decks say:** India, South Africa, Italy, Indonesia, Vietnam, Spain, Kenya (every closing slide).
- **Vault and site say:** "Asia, Middle East, Africa, North America".
- **What the site shows for review:** unchanged (vault regions). No country list or world map.
- **Answer (which list, and may we name countries?):**

### R3. What does "500+ MWh" mean?
- Six decks: "500+ MWh installed base". Corporate Deck p.2: "500+ MWh in-house BESS set-up in progress".
- **What the site shows for review:** "500+ MWh deployed globally" (unchanged).
- **Answer:**

### R4. Founding year and team experience
- Vault, About page, timelines: founded **2022** as Neoclo Energy; **40+** years combined experience.
- Corporate Deck p.2: "Founded in **2023**", "**20+** years of combined industry experience".
- **What the site shows for review:** 2022 and 40+ (unchanged).
- **Answer:**

### R5. Company timeline
- The About page uses the Corporate Deck timeline. Six other decks give different milestones (white label 2023, first 100 kWh industrial BESS, B2C launch 2024, liquid-cooled BESS with integrated PCS 2025, 100+ industrial projects and proprietary thermal management 2026).
- **What the site shows for review:** both merged into one timeline (block `about-timeline-additions`), and "100+ industrial projects" added as a stat (`home-projects-stat`).
- **Answer (keep merged / which to drop):**

### R6. "Seven certifications"
- Five decks say "hold seven international certifications" but name only IEC 61508, IEC 61850 and BIS.
- **What the site shows for review:** the three named standards only.
- **Update 26 Nov 2026:** the owner approved showing Investor slide 5 as-is on `/why-lith-on#at-a-glance`, so "seven international certifications" now appears there, while the rest of the site names three. Which is correct site-wide?
- **Answer (26 Nov 2026):** three: IEC 61508, IEC 61850 and BIS. The site keeps the three; Investor slide 5 stays on `/why-lith-on` as-is, with its "seven" wording.

### R7. Invertis baseline
- The case-study page says Invertis replaced **2,500 kVA** of diesel costing **₹4.14 Cr → ₹1.88 Cr** a year. These figures come from `content/case-studies.md`; no deck contains them. "2,500 kVA" appears only in the universities deck's *model* campus.
- **What the site shows for review:** unchanged, plus the confirmed Corporate Deck facts (500 kW backup for 2 hours, 700+ hostel rooms, 140 classrooms, 8 offices, solar export).
- **Answer:**

### R17. Warranty: 10 years, or depends on the product? (added 26 Nov 2026)
- On 20 Nov 2026 the owner said the warranty depends on the product, and every "10-year warranty" line was removed (CLAIMS_REVIEW item 20).
- On 26 Nov 2026 the owner approved showing Investor slides 5 and 14 as-is on `/why-lith-on`; both say "10-year warranty". The vault also says a standard 10-year warranty.
- **Answer (26 Nov 2026):** 10-year warranty, site-wide. Done: Warranty page, FAQ, About, Why Lith-On, Services, Distributor, Financing, comparisons note, all 12 product pages and `claims.ts`. No capacity floor is stated.

### R18. Adani row on the competitor slide (added 26 Nov 2026)
- Investor slide 14 says Lith-On's stack with IceBattery reduces operating cost "by <20%"; the vault says HVAC cooling energy falls by ">20%".
- **What the site shows now:** the slide as-is on `/why-lith-on#competitors`.
- **Answer (26 Nov 2026):** the vault is right (>20%). The slide image on the site was corrected to ">20%"; the source deck still says "<20%".

## Wording and permissions

### R8. Mission and vision
- Corporate Deck: "To empower businesses, utilities and communities with efficient, reliable and eco-friendly energy storage systems, driving the global shift toward renewable energy and sustainability."
- Catalogue: "To empower industries and communities with cutting-edge energy storage solutions that are reliable, sustainable and efficient." Vision: "To be a global leader in next-generation lithium battery technology, driving the shift towards a greener, smarter energy ecosystem."
- **What the site shows for review:** the Corporate Deck mission and the catalogue vision on About.
- **Answer:**

### R9. Client names and logos
- Names (Indian Army, NTPC, RVUNL, PwC, RSPL, fuel stations) are already shown as text. Logos are in the decks.
- **What the site shows for review:** names as text only; RSPL Kanpur added. No logos; the Indian Army crest needs authorisation.
- **Answer (may we use logos? which?):**

### R10. White-label supply
- Six decks: "2023: started white label for reputed brands in BESS".
- **What the site shows for review:** `/distributor` gains "OEM and white-label supply" (`dist-white-label`).
- **Answer:**

## Products and commercial terms

### R11. E-rickshaw battery
- Catalogue p.28 (credited to Neoclo Energy): 51.2 V, 86–200 Ah, >3,500 cycles.
- **What the site shows for review:** a card in the home and small business range (`prod-erickshaw`), without the unverified certifications.
- **Answer (still sold?):**

### R12. "Compatible with all inverters"
- Catalogue p.6, for home inverter batteries.
- **What the site shows for review:** the line is included (`prod-home-inverter`).
- **Answer:**

### R13. Pay-per-unit (energy as a service) in India
- Kenya decks only: Lith-On owns the system and bills per unit at a fixed rate.
- **What the site shows for review:** a fourth model card on `/financing` (`fin-pay-per-unit`), no prices.
- **Answer (offered in India?):**

### R14. Rent-model site criteria
- Kenya business deck: >70% daytime load, roof area for solar, owned or 10+ year lease, payment history.
- **What the site shows for review:** "Sites that suit the rent model" on `/financing` (`fin-facility-fit`).
- **Answer:**

### R15. Financing partners
- Owner (20 Nov): India financing through Japanese partners. Kenya decks: "US investors leveraging ESG mandates, carbon credits and CSR".
- **What the site shows for review:** Japanese partners (unchanged).
- **Answer:**

## Data to source

### R16. Market statistics need a named source
- EV: 2.9 million public charging points by 2035 (NITI Aayog); a charger every 25 km on highways (Ministry of Power, 2024); 80,000+ fuel stations. Diesel: 70,000+ MW legacy generator capacity in India.
- **What the site shows for review:** the figures with the source name in the text (`ind-ev-policy`, `ind-dg-market`). Add links once verified.
- **Answer / links:**

### R17. Agriculture and other sectors
- Kenya deck priority list: tea factories, flower farms, food processing, steel, plastics, airports, data centres, SEZs, off-grid lodges.
- **What the site shows for review:** an "Also suited to" list on `/industries` (`ind-other-sectors`).
- **Answer:**

### R18. Generator noise range
- Housing deck 75–90 dB; universities deck >85 dB; Sustainability page 85–95 dB (from `content/sustainability.md`).
- **What the site shows for review:** unchanged on Sustainability; the Residential sector uses the housing deck's 75–90 dB.
- **Answer (one range):**

### R19. Lithium charging time
- Catalogue p.30 (on `/technology` now): lithium "full charge in 5–6 hours". Corporate Deck p.8: "2–4 hours, fast and efficient charging".
- **What the site shows for review:** 5–6 hours (unchanged).
- **Answer:**

### R20. Invertis University system size (added 14 Dec 2026)
- Project Reference List (`data-sources/LITH-ON Project Reference List.docx`): "1.04 MW BESS", no energy figure. LITHON_DATA_VAULT.md and the Invertis case: "1 MWh of storage, 900 kWp of rooftop solar".
- **Answer (owner, 14 Dec 2026):** use 1.04 MW for Invertis everywhere. Done on all pages, `content/` and LITHON_DATA_VAULT.md. Still open: the energy figure (MWh), and whether "500 kW of backup for up to 2 hours" still holds.

### R21. NTPC sites on the deployment map (added 14 Dec 2026)
- Corporate Deck lists an "NTPC Shravasti" installation; the reference list names four NTPC hospital sites at Bhinga, Ikauna, Mallipur and Sirsiya (Uttar Pradesh).
- **What the site shows for review:** one map marker near Shravasti for the four hospitals, replacing the separate "NTPC Shravasti" line. Is the deck's Shravasti installation the same as these four sites? Is "Mallipur" the one in Shravasti district?
- **Answer:**

---

## Demo content to replace (added 11 Dec 2026, microtek.in audit)

On the owner's instruction, sections that need real data went live with **demo content**. All of it is in one file, `src/data/demo-content.ts`. Every section that shows it has a visible dashed "Sample content. To be confirmed: …" tag (`grep -rn "SampleContent" src` lists them). Photo and video slots use the existing `PhotoNeeded` frame. Send the details to tech@lith-onbharat.com, or write the answer under each item.

### D1. Leadership (About → Leadership strip; `/leadership`)
- **Needed:** names, roles, short biographies and portraits (1200 × 1500 px, portrait) for the founder and the team; one quote from the founder. Also confirm whether group companies may be named (the site currently shows the brand only).
- **Answer:** Removed (owner, 23 Dec 2026): leadership strip taken off About, `/leadership` deleted and redirected to `/about` (temporary redirect). Rebuild when names and portraits arrive.

### D2. R&D figures (About → Engineered and built in-house)
- **Demo:** 3 patents filed, 30+ engineers in R&D. "4 software stacks built in-house" is real.
- **Answer:** Removed (owner, 23 Dec 2026): the sample patent and R&D headcount figures are off About.

### D3. Countries (About → Where our systems run)
- **Demo:** the deck list (India, South Africa, Kenya, Italy, Spain, Indonesia, Vietnam). Same open question as R2.
- **Answer:** Removed (owner, 23 Dec 2026): the country list is off About; only "25+ countries" and the four regions remain.

### D4. Awards and recognition (About)
- **Demo:** three placeholder entries.
- **Answer (award, awarding body, year):** Removed (owner, 23 Dec 2026): the Recognition list is off About.

### D5. Service coverage (Warranty and support → Spare parts)
- **Demo:** 25+ field service engineers, 12+ states served. No turnaround time is shown (decision of 29 Nov 2026).
- **Answer:** Keep (owner, 23 Dec 2026): the demo figures stay for now, shown without the "Sample content" tag or "to be confirmed" notes. Still unconfirmed: replace with real numbers when available.

### D6. Open roles (Careers)
- **Demo:** five roles titled "(sample role)". Applications go only to tech@lith-onbharat.com. **Risk:** sample vacancies on a page that warns about recruitment fraud; replace with real roles or empty the list before launch.
- **Answer:** Removed (owner, 23 Dec 2026): sample roles deleted; the Open roles section is hidden until real roles are added.

### D7. Events and press (Resources → Events and press)
- **Demo:** three events and two press items, plus an exhibition photo slot.
- **Answer (event, city, date, photos; article, publication, date, link):** Removed (owner, 23 Dec 2026): the Events and press section is off Resources.

### D8. Customer and partner videos (Case studies → On camera)
- **Demo:** three "Video needed" slots. Videos need captions and permission for any names or sites shown.
- **Answer:** Removed (owner, 23 Dec 2026): the On camera section is off Case studies.

### D9. Social profiles (Footer → Follow us)
- **Demo:** LinkedIn, YouTube, Facebook and X links open each platform's search for "Lith-On Bharat Energy".
- **Answer (official profile URLs):** Owner, 23 Dec 2026: LinkedIn https://www.linkedin.com/company/neoclo-energy-pvt-ltd, shown in the footer. YouTube removed; no other profiles shown.

### D10. Photos for Careers (Life at Lith-On)
- **Needed:** three portrait photos: engineers at a BMS bench, the Ghaziabad assembly line, a commissioning team on site (1600 × 2000 px).

---

## Already decided (for the record)
- Kept off: competitor table, 10-year warranty, investor revenue model and returns, Kenya market data, rejected safety wording, unverified certifications, renders presented as hardware. Full list: `src/data/deck-content/excluded.ts`.
