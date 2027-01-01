/**
 * @vitest-environment node
 */
import { readFileSync } from 'node:fs';

import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { CurrentYear } from './current-year';

describe('CurrentYear server markup', () => {
  it('leaves the year empty in static HTML and fills it from the browser date', () => {
    const html = renderToStaticMarkup(<CurrentYear />);

    expect(html).toMatch(/<span[^>]*><\/span>/);
    expect(html).toContain('new Date().getFullYear()');
    expect(html).not.toMatch(/>\d{4}</);
  });

  it('has no hardcoded year in the current-year source', () => {
    const source = readFileSync(new URL('./current-year.tsx', import.meta.url), 'utf8');

    expect(source).not.toMatch(/\b(?:19|20)\d{2}\b/);
  });
});
