'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { useResolvedTheme } from '@/components/providers';
import { usePrefersReducedMotion } from '@/lib/motion';

import {
  ATTACK_MS,
  BOTS,
  CELL,
  MAX_PEAK,
  PALETTE,
  REST_SCALE,
  VARIANTS,
  WAVE_MS,
  cellAt,
  colorOf,
  distanceToSegment,
  peakAt,
  scaleAt,
  type WaveBot,
  type WaveCell,
} from './bot-wave';

const MAX_DPR = 2;
/** Reach of the cursor, as a fraction of the shorter side of the window. */
const REACH = 0.24;
/** The ring of a click: pixels per second, and its width. */
const RING_SPEED = 1200;
const RING_WIDTH = 180;
/** Free space between a bot and the text it goes around. */
const CLEAR_GAP = 6;
/** Below this scale a bot squeezed by the text is a speck, so it is left out. */
const MIN_SCALE = 0.2;
/**
 * Sprite sides in device pixels: a bot at rest and one at its peak. Each size is one sheet with
 * every bot in every colour, because drawing from a single image is what keeps the wave smooth.
 */
const SHEET_SIZES = [REST_SCALE, MAX_PEAK].map((scale) => Math.ceil(CELL * scale * MAX_DPR));
/** Free pixels between the sprites of a sheet. */
const GUTTER = 2;
/** The files are drawn once at this side, and the sheets are scaled down from there. */
const ART_SIZE = 132;

function square(side: number) {
  const canvas = document.createElement('canvas');
  canvas.width = side;
  canvas.height = side;
  return canvas;
}

