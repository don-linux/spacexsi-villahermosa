export type OrganizerMark = {
  onDark: string;
  onLight: string;
};

export type OrganizerLink = {
  label: string;
  href: string;
  mark: OrganizerMark;
  /** Mark only. The label stays for screen readers. */
  iconOnly?: boolean;
};

export type OrganizerPhoto = {
  src: string;
  width: number;
  height: number;
};

export type Organizer = {
  name: string;
  handle: string;
  role: string;
  /** Personal site. Absent until it is published; the page hides the line. */
  portfolio?: string;
  /** Portrait. Absent until there is a photo; the page hides the frame. */
  photo?: OrganizerPhoto;
  links: OrganizerLink[];
};

export const ORGANIZE_NEXT = {
  href: 'https://wa.me/529932388280',
  mark: {
    onDark: '/brand/whatsapp/logo-white.svg',
    onLight: '/brand/whatsapp/logo-green.svg',
  },
};

export const organizers: Organizer[] = [
  {
    name: 'Fernando Diaz',
    handle: 'Don Linux',
    role: 'Organizo los meetups de SpaceXSI en Villahermosa. No es un comité: soy yo, la fecha y quien se anima a llegar.',
    portfolio: 'https://donlinux.dev',
    photo: { src: '/brand/fernando-diaz.jpg', width: 1660, height: 1982 },
    links: [
      {
        label: 'X',
        href: 'https://x.com/donlinuxdev',
        iconOnly: true,
        mark: { onDark: '/brand/x/logo-white.svg', onLight: '/brand/x/logo-black.svg' },
      },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/donlinux.dev/',
        mark: {
          onDark: '/brand/instagram/glyph.svg',
          onLight: '/brand/instagram/glyph.svg',
        },
      },
    ],
  },
];

/** Trimmed personal site, or nothing when it is still blank. */
export function organizerPortfolio(organizer: Organizer): string | null {
  const portfolio = organizer.portfolio?.trim();
  return portfolio ? portfolio : null;
}
