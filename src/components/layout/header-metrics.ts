/**
 * Visible header height once the page has scrolled: the 80px header plus its
 * 1px bottom border slides up 16px (Header.tsx, `-translate-y-4`), so
 * 81 - 16 = 65px. Every pinned or sticky element sits under this edge, so its
 * gap above matches its gaps on the sides and below.
 * Mirrors `--header-pinned` in globals.css; keep the two in step.
 */
export const HEADER_PINNED = 65;