/** The files have no size in pixels, and without one some browsers draw nothing on a canvas. */
async function loadBot(bot: WaveBot) {
  const response = await fetch(bot.src);
  if (!response.ok) throw new Error(`${bot.src}: ${response.status}`);
  const root = new DOMParser().parseFromString(
    await response.text(),
    'image/svg+xml',
  ).documentElement;
  if (bot.crop) root.setAttribute('viewBox', bot.crop.join(' '));
  root.setAttribute('width', String(ART_SIZE));
  root.setAttribute('height', String(ART_SIZE));

  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(root))}`;
  await image.decode();
  const canvas = square(ART_SIZE);
  canvas.getContext('2d')?.drawImage(image, 0, 0, ART_SIZE, ART_SIZE);
  return canvas;
}

let artwork: Promise<HTMLCanvasElement[]> | null = null;

/** One load per visit: a change of theme or a return to the page reuses it. */
function loadArtwork() {
  artwork ??= Promise.all(BOTS.map(loadBot)).catch((error: unknown) => {
    artwork = null;
    throw error;
  });
  return artwork;
}

function createSheet(art: HTMLCanvasElement[], palette: readonly string[], side: number) {
  const step = side + GUTTER;
  const image = document.createElement('canvas');
  image.width = step * VARIANTS;
  image.height = step * art.length;
  const sheet = image.getContext('2d');

  const sprite = square(side);
  const ctx = sprite.getContext('2d');
  if (sheet && ctx) {
    ctx.imageSmoothingQuality = 'high';
    for (const [bot, ink] of art.entries()) {
      for (let variant = 0; variant < VARIANTS; variant += 1) {
        ctx.globalCompositeOperation = 'copy';
        ctx.drawImage(ink, 0, 0, side, side);
        const color = colorOf(bot, variant);
        if (color !== null) {
          // Paints only over the body. The eyes are holes and stay open.
          ctx.globalCompositeOperation = 'source-in';
          ctx.fillStyle = palette[color];
          ctx.fillRect(0, 0, side, side);
        }
        sheet.drawImage(sprite, variant * step, bot * step);
      }
    }
  }
  return { image, side, step };
}

type Sheet = ReturnType<typeof createSheet>;

interface Cell extends WaveCell {
  x: number;
  y: number;
  /** Wave in progress. `start` is -Infinity at rest. */
  start: number;
  from: number;
  peak: number;
  roll: number;
  /** Scale in the frame being painted. */
  scale: number;
}

function layoutCells(width: number, height: number) {
  const cols = Math.max(1, Math.floor(width / CELL));
  const rows = Math.ceil(height / CELL);
  const left = (width - (cols - 1) * CELL) / 2;
  const cells: Cell[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      cells.push({
        ...cellAt(col, row),
        x: left + col * CELL,
        y: (row + 0.5) * CELL,
        start: -Infinity,
        from: REST_SCALE,
        peak: REST_SCALE,
        roll: 0,
        scale: REST_SCALE,
      });
    }
  }
  return cells;
}

function mountBotWave(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  palette: readonly string[],
  reduceMotion: boolean,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let sheets: Sheet[] = [];
  let cells: Cell[] = [];
  let rings: { x: number; y: number; start: number }[] = [];
  let pointer: { x: number; y: number } | null = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frame = 0;
  let seen = true;
  let disposed = false;

  const excite = (cell: Cell, distance: number, radius: number, now: number) => {
    const elapsed = now - cell.start;
    const rising = elapsed < ATTACK_MS;
    const roll = rising ? cell.roll : Math.random();
    const peak = peakAt(distance, radius, roll);
    const current = scaleAt(elapsed, cell.from, cell.peak);
    // A cell on its way up only changes course for a higher peak; one coming down can turn back.
    if (peak <= (rising ? cell.peak : current)) return;
    cell.from = current;
    cell.peak = peak;
    cell.roll = roll;
    cell.start = now;
  };

  const advanceRings = (now: number) => {
    const farthest = Math.hypot(width, height) + RING_WIDTH;
    rings = rings.filter((ring) => ((now - ring.start) / 1000) * RING_SPEED < farthest);
    for (const ring of rings) {
      const radius = (Math.max(0, now - ring.start) / 1000) * RING_SPEED;
      for (const cell of cells) {
        const off = Math.abs(Math.hypot(cell.x - ring.x, cell.y - ring.y) - radius);
        if (off < RING_WIDTH / 2) excite(cell, off, RING_WIDTH / 2, now);
      }
    }
  };

  /**
   * Largest scale that keeps a cell out of the text, and inside the page so that the header and
   * the footer never slice a bot. The canvas stays in place while the page scrolls.
   */
  const measureClear = () => {
    const box = canvas.getBoundingClientRect();
    const page = root.getBoundingClientRect();
    const rects = Array.from(root.querySelectorAll('[data-bot-wave-clear]'), (element) =>
      element.getBoundingClientRect(),
    ).filter((rect) => rect.bottom > box.top - CELL * 2 && rect.top < box.bottom + CELL * 2);

    return (cell: Cell) => {
      let room = Infinity;
      const x = cell.x + box.left;
      const y = cell.y + box.top;
      for (const rect of rects) {
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        room = Math.min(room, Math.hypot(dx, dy));
      }
      return (Math.min(room - CLEAR_GAP, y - page.top, page.bottom - y) * 2) / CELL;
    };
  };

  const draw = (cell: Cell) => {
    if (cell.scale < MIN_SCALE) return;
    const cos = Math.cos(cell.tilt) * dpr;
    const sin = Math.sin(cell.tilt) * dpr;
    const size = cell.scale * CELL;
    const sheet = sheets.find(({ side }) => side >= size * dpr) ?? sheets[sheets.length - 1];
    if (!sheet) return;
    const { image, side, step } = sheet;
    ctx.setTransform(cos, sin, -sin, cos, cell.x * dpr, cell.y * dpr);
    ctx.drawImage(
      image,
      cell.variant * step,
      cell.bot * step,
      side,
      side,
      -size / 2,
      -size / 2,
      size,
      size,
    );
  };

  /** Returns whether something still moves. */
  const paint = (now: number) => {
    advanceRings(now);
    const largest = measureClear();
    let moving = rings.length > 0;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const cell of cells) {
      const elapsed = now - cell.start;
      cell.scale = Math.min(scaleAt(elapsed, cell.from, cell.peak), largest(cell));
      if (elapsed < WAVE_MS) moving = true;
      draw(cell);
    }
    return moving;
  };

  const loop = (now: number) => {
    frame = 0;
    if (paint(now)) wake();
  };

  /** The loop only runs while there is a wave. At rest nothing is scheduled. */
  function wake() {
    if (!frame && seen && sheets.length > 0) frame = requestAnimationFrame(loop);
  }

  const fit = () => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    if (nextWidth === 0 || nextHeight === 0) return;
    if (nextWidth !== width || nextHeight !== height || nextDpr !== dpr) {
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cells = layoutCells(width, height);
      rings = [];
      // Assigning the size clears the bitmap, so paint in this frame.
      if (sheets.length > 0) paint(performance.now());
    }
    wake();
  };

  const local = (event: MouseEvent) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };

  const onPointerMove = (event: PointerEvent) => {
    const next = local(event);
    const last = pointer ?? next;
    pointer = next;
    const now = performance.now();
    const radius = Math.min(window.innerWidth, window.innerHeight) * REACH;
    for (const cell of cells) {
      const distance = distanceToSegment(cell.x, cell.y, last.x, last.y, next.x, next.y);
      if (distance < radius) excite(cell, distance, radius, now);
    }
    wake();
  };

  const forgetPointer = () => {
    pointer = null;
  };

  const onPointerUp = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') forgetPointer();
  };

  const onClick = (event: MouseEvent) => {
    // Enter and Space also send a click, with no place on the screen.
    if (event.detail === 0) return;
    rings.push({ ...local(event), start: performance.now() });
    wake();
  };

  const sized = new ResizeObserver(fit);
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry?.isIntersecting ?? false;
    if (seen) fit();
  });
  const listening = new AbortController();
  const { signal } = listening;

  sized.observe(canvas);
  // The text moves inside the page when the list changes height.
  sized.observe(root);
  watched.observe(canvas);
  window.addEventListener('scroll', wake, { passive: true, signal });
  if (!reduceMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true, signal });
    window.addEventListener('pointerup', onPointerUp, { passive: true, signal });
    window.addEventListener('pointercancel', forgetPointer, { passive: true, signal });
    document.documentElement.addEventListener('pointerleave', forgetPointer, { signal });
    // Capture: the link of a card stops the click before it reaches the window.
    window.addEventListener('click', onClick, { capture: true, passive: true, signal });
  }

  loadArtwork().then(
    (art) => {
      if (disposed) return;
      sheets = SHEET_SIZES.map((side) => createSheet(art, palette, side));
      fit();
      canvas.style.opacity = '1';
    },
    // It is decoration: without the files the page keeps its plain background.
    () => {},
  );

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    listening.abort();
    sized.disconnect();
    watched.disconnect();
  };
}

/**
 * A grid of every Grok Bot behind the page, which swells along the path of the cursor.
 * Elements with `data-bot-wave-clear` keep the bots off their text.
 */
export function BotWaveBackground({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const theme = useResolvedTheme();

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    return mountBotWave(root, canvas, PALETTE[theme], reduceMotion);
  }, [reduceMotion, theme]);

  return (
    <div ref={rootRef} className="relative isolate">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-clip" aria-hidden>
        {/* lvh, not dvh: the browser bar of a phone would resize the grid on every scroll. */}
        <canvas
          ref={canvasRef}
          className="sticky top-0 block h-lvh w-full opacity-0 transition-opacity duration-700 motion-reduce:transition-none"
        />
      </div>
      {children}
    </div>
  );
}
