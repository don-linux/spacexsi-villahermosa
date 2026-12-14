'use client';

import { createContext, use } from 'react';

/**
 * Lives apart from the intro animation so the navbar can read "has the intro finished?"
 * without pulling the sampled wordmark frames into every page.
 */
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

export const introGateContext = {
  Revealed: RevealedContext,
  Finished: FinishedContext,
};
