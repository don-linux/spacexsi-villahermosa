import type { Metadata } from 'next';

import { lumaEventUrl } from '@/features/credits/claim-links';
import { CreditsLauncher } from '@/features/credits/credits-launcher';
import { CreditsWall } from '@/features/credits/credits-wall';
import { routeMeta } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Créditos · SpaceXSI Villahermosa',
  description: 'Canjea los créditos del meetup de Grok en Villahermosa.',
  ...routeMeta('/creditos'),
};

// The page behind the menu is the first view of both flows.
export default function CreditsPage() {
  return (
    <CreditsLauncher>
      <CreditsWall claim={null} lumaUrl={lumaEventUrl()} />
    </CreditsLauncher>
  );
}
