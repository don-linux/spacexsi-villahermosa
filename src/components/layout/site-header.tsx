'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentType, PointerEvent, ReactNode, RefObject, SVGProps } from 'react';

import { ChevronDownIcon, InstagramIcon, WhatsAppIcon, XIcon } from '@/components/ui/icons';
import { Pill } from '@/components/ui/pill';
import { cn } from '@/lib/utils';

import { NavLogo } from './nav-logo';

type MenuIcon = ComponentType<SVGProps<SVGSVGElement>>;
type NavLink = {
  label: string;
  description?: string;
  href: string;
  icon?: MenuIcon;
  external?: boolean;
};
type NavItem =
  | { label: string; href: string; external?: boolean }
  | { label: string; items: NavLink[] };

// Placeholder navigation until the real sections exist.
const NAV_ITEMS: NavItem[] = [
  {
    label: 'Comunidad',
    items: [
      {
        label: 'Comunidad global SpaceXSI',
        description: 'Meetups, cafés y hackathons en el mundo',
        href: 'https://grok.com/community',
        external: true,
      },
      {
        label: 'Organizadores',
        description: 'El equipo detrás de los eventos',
        href: '/organizadores',
      },
      { label: 'Código de conducta', description: 'Cómo convivimos', href: '/codigo-de-conducta' },
    ],
  },
  {
    label: 'Eventos',
    items: [
      {
        label: 'Próximos meetups',
        description: 'Calendario en Villahermosa',
        href: '/eventos/proximos',
      },
      { label: 'Eventos pasados', description: 'Grabaciones y fotos', href: '/eventos/pasados' },
    ],
  },
  {
    label: 'Recursos',
    items: [
      {
        label: 'Herramientas de la comunidad',
        description: 'Herramientas creadas por la comunidad para la comunidad',
        href: '/herramientas',
      },
      {
        label: 'API de Grok',
        description: 'Modelos, precios y llaves',
        href: 'https://grok.com/product/api',
        external: true,
      },
      {
        label: 'Documentacion de Grok',
        description: 'Referencia oficial',
        href: 'https://docs.grok.com/overview',
        external: true,
      },
    ],
  },
  { label: 'Créditos', href: '/creditos' },
  { label: 'Novedades de SpaceXSI', href: 'https://spacexsi.com/news', external: true },
];

const CONTACT_LINKS: NavLink[] = [
  {
    label: 'WhatsApp',
    description: '+52 993 238 8280',
    href: 'https://wa.me/529932388280',
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: 'Instagram',
    description: '@donlinux.dev',
    href: 'https://www.instagram.com/donlinux.dev/',
    icon: InstagramIcon,
    external: true,
  },
  {
    label: 'X',
    description: '@donlinuxdev',
    href: 'https://x.com/donlinuxdev',
    icon: XIcon,
    external: true,
  },
];

const JOIN_LINKS: NavLink[] = [
  {
    label: 'Comunidad global',
    href: 'https://luma.com/spacexsi-community',
    external: true,
  },
  {
    label: 'Villahermosa',
    href: 'https://luma.com/spacexsi-villahermosa',
    external: true,
  },
];

const MOBILE_BREAKPOINT_QUERY = '(min-width: 768px)';
const HOVER_CLOSE_DELAY_MS = 120;

function NewWindowHint() {
  return <span className="sr-only">, se abre en otra ventana</span>;
}

function useHeaderScrolled() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let current = window.scrollY > 8;
    if (current) setScrolled(true);

    const onScroll = () => {
      const next = window.scrollY > 8;
      if (next === current) return;
      current = next;
      setScrolled(next);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return scrolled;
}

