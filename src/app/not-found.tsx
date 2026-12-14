import type { Metadata } from 'next';
import Link from 'next/link';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';

export const metadata: Metadata = {
  title: 'Página no encontrada · SpaceXSI Villahermosa',
  description: 'Esa dirección no existe en SpaceXSI Villahermosa.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <h1 className="page-title text-4xl md:text-5xl">Ups, esta página no está</h1>
          <p className="mt-3 max-w-xl text-foreground/60">Esa dirección no existe en el sitio.</p>
          <Link
            href="/"
            className="mt-8 inline-block text-sm text-foreground/55 transition-colors hover:text-foreground"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
