import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { getPastEvent, pastEvents } from '@/features/events';
import { EventDetail } from '@/features/events/event-detail';
import { routeMeta } from '@/lib/site';

export function generateStaticParams() {
  return pastEvents.map((event) => ({ slug: event.slug }));
}

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getPastEvent(slug);
  if (!event) return { title: 'Eventos pasados · SpaceXSI Villahermosa' };
  return {
    title: `${event.title} · SpaceXSI Villahermosa`,
    description: event.summary,
    ...routeMeta(`/eventos/pasados/${event.slug}`),
  };
}

export default function PastEventPage({ params }: EventPageProps) {
  return (
    <Suspense fallback={null}>
      <PastEventContent params={params} />
    </Suspense>
  );
}

async function PastEventContent({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getPastEvent(slug);
  if (!event) notFound();

  return <EventDetail event={event} backHref="/eventos/pasados" backLabel="Eventos pasados" />;
}
