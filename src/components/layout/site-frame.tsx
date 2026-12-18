import type { ReactNode } from 'react';

import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/**
 * Header and main fill at least one viewport. The footer sits outside that
 * column, so a short page scrolls to it and a long page keeps it after the content.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
      </div>
      <SiteFooter />
    </>
  );
}
