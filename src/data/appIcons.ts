/**
 * App-icon tiles for the contact physics moment (INST.md §6.6). Simple brand
 * tiles with a letter or an SF-style glyph — not real app logos. The first
 * 8 are used on small screens. No terracotta tiles: they'd vanish on the
 * terracotta section.
 */
export type IconTone = 'ink' | 'paper' | 'eucalyptus' | 'sand' | 'forest';

/** 24×24 SVG path data for each glyph (stroke-based, round caps). */
export const glyphs = {
  star: 'M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.7l5.9-.9z',
  heart: 'M12 20s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z',
  play: 'M8 5.5v13l10.5-6.5z',
  bolt: 'M13.5 2.5L5.5 13.5h6l-1 8 8-11h-6z',
  chat: 'M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.5l-4.5 3.5v-3.5h0a2 2 0 0 1-2-2z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  music: 'M9 18.5V6l10-2v12.5M9 18.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  camera: 'M4 8.5a2 2 0 0 1 2-2h2l1.5-2h5L16 6.5h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
} as const;

export type GlyphName = keyof typeof glyphs;

export type AppIcon = { tone: IconTone } & ({ glyph: GlyphName } | { letter: string });

export const appIcons: AppIcon[] = [
  { tone: 'ink', letter: 'r.' },
  { tone: 'paper', glyph: 'star' },
  { tone: 'eucalyptus', glyph: 'play' },
  { tone: 'sand', glyph: 'heart' },
  { tone: 'forest', glyph: 'bolt' },
  { tone: 'paper', letter: 'S' },
  { tone: 'ink', glyph: 'chat' },
  { tone: 'eucalyptus', glyph: 'check' },
  // ---- desktop only from here ----
  { tone: 'sand', glyph: 'music' },
  { tone: 'forest', letter: 'A' },
  { tone: 'ink', glyph: 'camera' },
  { tone: 'paper', letter: '24' },
];

/** How many icons small screens get (the rest are hidden by CSS). */
export const MOBILE_ICON_COUNT = 8;
