import type { StaticImageData } from 'next/image';
import { describe, expect, it } from 'vitest';

import { eventCardsClass, toEventCard, type Presentation } from './event-list';
import { pastEvents } from './index';

const src = {
  src: '/covers/probe.png',
  height: 9,
  width: 16,
} satisfies StaticImageData;

type CardSource = Parameters<typeof toEventCard>[0];

function cardSource(overrides: Partial<CardSource> = {}): CardSource {
  return {
    slug: 'probe',
    title: 'Probe',
    date: 'hoy',
    city: 'Villahermosa',
    venue: 'Aqui',
    cover: { src },
    ...overrides,
  };
}

describe('toEventCard', () => {
  it('omits quality when the cover does not have one', () => {
    const event = cardSource();
    const card = toEventCard(event);

    expect(card.cover).toEqual({ src });
    expect(card.cover).not.toBe(event.cover);
    expect(toEventCard(cardSource({ cover: { src, quality: undefined } })).cover).toEqual({
      src,
    });
  });

  it('keeps a quality that is present, including zero', () => {
    expect(toEventCard(cardSource({ cover: { src, quality: 90 } })).cover).toEqual({
      src,
      quality: 90,
    });
    expect(toEventCard(cardSource({ cover: { src, quality: 0 } })).cover).toEqual({
      src,
      quality: 0,
    });
  });

  it('copies empty, huge, and path-like fields as they are', () => {
    const slug = `../pasados/${'a'.repeat(4000)}`;
    const card = toEventCard(cardSource({ slug, title: '', date: ' ', city: '', venue: '  \n' }));

    expect(card).toMatchObject({
      slug,
      title: '',
      date: ' ',
      city: '',
      venue: '  \n',
      hasLuma: false,
    });
    expect(card.cover).toEqual({ src });
  });

  it.each([
    [undefined, false],
    ['', false],
    ['javascript:alert(1)', true],
    ['ftp://example.com/file', true],
    ['//evil.example', true],
    ['not a url', true],
    ['   ', true],
    ['false', true],
    ['0', true],
  ] as const)('hasLuma for %j is %s', (lumaUrl, hasLuma) => {
    expect(toEventCard(cardSource({ lumaUrl })).hasLuma).toBe(hasLuma);
  });

  it('projects each live past event without inventing or dropping quality', () => {
    expect(pastEvents.length).toBeGreaterThan(0);

    for (const event of pastEvents) {
      const card = toEventCard(event);

      expect(card.slug).toBe(event.slug);
      expect(card.hasLuma).toBe(Boolean(event.lumaUrl));
      expect(card.cover).toEqual(
        event.cover.quality === undefined
          ? { src: event.cover.src }
          : { src: event.cover.src, quality: event.cover.quality },
      );
    }
  });
});

describe('eventCardsClass', () => {
  it('keeps the list, feature, and grid class strings', () => {
    expect(eventCardsClass('list')).toBe('mt-8 flex flex-col gap-3');
    expect(eventCardsClass('feature')).toBe('mt-8');
    expect(eventCardsClass('grid')).toBe(
      'mt-8 grid [grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))] gap-4',
    );
  });

  it('does not treat a lookalike presentation as list or feature', () => {
    const grid = eventCardsClass('grid');

    for (const presentation of ['', 'LIST', 'Feature', 'feature ', 'grid ']) {
      expect(eventCardsClass(presentation as unknown as Presentation)).toBe(grid);
    }
  });
});
