import type { Metadata } from 'next';

export const SITE_NAME = 'SpaceXSI Villahermosa';

/** Visible hero line. Default description for the homepage. */
export const SITE_DESCRIPTION =
  'Conoce las herramientas de SpaceXSI para construir con Grok en nuestros meetups y eventos en Tabasco.';

const PRODUCTION_ORIGIN = 'https://spacexsi-villahermosa.vercel.app';

export function siteOrigin(): string {
  if (process.env.VERCEL_ENV !== 'preview') return PRODUCTION_ORIGIN;
  const host = process.env.VERCEL_URL;
  if (!host) return PRODUCTION_ORIGIN;
  const origin = `https://${host}`;
  return URL.canParse(origin) ? origin : PRODUCTION_ORIGIN;
}

/**
 * Canonical and og:url for one route. A relative path resolves against `metadataBase`.
 * `./` does not mean the current page: Next resolves it to the origin.
 */
export function routeMeta(path: string): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: { url: path },
  };
}

/** Absolute URL without a trailing slash on `/`. */
export function absoluteUrl(path: string): string {
  const origin = siteOrigin();
  if (path === '/') return origin;
  return new URL(path, origin).href;
}
