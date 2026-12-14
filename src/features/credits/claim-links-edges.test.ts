import { afterEach, describe, expect, it, vi } from 'vitest';

import { eventClaim, lumaEventUrl, toClaim } from './claim-links';

afterEach(() => {
  vi.unstubAllEnvs();
});

const REJECTED = [
  'data:text/html,hello',
  'blob:https://example.com/11111111-1111-1111-1111-111111111111',
  'file:///etc/passwd',
  'FILE:///etc/passwd',
  '//evil.example',
  'JAVASCRIPT:alert(1)',
  'FTP://example.com/file',
] as const;

function readStored(input: string) {
  const claim = toClaim(input);
  vi.stubEnv('CREDITS_CLAIM_URL', input);
  const event = eventClaim()?.url;
  vi.stubEnv('LUMA_EVENT_URL', input);

  return {
    claimUrl: claim?.url,
    qr: claim?.qrSvg,
    eventUrl: event,
    luma: lumaEventUrl(),
  };
}

function readClaim(read: () => ReturnType<typeof toClaim>): {
  value?: ReturnType<typeof toClaim>;
  thrown?: unknown;
} {
  try {
    return { value: read() };
  } catch (thrown) {
    return { thrown };
  }
}

describe('claim URLs the happy path does not cover', () => {
  it.each(REJECTED)('rejects %j', (value) => {
    expect(toClaim(value)).toBeNull();

    vi.stubEnv('CREDITS_CLAIM_URL', value);
    expect(eventClaim()).toBeNull();

    vi.stubEnv('LUMA_EVENT_URL', value);
    expect(lumaEventUrl()).toBeNull();
  });

  it.each([
    ['HTTPS://example.com/x', 'HTTPS://example.com/x'],
    ['HTTP://example.com/x', 'HTTP://example.com/x'],
    ['https://user:pass@example.com/x', 'https://user:pass@example.com/x'],
    ['\nhttps://example.com/x\n', 'https://example.com/x'],
    ['https://example.com/\nevil', 'https://example.com/\nevil'],
    [
      'https://example.com/x\r\nhttps://evil.test/y',
      'https://example.com/x\r\nhttps://evil.test/y',
    ],
  ] as const)('stores %j as %j', (input, stored) => {
    expect(readStored(input)).toEqual({
      claimUrl: stored,
      qr: expect.stringMatching(/^<svg /),
      eventUrl: stored,
      luma: stored,
    });
  });

  it('keeps a long https URL that still fits in a QR', () => {
    const url = `https://example.com/${'b'.repeat(1500)}`;

    expect(readStored(url)).toEqual({
      claimUrl: url,
      qr: expect.stringMatching(/^<svg /),
      eventUrl: url,
      luma: url,
    });
  });

  it('returns null for an https URL of 4020 characters, which does not fit in a QR', () => {
    // toClaim is null when the URL is http(s) but its QR cannot be drawn.
    const url = `https://example.com/${'a'.repeat(4000)}`;
    const claim = readClaim(() => toClaim(url));

    expect(claim.thrown).toBeUndefined();
    expect(claim.value).toBeNull();
  });

  it('returns null from eventClaim for that same oversized https URL', () => {
    const url = `https://example.com/${'a'.repeat(4000)}`;
    vi.stubEnv('CREDITS_CLAIM_URL', url);
    const claim = readClaim(() => eventClaim());

    expect(claim.thrown).toBeUndefined();
    expect(claim.value).toBeNull();
  });

  it('returns the oversized https URL from lumaEventUrl, which does not draw a QR', () => {
    const url = `https://example.com/${'a'.repeat(4000)}`;
    vi.stubEnv('LUMA_EVENT_URL', url);

    expect(lumaEventUrl()).toBe(url);
  });
});
