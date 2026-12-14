import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import { GrokBuildPlaylist } from '@/components/layout/grok-build-playlist';
import { Providers } from '@/components/providers';
import { cn } from '@/lib/utils';

import './globals.css';

const universalSans = localFont({
  src: [
    {
      path: './fonts/UniversalSans-Text-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/UniversalSans-Text-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-universal',
});

const universalDisplay = localFont({
  src: './fonts/UniversalSans-Display-Regular.woff2',
  weight: '400',
  variable: '--font-display',
});

const PRODUCTION_ORIGIN = 'https://spacexsi-villahermosa.vercel.app';

function siteOrigin(): string {
  if (process.env.VERCEL_ENV !== 'preview') return PRODUCTION_ORIGIN;
  const host = process.env.VERCEL_URL;
  if (!host) return PRODUCTION_ORIGIN;
  const origin = `https://${host}`;
  return URL.canParse(origin) ? origin : PRODUCTION_ORIGIN;
}

const metadataBase = new URL(siteOrigin());

export const metadata: Metadata = {
  metadataBase,
  title: 'SpaceXSI Villahermosa',
  description: 'SpaceXSI Villahermosa',
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={cn(universalSans.variable, universalDisplay.variable, 'dark h-full antialiased')}
      style={{ colorScheme: 'dark' }}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <noscript>
          <style>{`.intro-screen{display:none}[data-intro] .reveal{opacity:1;animation:none}`}</style>
        </noscript>
        <Providers>
          {children}
          <GrokBuildPlaylist />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
