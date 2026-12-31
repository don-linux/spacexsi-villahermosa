import type { PastEvent } from '../types';
import coverLuma from './promo/cover-luma.png';

export const grokBotMeetupVillahermosaSeptiembre = {
  slug: 'grok-bot-meetup-villahermosa-2026-09',
  title: 'Grok Bot Villahermosa Meetup',
  date: 'jueves 3 de septiembre de 2026',
  city: 'Villahermosa',
  venue: 'LATI - Laboratorio de Arte, Tecnología e Innovación',
  summary:
    'Meetup presencial para desarrolladores, builders y entusiastas de IA que usan Cursor y Grok Bot. Un espacio para intercambiar flujos de trabajo, hablar de agentes y compartir lo que cada quien está construyendo.',
  lumaUrl: 'https://luma.com/cursor-9mh5',
  cover: {
    src: coverLuma,
    alt: 'Poster de Grok Bot Villahermosa Meetup, Thursday, September 3rd',
    quality: 90,
  },
  flyers: [
    {
      src: coverLuma,
      alt: 'Poster de Grok Bot Villahermosa Meetup, Thursday, September 3rd',
      title: 'Grok Bot Villahermosa Meetup',
      speaker: 'Fernando Diaz',
      quality: 90,
    },
  ],
  photos: [],
} satisfies PastEvent;
