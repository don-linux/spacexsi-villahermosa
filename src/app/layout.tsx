import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import { GrokBuildPlaylist } from '@/components/layout/grok-build-playlist';
import { Providers } from '@/components/providers';
import { SITE_DESCRIPTION, SITE_NAME, siteOrigin } from '@/lib/site';
import { cn } from '@/lib/utils';

import { SiteJsonLd } from './site-json-ld';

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

const metadataBase = new URL(siteOrigin());

export const metadata: Metadata = {
  metadataBase,
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  other: {
    'is-agentic-site-type': 'business',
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
        <SiteJsonLd />
        <noscript>
          <style>{`.intro-screen{display:none}[data-intro] .reveal{opacity:1;animation:none}`}</style>
        </noscript>
        <Providers>{children}</Providers>
        <GrokBuildPlaylist />
        <Analytics />
      </body>
    </html>
  );
}
