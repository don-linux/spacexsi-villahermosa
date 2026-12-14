import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import type { PastEventCardData, Presentation } from './event-list';
import { LumaLogo } from './luma-logo';

function coverSizes(presentation: Presentation) {
  // Page is max-w-6xl with px-5 / md:px-6. The image sits inside a 1px border.
  // Column breaks sit 1rem past the grid threshold: 100vw includes a classic
  // scrollbar, and the cell is that much narrower.
  if (presentation === 'list') return '5rem';
  if (presentation === 'feature') {
    return '(min-width: 768px) calc((min(100vw, 72rem) - 3rem - 2px) / 2), calc(100vw - 2.5rem - 2px)';
  }
  return [
    '(min-width: 1152px) calc(16.5rem - 2px)',
    '(min-width: 1136px) calc((100vw - 6rem) / 4 - 2px)',
    '(min-width: 864px) calc((100vw - 5rem) / 3 - 2px)',
    '(min-width: 768px) calc((100vw - 4rem) / 2 - 2px)',
    '(min-width: 584px) calc((100vw - 3.5rem) / 2 - 2px)',
    'calc(100vw - 2.5rem - 2px)',
  ].join(', ');
}

function LumaMark({ compact }: { compact: boolean }) {
  return (
    <span
      className={cn(
        'absolute flex items-center rounded-md bg-black/80',
        compact ? 'top-1 right-1 h-4 px-1' : 'top-3 right-3 h-7 px-1.5',
      )}
    >
      <LumaLogo className={compact ? 'h-2.5 w-auto' : 'h-3.5 w-auto'} />
      <span className="sr-only">En Luma</span>
    </span>
  );
}

export function EventCard({
  event,
  presentation,
  hrefBase = '/eventos/pasados',
  preload = false,
}: {
  event: PastEventCardData;
  presentation: Presentation;
  hrefBase?: string;
  preload?: boolean;
}) {
  const href = `${hrefBase}/${event.slug}`;
  const list = presentation === 'list';
  const feature = presentation === 'feature';

  return (
    <Link
      href={href}
      className={cn(
        'border border-foreground/10 transition-colors hover:border-foreground/25',
        list
          ? 'flex flex-row items-center gap-4 rounded-2xl p-3'
          : feature
            ? 'grid overflow-hidden rounded-3xl md:grid-cols-2'
            : 'flex h-full flex-col overflow-hidden rounded-2xl',
      )}
    >
      <span
        className={cn(
          'relative bg-black',
          list ? 'size-20 shrink-0 overflow-hidden rounded-xl' : 'aspect-square',
        )}
      >
        <Image
          src={event.cover.src}
          alt=""
          fill
          sizes={coverSizes(presentation)}
          quality={event.cover.quality}
          className="object-contain"
          preload={preload}
        />
        {event.hasLuma ? <LumaMark compact={list} /> : null}
      </span>
      <span
        className={cn(
          list
            ? 'min-w-0 py-1'
            : feature
              ? 'flex flex-col justify-center gap-2 px-6 py-8 md:px-10 md:py-12'
              : 'flex flex-col gap-1.5 p-4',
        )}
      >
        <h2
          className={cn(
            feature
              ? 'page-title text-3xl md:text-4xl'
              : 'text-[15px] leading-snug font-medium text-balance',
          )}
        >
          {event.title}
        </h2>
        <span
          className={cn('block text-foreground/60', feature ? 'mt-2 text-base' : 'text-[13px]')}
        >
          {event.date}
        </span>
        <span className={cn('block text-foreground/60', feature ? 'text-base' : 'text-[13px]')}>
          {list ? event.city : event.venue}
        </span>
      </span>
    </Link>
  );
}
