import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CurrentYear } from './current-year';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('CurrentYear in the browser', () => {
  it('shows the visitor browser year', () => {
    const mockedYear = new Date().getFullYear() + 1;

    vi.useFakeTimers();
    vi.setSystemTime(new Date(`${mockedYear}-06-15T12:00:00Z`));

    render(<CurrentYear />);

    expect(screen.getByText(String(new Date().getFullYear()))).toBeInTheDocument();
  });
});
