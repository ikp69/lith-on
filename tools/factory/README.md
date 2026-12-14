# Ghaziabad line sketch (internal)

An internal Factory Skill simulation of the Ghaziabad assembly line. Only the 250 MWh a year is a Lith-On figure; every station and cycle time in `ghaziabad-spec.js` is an assumption (AGENTS.md, "typical" figures). It stays on `/design-system` until production supplies real stations and times.

Rebuild after editing the spec (Factory Skill installed at `~/.claude/skills/factory`):

```
node ~/.claude/skills/factory/scripts/check.mjs tools/factory/ghaziabad-spec.js
node ~/.claude/skills/factory/scripts/build.mjs tools/factory/ghaziabad-spec.js public/sketches/ghaziabad-line.html
node tools/factory/mark-assumed.mjs public/sketches/ghaziabad-line.html
```
