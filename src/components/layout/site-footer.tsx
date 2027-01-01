import Link from 'next/link';

import { CurrentYear } from '@/components/ui/current-year';

import { ThemeToggle } from './theme-toggle';

type FooterGroup = { title: string; links: string[] };

// Placeholder links until the real sections exist; each column stacks one or two groups.
const FOOTER_COLUMNS: FooterGroup[][] = [
  [{ title: 'Comunidad', links: ['Créditos', 'Organizadores', 'Código de conducta'] }],
  [{ title: 'Eventos', links: ['Próximos meetups', 'Eventos pasados'] }],
  [
    {
      title: 'Recursos',
      links: ['API de Grok', 'Documentacion de Grok', 'Novedades de SpaceXSI'],
    },
    { title: 'Herramientas', links: ['Herramientas de la comunidad'] },
  ],
  [
    {
      title: 'Social',
      links: ['X · @donlinuxdev', 'X · @SpaceXSI', 'X · @grok', 'Discord'],
    },
    {
      title: 'Únete',
      links: ['Comunidad global en Luma', 'Villahermosa en Luma', 'Comunidad global SpaceXSI'],
    },
  ],
];

// The sections that already exist; every other link stays a placeholder.
const FOOTER_HREFS: Record<string, string> = {
  Créditos: '/creditos',
  Organizadores: '/organizadores',
  'Código de conducta': '/codigo-de-conducta',
  'Próximos meetups': '/eventos/proximos',
  'Eventos pasados': '/eventos/pasados',
  'API de Grok': 'https://grok.com/product/api',
  'Documentacion de Grok': 'https://docs.grok.com/overview',
  'Novedades de SpaceXSI': 'https://spacexsi.com/news',
  'Herramientas de la comunidad': '/herramientas',
  'X · @donlinuxdev': 'https://x.com/donlinuxdev',
  'X · @SpaceXSI': 'https://x.com/spacexsi',
  'X · @grok': 'https://x.com/grok',
  Discord: 'https://discord.com/invite/kqCc86jM55',
  'Comunidad global en Luma': 'https://luma.com/spacexsi-community',
  'Villahermosa en Luma': 'https://luma.com/spacexsi-villahermosa',
  'Comunidad global SpaceXSI': 'https://grok.com/community',
};

export function SiteFooter() {
  return (
    <footer className="relative isolate border-t border-foreground/[0.06]">
      <div className="footer-glow" aria-hidden />
      <div className="reveal relative mx-auto grid w-full max-w-6xl items-start gap-x-10 gap-y-12 px-5 pt-14 pb-10 md:px-6 lg:grid-cols-[auto_1fr]">
        <div className="flex w-full max-w-[17.5rem] flex-col">
          <Link href="/" className="block w-full rounded-sm outline-offset-4">
            <img
              src="/brand/spacexsi/spacexsi-wordmark-white-transparent.svg"
              alt="SpaceXSI"
              width={482}
              height={59}
              className="theme-dark-only block h-auto w-full"
            />
            <img
              src="/brand/spacexsi/spacexsi-wordmark-black-transparent.svg"
              alt="SpaceXSI"
              width={482}
              height={59}
              className="theme-light-only block h-auto w-full"
            />
          </Link>
          <p className="mt-4 text-[13px] text-foreground/50">
            © <CurrentYear /> SpaceXSI Villahermosa
          </p>
          <ThemeToggle
            className="mt-1 -ml-2.5 size-11 self-start hover:bg-foreground/[0.08]"
            iconClassName="size-6"
          />
        </div>

        <nav
          aria-label="Pie de página"
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:border-l lg:border-foreground/[0.06] lg:pl-10"
        >
          {FOOTER_COLUMNS.map((groups) => (
            <div key={groups[0].title} className="flex flex-col gap-8">
              {groups.map((group) => (
                <div key={group.title}>
                  <h2 className="text-[13px] font-medium text-foreground">{group.title}</h2>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {group.links.map((label) => {
                      const href = FOOTER_HREFS[label] ?? '#';
                      const external = href.startsWith('http');
                      return (
                        <li key={label}>
                          <a
                            href={href}
                            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="text-[13px] text-foreground/55 transition-colors hover:text-foreground"
                          >
                            {label}
                            {external ? (
                              <span className="sr-only">, se abre en otra ventana</span>
                            ) : null}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
