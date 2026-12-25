import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import {
  ATTACK_MS,
  BOTS,
  CELL,
  MAX_PEAK,
  PALETTE,
  REST_SCALE,
  WAVE_MS,
  cellAt,
  colorOf,
  distanceToSegment,
  peakAt,
  scaleAt,
} from './bot-wave';

const PUBLIC = join(process.cwd(), 'public');

function grid(width: number, height: number) {
  const cells = [];
  for (let row = 0; row < Math.ceil(height / CELL); row += 1) {
    for (let col = 0; col < Math.floor(width / CELL); col += 1) {
      cells.push({ col, row, ...cellAt(col, row) });
    }
  }
  return cells;
}

describe('bot wave', () => {
  it('uses every bot in public/brand/grok-bot', () => {
    const files = ['color', 'shapes'].flatMap((folder) =>
      readdirSync(join(PUBLIC, 'brand/grok-bot', folder))
        .filter((name) => name.endsWith('.svg'))
        .map((name) => `/brand/grok-bot/${folder}/${name}`),
    );
    expect(BOTS.map((bot) => bot.src).toSorted()).toEqual(files.toSorted());
  });

  it('fits all of them on a phone', () => {
    expect(new Set(grid(390, 844).map((cell) => cell.bot)).size).toBe(BOTS.length);
  });

  it('never puts the same bot in two touching cells', () => {
    for (const { col, row, bot } of grid(1440, 900)) {
      expect(cellAt(col + 1, row).bot).not.toBe(bot);
      expect(cellAt(col, row + 1).bot).not.toBe(bot);
      expect(cellAt(col + 1, row + 1).bot).not.toBe(bot);
    }
  });

  it('keeps the colours of the pumpkin and varies the others', () => {
    const cells = grid(1440, 900);
    const colorsOf = (index: number) =>
      new Set(
        cells.filter((cell) => cell.bot === index).map((cell) => colorOf(cell.bot, cell.variant)),
      );
    const pumpkin = BOTS.findIndex((bot) => bot.id === 'pumpkin');

    expect([...colorsOf(pumpkin)]).toEqual([null]);
    for (const index of BOTS.keys()) {
      if (index === pumpkin) continue;
      const colors = colorsOf(index);
      expect(colors.has(null)).toBe(false);
      expect(colors.size).toBeGreaterThan(1);
    }
    expect(PALETTE.light).toHaveLength(PALETTE.dark.length);
  });

  it('swells to the peak and returns to rest', () => {
    expect(scaleAt(0, REST_SCALE, MAX_PEAK)).toBe(REST_SCALE);
    expect(scaleAt(ATTACK_MS, REST_SCALE, MAX_PEAK)).toBe(MAX_PEAK);
    expect(scaleAt(WAVE_MS, REST_SCALE, MAX_PEAK)).toBe(REST_SCALE);
    expect(peakAt(0, 200, 1)).toBeCloseTo(MAX_PEAK);
    expect(peakAt(200, 200, 1)).toBe(REST_SCALE);
  });

  it('measures to the whole stroke of the cursor, not to its ends', () => {
    expect(distanceToSegment(50, 10, 0, 0, 100, 0)).toBe(10);
    expect(distanceToSegment(3, 4, 0, 0, 0, 0)).toBe(5);
  });
});
