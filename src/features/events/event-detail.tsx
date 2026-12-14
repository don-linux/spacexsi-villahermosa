import Link from 'next/link';

import { EventGallery } from './event-gallery';
import { LumaTicket } from './luma-ticket';
import type { PastEvent, UpcomingMeetup } from './types';

const noPhotos: PastEvent['photos'] = [];

export function EventDetail({
  event,
  backHref,
  backLabel,
}: {
  event: PastEvent | UpcomingMeetup;
  backHref: string;
  backLabel: string;
}) {
  const photos = 'photos' in event ? event.photos : noPhotos;

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-6 md:py-16">
      <Link
        href={backHref}
        className="text-sm text-foreground/55 transition-colors hover:text-foreground"
      >
        {backLabel}
      </Link>
      <h1 className="page-title mt-4 text-4xl md:text-5xl">{event.title}</h1>
      <p className="mt-4 text-base text-foreground/70">{event.date}</p>
      <p className="mt-1 text-base text-foreground/70">{event.venue}</p>
      <p className="mt-4 max-w-2xl text-foreground/60">{event.summary}</p>
      {event.lumaUrl ? (
        <div className="mt-10">
          <LumaTicket href={event.lumaUrl} image={event.cover} />
        </div>
      ) : null}
      <EventGallery flyers={event.flyers} photos={photos} />
    </div>
  );
}
