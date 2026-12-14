import type { StaticImageData } from 'next/image';

export type PastEventCardData = {
  slug: string;
  title: string;
  date: string;
  city: string;
  venue: string;
  hasLuma: boolean;
  cover: { src: StaticImageData; quality?: number };
};

type EventCardSource = {
  slug: string;
  title: string;
  date: string;
  city: string;
  venue: string;
  lumaUrl?: string;
  cover: { src: StaticImageData; quality?: number };
};

export type Presentation = 'feature' | 'grid' | 'list';

export function toEventCard(event: EventCardSource): PastEventCardData {
  return {
    slug: event.slug,
    title: event.title,
    date: event.date,
    city: event.city,
    venue: event.venue,
    hasLuma: Boolean(event.lumaUrl),
    cover:
      event.cover.quality === undefined
        ? { src: event.cover.src }
        : { src: event.cover.src, quality: event.cover.quality },
  };
}

export function eventCardsClass(presentation: Presentation) {
  if (presentation === 'list') return 'mt-8 flex flex-col gap-3';
  if (presentation === 'feature') return 'mt-8';
  return 'mt-8 grid [grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))] gap-4';
}
