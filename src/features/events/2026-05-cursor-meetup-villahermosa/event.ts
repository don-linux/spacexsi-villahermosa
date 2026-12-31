import type { PastEvent } from '../types';
import coverLuma from './promo/cover-luma.png';

export const cursorMeetupVillahermosaMayo = {
  slug: 'cursor-meetup-villahermosa-2026-05',
  title: 'Cursor Meetup Villahermosa - Mayo',
  date: 'sábado 30 de mayo de 2026',
  city: 'Villahermosa',
  venue: 'Museo Regional La Cacaotera',
  summary:
    'Primer Cursor Meetup de mayo en el Museo Regional La Cacaotera. Desarrolladores y creadores que usan Cursor se reúnen para compartir experiencias, aprender unos de otros y explorar la herramienta.',
  lumaUrl: 'https://luma.com/g3uj926l',
  cover: {
    src: coverLuma,
    alt: 'Poster de Cursor Villahermosa',
    quality: 90,
  },
  flyers: [
    {
      src: coverLuma,
      alt: 'Poster de Cursor Villahermosa',
      title: 'Cursor Meetup Villahermosa - Mayo',
      speaker: 'Fernando Diaz',
      quality: 90,
    },
  ],
  photos: [],
} satisfies PastEvent;
