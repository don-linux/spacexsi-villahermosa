import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { EventDetail } from '@/features/events/event-detail';
import { getUpcomingMeetup, upcomingEvents } from '@/features/events/upcoming';
import { routeMeta } from '@/lib/site';

// Cache Components requires at least one param. With nothing planned, this slug 404s.
const UNSCHEDULED_SLUG = '_';

export function generateStaticParams() {
  if (upcomingEvents.length === 0) return [{ slug: UNSCHEDULED_SLUG }];
  return upcomingEvents.map((event) => ({ slug: event.slug }));
}

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getUpcomingMeetup(slug);
  if (!event) return { title: 'Proximos meetups · SpaceXSI Villahermosa' };
  return {
    title: `${event.title} · SpaceXSI Villahermosa`,
    description: event.summary,
    ...routeMeta(`/eventos/proximos/${event.slug}`),
  };
}

export default function UpcomingMeetupPage({ params }: EventPageProps) {
  return (
    <Suspense fallback={null}>
      <UpcomingMeetupContent params={params} />
    </Suspense>
  );
}

async function UpcomingMeetupContent({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getUpcomingMeetup(slug);
  if (!event) notFound();

  return <EventDetail event={event} backHref="/eventos/proximos" backLabel="Proximos meetups" />;
}
