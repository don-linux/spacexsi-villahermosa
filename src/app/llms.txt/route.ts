import { pastEvents } from '@/features/events';
import { upcomingEvents } from '@/features/events/upcoming';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

function link(label: string, path: string, detail: string) {
  return `- [${label}](${absoluteUrl(path)}): ${detail}`;
}

function eventDetail(event: { date: string; city: string; venue: string; summary: string }) {
  return `${event.date}. ${event.city}, ${event.venue}. ${event.summary}`;
}

export function GET() {
  const upcomingIndex =
    upcomingEvents.length === 0
      ? 'Lo que sigue de SpaceXSI en Villahermosa. Por el momento no hay eventos planeados.'
      : 'Lo que sigue de SpaceXSI en Villahermosa.';

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    'Comunidad en Villahermosa, Tabasco. En la portada: «La Super Inteligencia en Villahermosa, está aquí».',
    '',
    '## Páginas',
    '',
    link('Inicio', '/', 'Portada de la comunidad SpaceXSI en Villahermosa, Tabasco.'),
    link(
      'Código de conducta',
      '/codigo-de-conducta',
      'Normas de la comunidad SpaceXSI para una participación libre de acoso.',
    ),
    link(
      'Organizadores',
      '/organizadores',
      'Quien organiza los meetups de SpaceXSI en Villahermosa.',
    ),
    link('Créditos', '/creditos', 'Canjea los créditos del meetup de Grok en Villahermosa.'),
    link(
      'Herramientas',
      '/herramientas',
      'Herramientas creadas por la comunidad para la comunidad.',
    ),
    link(
      'Plantillas de Grok Bot',
      '/herramientas/plantillas-grok-bot',
      'Bots listos para agregar, hechos por la comunidad.',
    ),
    link(
      'Eventos pasados',
      '/eventos/pasados',
      'Fotos y programa de los meetups de SpaceXSI en Villahermosa.',
    ),
    link('Próximos meetups', '/eventos/proximos', upcomingIndex),
    '',
    '## Eventos pasados',
    '',
    ...pastEvents.map((event) =>
      link(event.title, `/eventos/pasados/${event.slug}`, eventDetail(event)),
    ),
  ];

  if (upcomingEvents.length > 0) {
    lines.push(
      '',
      '## Próximos meetups',
      '',
      ...upcomingEvents.map((event) =>
        link(event.title, `/eventos/proximos/${event.slug}`, eventDetail(event)),
      ),
    );
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
