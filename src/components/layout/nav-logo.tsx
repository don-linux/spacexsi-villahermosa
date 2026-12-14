'use client';

import Link from 'next/link';
import { useLayoutEffect, useState } from 'react';
import type { CSSProperties } from 'react';

import { useIntroFinished } from '@/features/home/intro-gate';
import { cn } from '@/lib/utils';

/**
 * One play per full page load. Set after the effect survives a tick, so React's strict remount
 * in dev does not count as a play. Client navigations then find it set and skip the wipe.
 * No hover replay. A full reload clears it.
 */
let navMarkPlayed = false;

/** Rendered height of the X mark in the navbar, in px. */
const MARK_HEIGHT = 20;
/** `spacexsi-symbol-*-transparent.svg` viewBox is ~256.447×97.760. */
const MARK_WIDTH = (MARK_HEIGHT * 256.447) / 97.76;

/**
 * Masks from the SpaceXSI navbar. Each clip is a piece of the X. A panel the color of the page
 * slides off it: the swoosh to the left, the two bars downward.
 */
const SWOOSH_MASK: CSSProperties = {
  '--top': '-5.42%',
  '--right': '-2.48%',
  '--bottom': '-5.29%',
  '--left': '-4.14%',
  clipPath:
    'polygon(-4.14% 90.25%, 21.65% 47.53%, 29.87% 35.74%, 71.23% -1.44%, 102.48% -5.42%, 102.48% 6.62%, 76.29% 16.25%, 60.43% 28.28%, 45.5% 48.13%, 30.51% 69.68%, 23.67% 82.79%, 23.67% 105.29%, -4.14% 105.29%)',
} as CSSProperties;

const BAR_MASKS: CSSProperties[] = [
  'polygon(-4.14% 31.29%, 22.7% 31.29%, 22.7% 51.87%, -4.14% 95.79%)',
  'polygon(21.69% 80.14%, 29.32% 65.46%, 48.71% 65.46%, 48.71% 105.29%, 21.69% 105.29%)',
].map(
  (clipPath) =>
    ({
      '--top': '31.29%',
      '--right': '51.29%',
      '--bottom': '-5.29%',
      '--left': '-4.14%',
      clipPath,
    }) as CSSProperties,
);

type Phase = 'hold' | 'play' | 'settled';

export function NavLogo() {
  const finished = useIntroFinished();
  const [phase, setPhase] = useState<Phase>(() => (navMarkPlayed ? 'settled' : 'hold'));

  useLayoutEffect(() => {
    if (!finished || navMarkPlayed) return;
    setPhase('play');
    const markPlayed = window.setTimeout(() => {
      navMarkPlayed = true;
    }, 0);
    return () => window.clearTimeout(markPlayed);
  }, [finished]);

  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-md outline-offset-4"
      aria-label="SpaceXSI Villahermosa, inicio"
    >
      <span
        className={cn(
          'nav-mark relative block shrink-0',
          phase === 'hold' && 'nav-mark-hold',
          phase === 'play' && 'nav-mark-play',
          phase === 'settled' && 'nav-mark-settled',
        )}
        style={{ width: MARK_WIDTH, height: MARK_HEIGHT }}
      >
        <Mark />
        {phase === 'settled' ? null : (
          <>
            <span className="nav-mark-swoosh" style={SWOOSH_MASK} />
            {BAR_MASKS.map((style) => (
              <span key={String(style.clipPath)} className="nav-mark-bar" style={style} />
            ))}
          </>
        )}
      </span>
      <span className="nav-logo-label flex items-center gap-3" aria-hidden>
        <span className="h-4 w-px bg-foreground/25" />
        <span className="text-[15px] font-medium tracking-tight text-foreground/90">
          Villahermosa
        </span>
      </span>
    </Link>
  );
}

function Mark() {
  return (
    <span className="absolute inset-0">
      <img
        src="/brand/spacexsi/spacexsi-symbol-white-transparent.svg"
        alt=""
        width={256}
        height={98}
        className="theme-dark-only block h-full w-full"
      />
      <img
        src="/brand/spacexsi/spacexsi-symbol-black-transparent.svg"
        alt=""
        width={256}
        height={98}
        className="theme-light-only block h-full w-full"
      />
    </span>
  );
}
