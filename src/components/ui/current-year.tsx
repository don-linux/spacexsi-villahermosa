'use client';

import { useId } from 'react';

/** Static HTML and no-JS fallback. The browser year replaces this after load. */
export const CURRENT_YEAR_FALLBACK = 2026;

function yearForRender() {
  return typeof window === 'undefined' ? CURRENT_YEAR_FALLBACK : new Date().getFullYear();
}

/**
 * Scripts inserted on client navigations do not run. Mark them inert there;
 * the client render already has the browser year.
 */
function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Current calendar year from the visitor's browser clock. */
export function CurrentYear() {
  const id = useId();
  const year = yearForRender();

  return (
    <>
      <span id={id} suppressHydrationWarning>
        {year}
      </span>
      <InlineScript
        html={`{var n=document.getElementById(${JSON.stringify(id)});if(n)n.textContent=String(new Date().getFullYear())}`}
      />
    </>
  );
}
