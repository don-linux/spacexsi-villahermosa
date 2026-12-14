import { describe, expect, it } from 'vitest';

import type { ToolSectionSlug } from './sections';
import { COMMUNITY_TEMPLATES, templatesForSection } from './templates';

const NOT_A_SECTION = [
  '',
  ' ',
  'plantillas-grok-bot ',
  'PLANTILLAS-GROK-BOT',
  '../plantillas-grok-bot',
  'epubot',
  '_',
  'a'.repeat(4000),
] as ToolSectionSlug[];

describe('templatesForSection', () => {
  it('returns only that section, with unique slugs, and a fresh array', () => {
    const found = templatesForSection('plantillas-grok-bot');
    const again = templatesForSection('plantillas-grok-bot');

    expect(found.length).toBeGreaterThan(0);
    expect(found.every((template) => template.section === 'plantillas-grok-bot')).toBe(true);
    expect(found.every((template) => COMMUNITY_TEMPLATES.includes(template))).toBe(true);
    expect(new Set(found.map((template) => template.slug)).size).toBe(found.length);
    expect(again).toEqual(found);
    expect(again).not.toBe(found);

    const size = found.length;
    found.pop();
    expect(templatesForSection('plantillas-grok-bot')).toHaveLength(size);
  });

  it('returns nothing for an empty, unknown, or path-like section', () => {
    for (const section of NOT_A_SECTION) {
      expect([section, templatesForSection(section)]).toEqual([section, []]);
    }
  });
});
