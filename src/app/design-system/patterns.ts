/**
 * Approved 29 Nov 2026 (design.md §11). Preview helpers; live pages use the CSS classes in globals.css. Repeating SVG patterns for
 * section grounds, built from the design-system colour roles. Each pattern
 * is a single tile drawn in one colour and inlined as a data URI, so it
 * costs no request and scales crisply.
 */

export interface Ground {
  id: string;
  name: string;
  hex: string;
  /** Text and pattern ink on this ground. */
  tone: "light" | "dark";
  /** Contrast note for text on this ground. */
  note?: string;
}

export const GROUNDS: Ground[] = [
  { id: "canvas", name: "canvas", hex: "#FFFFFF", tone: "light" },
  { id: "canvas-warm", name: "canvas-warm", hex: "#EEF0F3", tone: "light" },
  { id: "surface", name: "surface", hex: "#F3F4F6", tone: "light" },
  { id: "line", name: "line", hex: "#E5E7EB", tone: "light" },
  { id: "ink", name: "ink", hex: "#111827", tone: "dark" },
  { id: "ink-2", name: "ink-2", hex: "#4B5563", tone: "dark" },
  { id: "ink-3", name: "ink-3", hex: "#646B78", tone: "dark", note: "White text 5.4:1, body text passes AA" },
  { id: "red-ink", name: "red ink", hex: "#C2301E", tone: "dark" },
  { id: "red", name: "red", hex: "#F74530", tone: "dark", note: "White text 3.6:1, large headings only" },
  { id: "blue", name: "blue", hex: "#0B3388", tone: "dark" },
  { id: "stage-dark", name: "stage-dark", hex: "#0E1116", tone: "dark" },
];

export interface Pattern {
  id: string;
  name: string;
  /** Why it fits Lith-On. */
  meaning: string;
  w: number;
  h: number;
  /** SVG body drawn with `currentColor`-free stroke/fill placeholders. */
  body: (c: string) => string;
}

const S = (c: string, extra = "") => `fill="none" stroke="${c}" stroke-width="1" ${extra}`;

export const PATTERNS: Pattern[] = [
  {
    id: "grid",
    name: "Engineering grid",
    meaning: "Drawing-board grid for spec and cutaway sections",
    w: 32,
    h: 32,
    body: (c) => `<path d="M32 0.5H0.5V32" ${S(c)}/>`,
  },
  {
    id: "dots",
    name: "Dot grid",
    meaning: "Quiet texture for statements and stat bands",
    w: 24,
    h: 24,
    body: (c) => `<circle cx="12" cy="12" r="1.3" fill="${c}"/>`,
  },
  {
    id: "plus",
    name: "Plus marks",
    meaning: "Registration marks, the most technical and least busy",
    w: 48,
    h: 48,
    body: (c) => `<path d="M24 19V29M19 24H29" ${S(c)}/>`,
  },
  {
    id: "hex",
    name: "Cell honeycomb",
    meaning: "Cell packing, for IceBattery and pack engineering",
    w: 28,
    h: 49,
    body: (c) =>
      `<path d="M14 32.5L0 24.4V8.1L14 0L28 8.1V24.4L14 32.5ZM14 32.5V49" ${S(c)}/>`,
  },
  {
    id: "wave",
    name: "AC waveform",
    meaning: "Power quality and the under-10 ms switchover",
    w: 48,
    h: 24,
    body: (c) => `<path d="M0 12C6 2 18 2 24 12S42 22 48 12" ${S(c)}/>`,
  },
  {
    id: "circuit",
    name: "Busbar lines",
    meaning: "Single-line diagram feel for grid and EMS sections",
    w: 64,
    h: 64,
    body: (c) =>
      `<path d="M0 16H24V48H64M40 0V16H64M8 64V48" ${S(c)}/><circle cx="24" cy="16" r="2" fill="${c}"/><circle cx="40" cy="16" r="2" fill="${c}"/><circle cx="24" cy="48" r="2" fill="${c}"/>`,
  },
  {
    id: "cells",
    name: "Cell rows",
    meaning: "Rows of prismatic cells, for products and manufacturing",
    w: 18,
    h: 30,
    body: (c) => `<rect x="4" y="4" width="10" height="22" rx="2" ${S(c)}/><path d="M7 4V2.5H11V4" ${S(c)}/>`,
  },
  {
    id: "hatch",
    name: "Diagonal hatch",
    meaning: "Section-cut hatching, for thin accent bands",
    w: 12,
    h: 12,
    body: (c) => `<path d="M-3 3L3 -3M0 12L12 0M9 15L15 9" ${S(c)}/>`,
  },
];

/** Default pattern strength per ground tone. */
export const DEFAULT_OPACITY = { light: 0.1, dark: 0.16 } as const;

export function patternInk(tone: Ground["tone"]): string {
  return tone === "dark" ? "#FFFFFF" : "#111827";
}

/** A CSS `background-image` value for one pattern tile. */
export function patternUrl(p: Pattern, colour: string, opacity: number, scale = 1): string {
  const w = p.w * scale;
  const h = p.h * scale;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}"><g opacity="${opacity}">${p.body(colour)}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function patternStyle(p: Pattern, g: Ground, opacity?: number, scale = 1) {
  return {
    backgroundColor: g.hex,
    backgroundImage: patternUrl(p, patternInk(g.tone), opacity ?? DEFAULT_OPACITY[g.tone], scale),
  };
}

export function findGround(id: string): Ground {
  return GROUNDS.find((g) => g.id === id) ?? GROUNDS[0];
}

export function findPattern(id: string): Pattern {
  return PATTERNS.find((p) => p.id === id) ?? PATTERNS[0];
}
