import type { ResolvedTheme } from '@/components/providers';

/** Distance between cell centres, in CSS pixels. A bot at scale 1 fills its cell. */
export const CELL = 44;
export const REST_SCALE = 0.4;
/** A swell is a nod, not a pop: below 1 the bots never overlap. */
export const MIN_PEAK = 0.55;
export const MAX_PEAK = 0.75;
export const ATTACK_MS = 500;
export const RELEASE_MS = 600;
export const WAVE_MS = ATTACK_MS + RELEASE_MS;

export type ViewBox = readonly [x: number, y: number, width: number, height: number];

export interface WaveBot {
  id: string;
  src: string;
  /** Replaces the viewBox of the file, for artwork that ships with wide margins. */
  crop?: ViewBox;
  /** False keeps the colours of the file. */
  tint: boolean;
}

function numbered(id: string): WaveBot {
  return { id, src: `/brand/grok-bot/color/${id}.svg`, tint: true };
}

/** The special editions sit on x = 366.935 of a 733.87 box, and fill about two thirds of it. */
function special(id: string, size: number, centreY = 366.935, tint = true): WaveBot {
  return {
    id,
    src: `/brand/grok-bot/shapes/${id}.svg`,
    crop: [366.935 - size / 2, centreY - size / 2, size, size],
    tint,
  };
}

/** Every Grok Bot: the twelve of the brand and the special editions of the app. */
export const BOTS: readonly WaveBot[] = [
  ...['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(numbered),
  special('clover', 480),
  special('flower', 500),
  special('heart', 530),
  special('house', 465),
  // The stem moves its centre up. A pumpkin of another colour is not a pumpkin.
  special('pumpkin', 530, 308.985, false),
  special('sparkle', 560),
  special('star', 555),
];

/** The colours of the numbered bots. 01 is white, which needs a dark page. */
const BRAND_COLORS = [
  '#18b9a4',
  '#f8981d',
  '#7761aa',
  '#ed3a95',
  '#98693d',
  '#42b870',
  '#ee3342',
  '#f26722',
  '#787878',
  '#457bbe',
];

export const PALETTE: Record<ResolvedTheme, readonly string[]> = {
  dark: ['#ffffff', ...BRAND_COLORS],
  light: ['#0a0a0a', ...BRAND_COLORS],
};

/** Each bot takes five of the eleven colours, so the sprite cache stays small. */
export const VARIANTS = 5;
const MAX_TILT = (20 * Math.PI) / 180;

/** Stable noise in [0, 1) for a cell. */
function noise(col: number, row: number, salt: number) {
  let h =
    Math.imul(col + 1, 0x27d4eb2d) ^ Math.imul(row + 1, 0x165667b1) ^ Math.imul(salt, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export interface WaveCell {
  /** Index in BOTS. */
  bot: number;
  /** One of the colours of the bot, from 0 to VARIANTS - 1. See `colorOf`. */
  variant: number;
  /** Radians. */
  tilt: number;
}

/** Index in PALETTE for a variant, or null when the bot keeps the colours of its file. */
export function colorOf(bot: number, variant: number) {
  return BOTS[bot].tint ? (bot + variant * 2) % PALETTE.dark.length : null;
}

/**
 * What a cell shows. It depends only on its place, so a resize does not reshuffle the page.
 * The steps 7 and 10 walk the 19 bots so that all of them appear and equal ones stay apart.
 */
export function cellAt(col: number, row: number): WaveCell {
  return {
    bot: (col * 7 + row * 10) % BOTS.length,
    variant: Math.floor(noise(col, row, 1) * VARIANTS),
    tilt: (noise(col, row, 2) * 2 - 1) * MAX_TILT,
  };
}

/** Scale of a cell `elapsed` ms after the wave reached it: up to its peak and back to rest. */
export function scaleAt(elapsed: number, from: number, peak: number) {
  if (elapsed <= 0) return from;
  if (elapsed < ATTACK_MS) {
    const left = 1 - elapsed / ATTACK_MS;
    return from + (peak - from) * (1 - left * left * left);
  }
  if (elapsed < WAVE_MS) {
    const t = (elapsed - ATTACK_MS) / RELEASE_MS;
    return peak + (REST_SCALE - peak) * t * t * (3 - 2 * t);
  }
  return REST_SCALE;
}

/** Peak for a cell at `distance` from the cursor. `roll` is its random height, from 0 to 1. */
export function peakAt(distance: number, radius: number, roll: number) {
  const near = Math.max(0, 1 - (distance / radius) ** 2);
  return REST_SCALE + (MIN_PEAK + (MAX_PEAK - MIN_PEAK) * roll - REST_SCALE) * near;
}

export function distanceToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
) {
  const dx = bx - ax;
  const dy = by - ay;
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.min(1, Math.max(0, ((px - ax) * dx + (py - ay) * dy) / length));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}
