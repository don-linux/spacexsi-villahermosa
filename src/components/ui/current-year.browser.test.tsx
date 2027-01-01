import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CurrentYear } from './current-year';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('CurrentYear in the browser', () => {
  it('shows the visitor browser year', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2028-06-15T12:00:00Z'));

    render(<CurrentYear />);

    expect(screen.getByText('2028')).toBeInTheDocument();
  });
});
