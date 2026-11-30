# EmsConsole: rehearsal record

**Date:** 29 November 2026
**Gold copied:** `payout-flow` (cursorless, plays once in view, poster is the payoff) for the choreography; `chart-scrub` for the window framing (inset at the top, running off the bottom) and the `Chart` usage.
**Kit:** `vendor/stageshow-kit` (Stageshow v1.1.1, unmodified).

## What changed from the gold
- Content: an EMS screen. Window "Energy management", toolbar "Today", operating mode, battery state of charge with a badge and meter, a day of grid import with a dashed contract-demand hairline.
- Story: import draws in → the afternoon peak over the hairline is flagged red → mode rolls Solar firming → Peak shaving → the line eases down to the hairline while state of charge counts 72% → 41% → payoff note "Grid import held at contract demand", held.
- Look: accent is Lith-On Blue, peak dot is Lith-On Red, font is the site's Manrope.
- Compact (358 × 318): mode and battery side by side, a shorter plot, no meter, shorter note.

## Film results (headless Edge via `CHROME_PATH`, `film.mjs --gate`)
- 1280 wide: the only gate lines are 6 × `kit override` on `.ss-phone*` selectors. **False positive:** film identifies kit stylesheets by `/kit/` in the sheet URL, and Next.js bundles all CSS into `/_next/static/chunks/*.css`; the scene never styles `.ss-phone` (`grep -rn ss-phone src` is empty).
- 390 wide: the same 6 false positives. Also reported (not gate failures): a one-frame layout jump and the meter disappearing at 0.16s, when `Stage` first measures its container and switches from the wide to the compact design.
- Fixed during rehearsal: uneven title-bar inset (title moved left by a toolbar), two loose label/value stacks, the note landing on a transform, the note overlapping the chart, a desktop window squashed taller than wide in compact.

## Not checked
- The first three beats (draw, peak, mode) on film: the stage autoplays at load, before film attaches. `--states` shows from the mode beat onward. Checked by reading the script and the poster instead.
- Dark theme (the site has none).
- The fresh-eye review in `references/review.md` (no separate reviewer was run).

## How to re-film
Copy `.agents/skills/stageshow/scripts` to a scratch folder, `npm i playwright-core@1.48.2` there, start the site (`npm run build && npx next start -p 3100`), then:
`CHROME_PATH="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" node scripts/film.mjs http://localhost:3100/design-system/ems --select "#ems .ss-fit" --gate --width 1280`
