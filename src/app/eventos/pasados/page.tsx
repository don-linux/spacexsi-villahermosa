import type { Metadata } from 'next';

import { pastEvents } from '@/features/events';
import { toEventCard } from '@/features/events/event-list';
import { PastEventsBrowser } from '@/features/events/past-events-browser';
import { routeMeta } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Eventos pasados · SpaceXSI Villahermosa',
  description: 'Fotos y programa de los meetups de SpaceXSI en Villahermosa.',
  ...routeMeta('/eventos/pasados'),
};

const cards = pastEvents.map(toEventCard);

export default function PastEventsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <PastEventsBrowser events={cards}>
        <header>
          <h1 className="page-title text-4xl md:text-5xl">Eventos pasados</h1>
          <p className="mt-3 max-w-xl text-foreground/60">Fotos y programa de los meetups.</p>
        </header>
      </PastEventsBrowser>
    </div>
  );
}