function HeaderShell({
  mobileOpen,
  headerRef,
  children,
}: {
  mobileOpen: boolean;
  headerRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}) {
  const scrolled = useHeaderScrolled();
  // `backdrop-filter` (like the reveal's transform) would become the containing block of the
  // fixed mobile panel, so neither may sit on the header itself while the menu is open.
  const surface = mobileOpen
    ? 'border-foreground/[0.06] bg-background'
    : scrolled
      ? 'border-foreground/[0.06] bg-background/75 backdrop-blur-xl'
      : 'border-transparent bg-transparent';

  return (
    <header
      ref={headerRef}
      className={cn('sticky top-0 z-50 border-b transition-colors duration-300', surface)}
    >
      {children}
    </header>
  );
}

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef(0);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!openMenu) return;
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia(MOBILE_BREAKPOINT_QUERY);
    const close = () => desktop.matches && setMobileOpen(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      root.style.overflow = '';
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const hoverOpen = (label: string) => (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const hoverClose = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), HOVER_CLOSE_DELAY_MS);
  };
  const toggle = (label: string) => setOpenMenu((current) => (current === label ? null : label));

  return (
    <HeaderShell mobileOpen={mobileOpen} headerRef={headerRef}>
      <div className="reveal mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 md:px-6">
        <div className="flex items-center gap-8">
          <NavLogo />
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) =>
                'items' in item ? (
                  <li
                    key={item.label}
                    className="relative"
                    onPointerEnter={hoverOpen(item.label)}
                    onPointerLeave={hoverClose}
                  >
                    <NavDropdown
                      label={item.label}
                      links={item.items}
                      isOpen={openMenu === item.label}
                      onToggle={() => toggle(item.label)}
                      onNavigate={() => setOpenMenu(null)}
                    />
                  </li>
                ) : (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="nav-link"
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {item.label}
                      {item.external ? <NewWindowHint /> : null}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="relative hidden md:block"
            onPointerEnter={hoverOpen('contacto')}
            onPointerLeave={hoverClose}
          >
            <ContactButton
              isOpen={openMenu === 'contacto'}
              onToggle={() => toggle('contacto')}
              onNavigate={() => setOpenMenu(null)}
            />
          </div>
          <div
            className="relative hidden md:block"
            onPointerEnter={hoverOpen('join')}
            onPointerLeave={hoverClose}
          >
            <JoinButton
              isOpen={openMenu === 'join'}
              onToggle={() => toggle('join')}
              onNavigate={() => setOpenMenu(null)}
            />
          </div>
          <Pill
            as="button"
            type="button"
            tone="solid"
            className="md:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? 'mobile-menu' : undefined}
            onClick={() => setMobileOpen(true)}
          >
            Únete
          </Pill>
          <MobileMenuButton isOpen={mobileOpen} onToggle={() => setMobileOpen((open) => !open)} />
        </div>
      </div>

      {mobileOpen ? <MobileMenu onNavigate={() => setMobileOpen(false)} /> : null}
    </HeaderShell>
  );
}

