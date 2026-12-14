import type { Metadata } from 'next';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { BotCradle } from '@/features/home/bot-cradle';
import { GrokBuildHome } from '@/features/home/grok-build-home';
import { GrokModel } from '@/features/home/grok-model';
import { Hero } from '@/features/home/hero';
import { IntroGate } from '@/features/home/home-gate';
import { XHome } from '@/features/home/x-home';
import { routeMeta, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  ...routeMeta('/'),
};

export default function Home() {
  return (
    <IntroGate>
      <SiteHeader />
      {/*
        4rem is the sticky header. The hero is pulled up under it so the eclipse
        fills the first screen, and the next section still starts at the fold.
      */}
      <main className="flex flex-1 flex-col">
        <div className="-mt-16 flex min-h-dvh flex-col">
          <Hero />
        </div>
        <BotCradle />
        <GrokBuildHome />
        <GrokModel />
        <XHome />
      </main>
      <SiteFooter />
    </IntroGate>
  );
}
