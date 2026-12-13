'use client';

import { createContext, use, useCallback, useState } from 'react';
import type { ReactNode } from 'react';

import { usePrefersReducedMotion } from '@/lib/motion';

import { SpaceXSIIntro } from './spacexsi-intro';

type Stage = 'intro' | 'revealing' | 'done';

const RevealedContext = createContext(true);
const FinishedContext = createContext(true);

/** True once the intro has handed off and the landing is on screen. */
export function useLandingRevealed() {
  return use(RevealedContext);
}

/** True once the loading animation has unmounted, or when this page has no intro. */
export function useIntroFinished() {
  return use(FinishedContext);
}

export function IntroGate({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<Stage>('intro');

  const reveal = useCallback(() => setStage('revealing'), []);
  const finish = useCallback(() => setStage('done'), []);

  const revealed = reduceMotion || stage !== 'intro';
  const finished = reduceMotion || stage === 'done';
  const showIntro = !reduceMotion && stage !== 'done';
  const dataIntro =
    reduceMotion || stage === 'done' ? 'done' : stage === 'intro' ? 'pending' : 'revealing';

  return (
    <RevealedContext value={revealed}>
      <FinishedContext value={finished}>
        <div className="flex min-h-dvh flex-1 flex-col" data-intro={dataIntro}>
          {children}
        </div>
        {showIntro ? <SpaceXSIIntro onReveal={reveal} onDone={finish} /> : null}
      </FinishedContext>
    </RevealedContext>
  );
}
