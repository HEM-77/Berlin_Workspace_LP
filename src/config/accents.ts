import type { Tool } from "./tools";

export type Accent = "emerald" | "blue" | "red" | "amber" | "violet";

/**
 * Palette used to auto-assign a colour to any tool without an explicit
 * override. Order only matters for the hash distribution below.
 */
const PALETTE: Accent[] = ["emerald", "blue", "amber", "violet", "red"];

/**
 * Optional curated overrides, keyed by Tool.id. Any tool NOT listed here is
 * given a colour automatically (see accentFor) — so a brand-new link dropped
 * into config/tools.ts always gets its own accent with zero styling work.
 * Remove an entry to let that tool auto-derive instead.
 */
const ACCENT_OVERRIDES: Record<string, Accent> = {
  "sustainability-insights": "emerald",
  "capabilities-insights": "blue",
  "esg-tool": "red",
  marketplace: "amber",
  feedback: "violet",
};

/**
 * Deterministic string hash so a tool keeps the SAME colour across reloads and
 * regardless of its position in the list (unlike an index cycle).
 */
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(h, 31) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/** Resolve a tool's accent: explicit override if present, else derived from id. */
export function accentFor(id: string): Accent {
  return ACCENT_OVERRIDES[id] ?? PALETTE[hash(id) % PALETTE.length];
}

/** First character of the title — the card's monogram, derived from the tool itself. */
export function monogram(title: Tool["title"]): string {
  return title.trim().charAt(0).toUpperCase();
}