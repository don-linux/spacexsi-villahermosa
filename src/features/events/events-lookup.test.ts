import { describe, expect, it } from 'vitest';

import { getPastEvent, pastEvents } from './index';
import { getUpcomingMeetup, upcomingEvents } from './upcoming';

function slugsOf(events: readonly { slug: string }[]) {
  return events.map((event) => event.slug);
}

/** Vite serves the imported asset as a string; Next types it as StaticImageData. */
function imagePath(src: { src: string } | string) {
  return typeof src === 'string' ? src : src.src;
}

describe('event catalogs', () => {
  it('keeps past and upcoming slugs unique, disjoint, and free of the proximos placeholder', () => {
    const past = slugsOf(pastEvents);
    const upcoming = slugsOf(upcomingEvents);

    expect(new Set(past).size).toBe(past.length);
    expect(new Set(past.map((slug) => slug.toLowerCase())).size).toBe(past.length);
    expect(new Set(upcoming).size).toBe(upcoming.length);
    expect(past).not.toContain('_');
    expect(upcoming).not.toContain('_');

    expect(past.filter((slug) => upcoming.includes(slug))).toEqual([]);
    for (const slug of past) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
    for (const slug of upcoming) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it('uses photos[0] as the wide mosaic only when that past event has photos', () => {
    expect(pastEvents.length).toBeGreaterThan(0);

    for (const listed of pastEvents.filter((event) => event.photos.length === 0)) {
      const event = getPastEvent(listed.slug);

      expect(event).toBe(listed);
      expect(event?.photos).toEqual([]);
      expect(event?.photos[0]).toBeUndefined();
    }

    for (const listed of pastEvents.filter((event) => event.photos.length > 0)) {
      const event = getPastEvent(listed.slug);
      const photos = event?.photos ?? [];

      expect(event).toBe(listed);
      expect(photos.length).toBeGreaterThan(0);
      expect(imagePath(photos[0].src).length).toBeGreaterThan(0);
      expect(photos[0].alt.trim().length).toBeGreaterThan(0);
      expect(photos.slice(1)).toHaveLength(photos.length - 1);
    }
  });
});

describe('getPastEvent and getUpcomingMeetup', () => {
  it('returns the past event for its exact slug and never an upcoming one', () => {
    expect(pastEvents.length).toBeGreaterThan(0);

    for (const event of pastEvents) {
      expect(getPastEvent(event.slug)).toBe(event);
      expect(getUpcomingMeetup(event.slug)).toBeUndefined();
    }
    for (const event of upcomingEvents) {
      expect(getUpcomingMeetup(event.slug)).toBe(event);
      expect(getPastEvent(event.slug)).toBeUndefined();
    }
  });

  it('misses empty, huge, duplicated, path-like, and wrong-list slugs', () => {
    const slug = pastEvents[0]?.slug ?? '';
    expect(slug).not.toBe('');

    const spaced = slug.replaceAll('-', ' ');
    const attacks = [
      '',
      ' ',
      '\n',
      '_',
      ` ${slug}`,
      `${slug} `,
      `${slug}\n`,
      spaced,
      `../${slug}`,
      `${slug}/..`,
      `/eventos/pasados/${slug}`,
      '/eventos/proximos/_',
      `${slug}/`,
      `${slug}${slug}`,
      `${slug},${slug}`,
      'plantillas-grok-bot',
      'epubot',
      'https://luma.com/spacexai-chzd',
      'null',
      'undefined',
      '%2e%2e/%2e%2e/',
      'a'.repeat(8000),
    ];
    if (slug.toUpperCase() !== slug) attacks.push(slug.toUpperCase());
    expect(spaced).not.toBe(slug);

    for (const attack of attacks) {
      expect([attack, getPastEvent(attack)]).toEqual([attack, undefined]);
      expect([attack, getUpcomingMeetup(attack)]).toEqual([attack, undefined]);
    }
  });
});
