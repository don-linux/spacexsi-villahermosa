import type { MetadataRoute } from 'next';

import { pastEvents } from '@/features/events';
import { upcomingEvents } from '@/features/events/upcoming';
import { absoluteUrl } from '@/lib/site';

/**
 * Indexable routes only. `/creditos/con-cuenta` and `/creditos/sin-cuenta` are
 * public, but they export `noindex`, so they stay out of the sitemap.
 */
const STATIC_PATHS = [
  '/',
  '/codigo-de-conducta',
  '/organizadores',
  '/creditos',
  '/herramientas',
  '/herramientas/plantillas-grok-bot',
  '/eventos/pasados',
  '/eventos/proximos',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...pastEvents.map((event) => `/eventos/pasados/${event.slug}`),
    ...upcomingEvents.map((event) => `/eventos/proximos/${event.slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
