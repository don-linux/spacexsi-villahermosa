import type { PastEvent } from '../types';
import coverLuma from './promo/cover-luma.png';

export const cafeCursorVillahermosa = {
  slug: 'cafe-cursor-villahermosa-2026-03',
  title: 'Café Cursor Villahermosa',
  date: 'sábado 28 de marzo de 2026',
  city: 'Villahermosa',
  venue: 'Villahermosa, Tabasco',
  summary:
    'Encuentro gratuito y abierto para construir, aprender y conectar, con café y vibecoding. No es una charla ni un taller formal.',
  lumaUrl: 'https://luma.com/8wmuxppn',
  cover: {
    src: coverLuma,
    alt: 'Poster de Café Cursor Villahermosa',
    quality: 90,
  },
  flyers: [
    {
      src: coverLuma,
      alt: 'Poster de Café Cursor Villahermosa',
      title: 'Café Cursor Villahermosa',
      speaker: 'Fernando Diaz',
      quality: 90,
    },
  ],
  photos: [],
} satisfies PastEvent;
