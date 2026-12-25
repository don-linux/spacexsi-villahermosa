'use client';

import Link from 'next/link';
import { useState } from 'react';

import { GrokBotMark } from '@/components/ui/grok-bot-mark';
import type { CommunityTemplate } from '@/features/tools/templates';

import { ListingViewToggle, type ListingView } from './listing-view';
import { TemplateCard } from './template-card';

export function TemplateBrowser({
  title,
  description,
  templates,
}: {
  title: string;
  description: string;
  templates: CommunityTemplate[];
}) {
  const [view, setView] = useState<ListingView>('grid');

  return (
    <section>
      <Link
        href="/herramientas"
        data-bot-wave-clear
        className="text-sm text-foreground/55 transition-colors hover:text-foreground"
      >
        Herramientas de la comunidad
      </Link>
      <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <header data-bot-wave-clear>
          <div className="flex items-center gap-4">
            <GrokBotMark id="01" className="size-12 md:size-14" />
            <h1 className="page-title min-w-0 text-4xl md:text-5xl">{title}</h1>
          </div>
          <p className="mt-3 max-w-xl text-foreground/60">{description}</p>
        </header>
        <div className="w-fit" data-bot-wave-clear>
          <ListingViewToggle view={view} onView={setView} />
        </div>
      </div>

      {templates.length === 0 ? (
        <p className="mt-10 w-fit text-foreground/60" data-bot-wave-clear>
          Aun no hay plantillas.
        </p>
      ) : (
        <ul
          className={
            view === 'list' ? 'mt-8 flex flex-col gap-3' : 'mt-8 grid gap-4 lg:grid-cols-2'
          }
        >
          {templates.map((template) => (
            <li key={template.slug} className="min-w-0">
              <TemplateCard template={template} presentation={view} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
