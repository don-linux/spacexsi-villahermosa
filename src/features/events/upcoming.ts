import type { UpcomingMeetup } from './types';

/** Planned events, soonest first. Empty until the next one is scheduled. */
export const upcomingEvents: readonly UpcomingMeetup[] = [];

export function getUpcomingMeetup(slug: string): UpcomingMeetup | undefined {
  return upcomingEvents.find((event) => event.slug === slug);
}
