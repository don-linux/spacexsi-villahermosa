/**
 * @vitest-environment node
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { CURRENT_YEAR_FALLBACK, CurrentYear } from './current-year';

describe('CurrentYear server markup', () => {
  it('keeps the static fallback in server markup', () => {
    const html = renderToStaticMarkup(<CurrentYear />);

    expect(html).toContain(`>${CURRENT_YEAR_FALLBACK}<`);
    expect(html).toContain('new Date().getFullYear()');
  });
});
