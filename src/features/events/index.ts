import { cafeCursorVillahermosa } from './2026-03-cafe-cursor-villahermosa/event';
import { cursorMeetupVillahermosaMayo } from './2026-05-cursor-meetup-villahermosa/event';
import { grokBotMeetupVillahermosaSeptiembre } from './2026-09-grok-bot-meetup-villahermosa/event';
import { grokBotMeetupVillahermosa } from './2026-10-grok-bot-meetup-villahermosa/event';
import { cursorMeetupVillahermosa } from './2026-11-cursor-meetup-villahermosa/event';
import { grokBotParaPadresVillahermosa } from './2026-11-grok-bot-para-padres-villahermosa/event';
import { hackatonNacionalVillahermosa } from './2026-11-hackaton-nacional-villahermosa/event';
import type { PastEvent } from './types';

/** Newest first. A new meetup is a folder plus one line here. */
export const pastEvents: readonly PastEvent[] = [
  grokBotParaPadresVillahermosa,
  hackatonNacionalVillahermosa,
  cursorMeetupVillahermosa,
  grokBotMeetupVillahermosa,
  grokBotMeetupVillahermosaSeptiembre,
  cursorMeetupVillahermosaMayo,
  cafeCursorVillahermosa,
];

const pastEventsBySlug = new Map(pastEvents.map((event) => [event.slug, event]));

export function getPastEvent(slug: string): PastEvent | undefined {
  return pastEventsBySlug.get(slug);
}