function NavDropdown({
  label,
  links,
  isOpen,
  onToggle,
  onNavigate,
}: {
  label: string;
  links: NavLink[];
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        className="nav-link"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={onToggle}
      >
        {label}
        <ChevronDownIcon
          className={cn('size-3.5 transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>
      {isOpen ? (
        <div id={panelId} className="dropdown left-1/2 -translate-x-1/2">
          <DropdownLinks links={links} onNavigate={onNavigate} />
        </div>
      ) : null}
    </>
  );
}

function ContactButton({
  isOpen,
  onToggle,
  onNavigate,
}: {
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = useId();

  return (
    <>
      <Pill
        as="button"
        type="button"
        tone="soft"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={onToggle}
      >
        Contacto
      </Pill>
      {isOpen ? (
        <div id={panelId} className="dropdown right-0">
          <DropdownLinks links={CONTACT_LINKS} onNavigate={onNavigate} />
        </div>
      ) : null}
    </>
  );
}

function JoinButton({
  isOpen,
  onToggle,
  onNavigate,
}: {
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = useId();

  return (
    <>
      <div className="flex h-9 items-stretch overflow-hidden rounded-full bg-foreground text-sm font-medium text-background">
        <button
          type="button"
          className="flex items-center pr-3 pl-4 transition-colors hover:bg-background/[0.1]"
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          onClick={onToggle}
        >
          Únete
        </button>
        <span className="my-2 w-px bg-background/20" aria-hidden />
        <button
          type="button"
          className="flex items-center px-2.5 transition-colors hover:bg-background/[0.1]"
          aria-label="Más formas de unirte"
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          onClick={onToggle}
        >
          <ChevronDownIcon
            className={cn('size-4 transition-transform duration-200', isOpen && 'rotate-180')}
          />
        </button>
      </div>
      {isOpen ? (
        <div id={panelId} className="dropdown right-0">
          <DropdownLinks
            links={JOIN_LINKS}
            onNavigate={onNavigate}
            leading={
              <div className="px-3 pt-2.5 pb-1">
                <LumaWordmark />
              </div>
            }
          />
        </div>
      ) : null}
    </>
  );
}

function LumaWordmark() {
  return (
    <>
      <img
        src="/brand/luma/luma-logo-white.svg"
        alt="Luma"
        width={724}
        height={264}
        className="theme-dark-only block h-5 w-auto"
      />
      <img
        src="/brand/luma/luma-logo-black.svg"
        alt="Luma"
        width={724}
        height={264}
        className="theme-light-only block h-5 w-auto"
      />
    </>
  );
}

function DropdownLinks({
  links,
  onNavigate,
  leading,
}: {
  links: NavLink[];
  onNavigate: () => void;
  leading?: ReactNode;
}) {
  const list = (
    <ul className={leading ? undefined : 'dropdown-panel'}>
      {links.map((link) => (
        <li key={link.label}>
          <MenuAnchor
            link={link}
            onNavigate={onNavigate}
            className={cn(
              'rounded-xl px-3 py-2.5 transition-colors hover:bg-foreground/[0.06]',
              link.icon ? 'flex items-start gap-3' : 'block',
            )}
          />
        </li>
      ))}
    </ul>
  );

  if (!leading) return list;

  return (
    <div className="dropdown-panel">
      {leading}
      {list}
    </div>
  );
}

function MenuAnchor({
  link,
  onNavigate,
  className,
}: {
  link: NavLink;
  onNavigate: () => void;
  className: string;
}) {
  const Icon = link.icon;

  return (
    <a
      href={link.href}
      onClick={onNavigate}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
    >
      {Icon ? <Icon className="mt-0.5 size-4 shrink-0 text-foreground" /> : null}
      <span className={Icon ? 'min-w-0' : 'contents'}>
        <span className="block text-sm text-foreground">{link.label}</span>
        {link.description ? (
          <span className="mt-0.5 block text-[13px] text-foreground/50">{link.description}</span>
        ) : null}
      </span>
      {link.external ? <NewWindowHint /> : null}
    </a>
  );
}

function MobileMenuButton({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="relative flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/[0.08] md:hidden"
      aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
      aria-expanded={isOpen}
      aria-controls={isOpen ? 'mobile-menu' : undefined}
      onClick={onToggle}
    >
      <span
        className={cn(
          'absolute h-px w-4 bg-current transition-transform duration-200',
          isOpen ? 'rotate-45' : '-translate-y-1',
        )}
      />
      <span
        className={cn(
          'absolute h-px w-4 bg-current transition-transform duration-200',
          isOpen ? '-rotate-45' : 'translate-y-1',
        )}
      />
    </button>
  );
}

function MobileLinkGroup({
  label,
  links,
  onNavigate,
  leading,
}: {
  label: string;
  links: NavLink[];
  onNavigate: () => void;
  leading?: ReactNode;
}) {
  const labelId = useId();

  return (
    <div>
      <p
        id={labelId}
        className="px-1 text-xs font-medium tracking-wide text-foreground/40 uppercase"
      >
        {label}
      </p>
      {leading}
      <ul aria-labelledby={labelId} className="mt-2 flex flex-col">
        {links.map((link) => (
          <li key={link.label}>
            <MenuAnchor
              link={link}
              onNavigate={onNavigate}
              className={cn(
                'rounded-lg px-1 py-2.5 hover:bg-foreground/[0.06]',
                link.icon ? 'flex items-start gap-3' : 'block',
              )}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav
      id="mobile-menu"
      aria-label="Principal"
      className="mobile-menu fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-background px-5 pt-4 pb-10 md:hidden"
    >
      <ul className="flex flex-col gap-6">
        {NAV_ITEMS.map((item) =>
          'items' in item ? (
            <li key={item.label}>
              <MobileLinkGroup label={item.label} links={item.items} onNavigate={onNavigate} />
            </li>
          ) : (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={onNavigate}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="block rounded-lg px-1 py-1 text-lg text-foreground/90 hover:text-foreground"
              >
                {item.label}
                {item.external ? <NewWindowHint /> : null}
              </a>
            </li>
          ),
        )}
      </ul>
      <div className="mt-10 flex flex-col gap-8">
        <MobileLinkGroup label="Contacto" links={CONTACT_LINKS} onNavigate={onNavigate} />
        <MobileLinkGroup
          label="Únete"
          links={JOIN_LINKS}
          onNavigate={onNavigate}
          leading={
            <div className="px-1 pt-3">
              <LumaWordmark />
            </div>
          }
        />
      </div>
    </nav>
  );
}
