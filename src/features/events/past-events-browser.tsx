'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

import { FilterChip } from '@/components/ui/filter-chip';

import { EventCard } from './event-card';
import { eventCardsClass, type PastEventCardData } from './event-list';

type View = 'grid' | 'list';

export function PastEventsBrowser({
  events,
  children,
}: {
  events: PastEventCardData[];
  children: ReactNode;
}) {
  const [view, setView] = useState<View>('grid');
  const presentation = view === 'list' ? 'list' : events.length === 1 ? 'feature' : 'grid';

  return (
    <section>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        {children}
        <div
          role="group"
          aria-label="Vista del listado"
          className="inline-flex w-fit rounded-full bg-foreground/[0.06] p-1"
        >
          <FilterChip pressed={view === 'grid'} onSelect={() => setView('grid')}>
            Rejilla
          </FilterChip>
          <FilterChip pressed={view === 'list'} onSelect={() => setView('list')}>
            Listado
          </FilterChip>
        </div>
      </div>

      {events.length === 0 ? (
        <p className="mt-10 text-foreground/60">Aun no hay meetups en el archivo.</p>
      ) : (
        <ul className={eventCardsClass(presentation)}>
          {events.map((event, index) => (
            <li key={event.slug} className="min-w-0">
              <EventCard
                event={event}
                presentation={presentation}
                preload={presentation !== 'list' && index === 0}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
