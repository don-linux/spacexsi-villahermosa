import type { SVGProps } from 'react';

import { GrokBotWordmark } from '@/components/ui/grok-bot-wordmark';
import { Pill } from '@/components/ui/pill';

type AccountLogoKind = 'donlinux' | 'spacexsi' | 'grok-bot' | 'grok' | 'grok-build' | 'x';

type Account = {
  handle: string;
  logo: AccountLogoKind;
};

const ACCOUNTS: Account[] = [
  { handle: 'donlinuxdev', logo: 'donlinux' },
  { handle: 'SpaceXSI', logo: 'spacexsi' },
  { handle: 'bot', logo: 'grok-bot' },
  { handle: 'grok', logo: 'grok' },
  { handle: 'build', logo: 'grok-build' },
  { handle: 'X', logo: 'x' },
];

/**
 * Last homepage section. The X logo replaces the letter in the heading and the
 * subtitle. Each account opens its profile.
 */
export function XHome() {
  return (
    <section aria-labelledby="x-home" className="px-5 pt-8 pb-28 md:px-6 md:pt-12">
      <header className="mx-auto max-w-2xl text-center">
        <h2 id="x-home" className="page-title text-3xl text-foreground md:text-4xl">
          <span className="sr-only">Lo que pasa en la comunidad se queda en X</span>
          <span aria-hidden>
            Lo que pasa en la comunidad se queda{' '}
            <span className="whitespace-nowrap">
              en <XMark />
            </span>
          </span>
        </h2>
        <p className="mt-3 text-base text-pretty text-foreground/60 md:text-lg">
          <span className="sr-only">
            Lo que pasa en los meetups tambien se vive en X. Entra a la conversacion! Etiqueta a las
            cuentas del producto con el que estes construyendo, puede que alguien del equipo este
            viendo!
          </span>
          <span aria-hidden>
            Lo que pasa en los meetups tambien se vive{' '}
            <span className="whitespace-nowrap">
              en <XMark />.
            </span>{' '}
            Entra a la conversacion!
            <br />
            Etiqueta a las cuentas del producto con el que estes construyendo, puede que alguien del
            equipo este viendo!
          </span>
        </p>
      </header>
      <ul className="x-home-grid mx-auto mt-10 w-full max-w-6xl md:mt-14">
        {ACCOUNTS.map((account) => (
          <li key={account.handle}>
            <a
              href={`https://x.com/${account.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="x-home-account"
            >
              <span className="x-home-logo">
                <AccountLogo kind={account.logo} />
              </span>
              <Pill tone="solid">@{account.handle}</Pill>
              <span className="sr-only">, se abre en otra ventana</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function XMark() {
  return (
    <span className="x-home-mark">
      <XLogo role="img" aria-label="X" aria-hidden={false} />
    </span>
  );
}

function AccountLogo({ kind }: { kind: AccountLogoKind }) {
  switch (kind) {
    case 'donlinux':
      return (
        <ThemeWordmark
          onDark="/brand/donlinux/logo-dark.svg"
          onLight="/brand/donlinux/logo-light.svg"
          width={802}
          height={98}
        />
      );
    case 'spacexsi':
      return (
        <ThemeWordmark
          onDark="/brand/spacexsi/spacexsi-wordmark-white-transparent.svg"
          onLight="/brand/spacexsi/spacexsi-wordmark-black-transparent.svg"
          width={482}
          height={59}
        />
      );
    case 'grok-bot':
      return <GrokBotWordmark aria-hidden />;
    case 'grok':
      return (
        <ThemeWordmark
          onDark="/brand/grok/wordmark-white.svg"
          onLight="/brand/grok/wordmark-black.svg"
          width={325}
          height={141}
        />
      );
    case 'grok-build':
      return (
        <ThemeWordmark
          onDark="/brand/grok-build/wordmark-white.svg"
          onLight="/brand/grok-build/wordmark-black.svg"
          width={868}
          height={141}
        />
      );
    case 'x':
      return <XLogo aria-hidden className="x-home-logo-x" />;
  }
}

/** Official X mark, viewBox tight to the glyph so it fills the box. */
function XLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 1200 1227" fill="currentColor" aria-hidden {...props}>
      <path d="M714.2 519.3 1160.9 0H1055L667.1 450.9 357.3 0H0l468.5 681.8L0 1226.4h105.9l409.6-476.2 327.2 476.2H1200L714.2 519.3Zm-145 168.5-47.5-67.9L144 79.7h162.6l304.8 436 47.5 67.9 396.2 566.7H892.5L569.2 687.8Z" />
    </svg>
  );
}

function ThemeWordmark({
  onDark,
  onLight,
  width,
  height,
}: {
  onDark: string;
  onLight: string;
  width: number;
  height: number;
}) {
  return (
    <>
      <img src={onDark} alt="" width={width} height={height} className="theme-dark-only" />
      <img src={onLight} alt="" width={width} height={height} className="theme-light-only" />
    </>
  );
}
