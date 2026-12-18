import type { Metadata } from 'next';
import Image from 'next/image';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { Pill } from '@/components/ui/pill';
import { routeMeta } from '@/lib/site';

import { ORGANIZE_NEXT, organizerPortfolio, organizers } from './_lib/organizers';

export const metadata: Metadata = {
  title: 'Organizadores · SpaceXSI Villahermosa',
  description: 'Quien organiza los meetups de SpaceXSI en Villahermosa.',
  ...routeMeta('/organizadores'),
};

export default function OrganizadoresPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto w-full max-w-3xl px-5 py-16 md:px-6 md:py-20">
          <h1 className="page-title text-4xl md:text-5xl">Organizadores</h1>

          <ul className="mt-14 flex flex-col gap-16">
            {organizers.map((organizer) => {
              const portfolio = organizerPortfolio(organizer);

              return (
                <li
                  key={organizer.handle}
                  className="flex flex-col gap-8 sm:flex-row sm:items-start"
                >
                  <div className="w-44 shrink-0">
                    {organizer.photo ? (
                      <Image
                        src={organizer.photo.src}
                        alt=""
                        width={organizer.photo.width}
                        height={organizer.photo.height}
                        quality={90}
                        sizes="11rem"
                        className="h-auto w-full"
                      />
                    ) : null}
                    <ul className="mt-3 flex flex-col gap-2">
                      {organizer.links.map((link) => (
                        <li key={link.href}>
                          <Pill
                            as="a"
                            tone="soft"
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full justify-center gap-2"
                          >
                            <img
                              src={link.mark.onDark}
                              alt=""
                              className="theme-dark-only h-4 w-4"
                            />
                            <img
                              src={link.mark.onLight}
                              alt=""
                              className="theme-light-only h-4 w-4"
                            />
                            {link.iconOnly ? (
                              <span className="sr-only">{link.label}</span>
                            ) : (
                              link.label
                            )}
                            <span className="sr-only">, se abre en otra ventana</span>
                          </Pill>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="page-title text-3xl md:text-4xl">{organizer.name}</h2>
                    <p className="mt-2 text-foreground/50">{organizer.handle}</p>
                    <p className="mt-4 max-w-xl text-pretty text-foreground/70">{organizer.role}</p>
                    {portfolio ? (
                      <p className="mt-4 max-w-xl text-pretty text-foreground/80">
                        Puedes saber más de mí en{' '}
                        <a
                          href={portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                        >
                          mi sitio
                          <span className="sr-only">, se abre en otra ventana</span>
                        </a>
                        .
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-16 text-[15px] leading-7 text-pretty text-foreground/80">
            ¿Quieres armar el siguiente?{' '}
            <a
              href={ORGANIZE_NEXT.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-foreground"
            >
              <img src={ORGANIZE_NEXT.mark.onDark} alt="" className="theme-dark-only h-4 w-4" />
              <img src={ORGANIZE_NEXT.mark.onLight} alt="" className="theme-light-only h-4 w-4" />
              <span className="underline decoration-foreground/30 underline-offset-4 transition-colors group-hover:decoration-foreground">
                Escríbeme por WhatsApp
              </span>
              <span className="sr-only">, se abre en otra ventana</span>
            </a>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
