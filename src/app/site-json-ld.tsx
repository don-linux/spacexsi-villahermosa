import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

/**
 * Identity links already published in the header or footer.
 * X, Instagram and Luma only. @grok is Grok's account, not this community.
 */
const SAME_AS = [
  'https://x.com/spacexsi',
  'https://x.com/donlinuxdev',
  'https://www.instagram.com/donlinux.dev/',
  'https://luma.com/spacexsi-community',
  'https://luma.com/spacexsi-villahermosa',
] as const;

export function SiteJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/brand/spacexsi/spacexsi-wordmark-white-transparent.svg'),
    areaServed: 'Villahermosa, Tabasco',
    sameAs: SAME_AS,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  );
}
