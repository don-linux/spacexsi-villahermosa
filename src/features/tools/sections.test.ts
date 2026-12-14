import { describe, expect, it } from 'vitest';

import {
  getToolSection,
  templateCountLabel,
  TOOL_SECTIONS,
  type ToolSectionSlug,
} from './sections';

const NOT_A_SECTION = [
  '',
  ' ',
  'plantillas-grok-bot ',
  'Plantillas-grok-bot',
  '../plantillas-grok-bot',
  'epubot',
  '_',
  'a'.repeat(4000),
] as ToolSectionSlug[];

describe('getToolSection', () => {
  it('has unique slugs and returns the section only for an exact match', () => {
    const slugs = TOOL_SECTIONS.map((section) => section.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getToolSection('plantillas-grok-bot')).toBe(TOOL_SECTIONS[0]);
  });

  it('misses an empty, cased, path-like, or unknown slug', () => {
    for (const slug of NOT_A_SECTION) {
      expect([slug, getToolSection(slug)]).toEqual([slug, undefined]);
    }
  });
});

describe('templateCountLabel', () => {
  it.each([
    [0, '0 plantillas'],
    [1, '1 plantilla'],
    [2, '2 plantillas'],
    [99, '99 plantillas'],
    [1.5, '1.5 plantillas'],
    [-1, '-1 plantillas'],
    [Number.NaN, 'NaN plantillas'],
  ] as const)('labels %j as %j', (count, label) => {
    expect(templateCountLabel(count)).toBe(label);
  });
});
