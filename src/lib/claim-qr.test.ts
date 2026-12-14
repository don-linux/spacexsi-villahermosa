import { describe, expect, it } from 'vitest';

import { templateQrSvg } from './claim-qr';

describe('templateQrSvg cache', () => {
  it('returns the same card and SVG string for the same URL', () => {
    const url = 'https://example.com/template-cache-same';
    const first = templateQrSvg(url);
    const second = templateQrSvg(url);

    expect(first?.svg).toMatch(/^<svg /);
    expect(second).toBe(first);
    expect(second?.svg).toBe(first?.svg);
  });

  it('does not reuse a card for a different URL', () => {
    const firstUrl = 'https://example.com/template-cache-a';
    const secondUrl = 'https://example.com/template-cache-b';
    const first = templateQrSvg(firstUrl);
    const second = templateQrSvg(secondUrl);

    expect(templateQrSvg(firstUrl)).toBe(first);
    expect(second).not.toBe(first);
    expect(second?.svg).not.toBe(first?.svg);
    expect(templateQrSvg(secondUrl)).toBe(second);
  });

  it('does not reuse the cache entry when only the raw string differs', () => {
    const url = 'https://example.com/template-cache-trim';
    const first = templateQrSvg(url);
    const padded = templateQrSvg(`${url} `);

    expect(padded).not.toBe(first);
    expect(padded?.svg).toBe(first?.svg);
    expect(templateQrSvg(url)).toBe(first);
  });

  it('does not hand a cached card back for a non-http URL', () => {
    const url = 'https://example.com/template-cache-http';
    const card = templateQrSvg(url);

    expect(card).not.toBeNull();
    expect(templateQrSvg('data:text/html,hello')).toBeNull();
    expect(templateQrSvg('blob:https://example.com/uuid')).toBeNull();
    expect(templateQrSvg('file:///etc/passwd')).toBeNull();
    expect(templateQrSvg('//evil.example')).toBeNull();
    expect(templateQrSvg(url)).toBe(card);
  });
});
