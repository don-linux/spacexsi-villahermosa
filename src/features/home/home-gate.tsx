'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

import { usePrefersReducedMotion } from '@/lib/motion';

import { introGateContext } from './intro-gate';
import { SpaceXSIIntro } from './spacexsi-intro';

type Stage = 'intro' | 'revealing' | 'done';

export function IntroGate({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<Stage>('intro');

  const reveal = () => setStage('revealing');
  const finish = () => setStage('done');

  const revealed = reduceMotion || stage !== 'intro';
  const finished = reduceMotion || stage === 'done';
  const showIntro = !reduceMotion && stage !== 'done';
  const dataIntro =
    reduceMotion || stage === 'done' ? 'done' : stage === 'intro' ? 'pending' : 'revealing';

  return (
    <introGateContext.Revealed value={revealed}>
      <introGateContext.Finished value={finished}>
        <div className="flex min-h-dvh flex-1 flex-col" data-intro={dataIntro}>
          {children}
        </div>
        {showIntro ? <SpaceXSIIntro onReveal={reveal} onDone={finish} /> : null}
      </introGateContext.Finished>
    </introGateContext.Revealed>
  );
}
