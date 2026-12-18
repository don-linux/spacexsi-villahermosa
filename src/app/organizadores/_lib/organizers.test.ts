import { describe, expect, it } from 'vitest';

import { organizerPortfolio, organizers } from './organizers';

describe('organizerPortfolio', () => {
  it('returns the published site', () => {
    expect(organizerPortfolio(organizers[0])).toBe('https://donlinux.dev');
  });

  it('hides a blank site', () => {
    expect(organizerPortfolio({ ...organizers[0], portfolio: '   ' })).toBeNull();
    expect(organizerPortfolio({ ...organizers[0], portfolio: undefined })).toBeNull();
  });
});
