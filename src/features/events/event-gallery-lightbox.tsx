'use client';

import Image from 'next/image';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';

import type { EventImage } from '@/features/events/types';

const GalleryActions = createContext<((index: number) => void) | null>(null);

export function EventGalleryLightbox({
  frames,
  children,
}: {
  frames: EventImage[];
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const total = frames.length;
  const isOpen = active !== null;
  const frame = active === null ? null : (frames[active] ?? null);
  const open = (index: number) => setActive(index);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setActive(null);
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen || dialog.open) return;
    dialog.showModal();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActive((current) => shift(current, 1, total));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActive((current) => shift(current, -1, total));
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, total]);

  const close = () => dialogRef.current?.close();

  return (
    <GalleryActions.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="media-dialog"
        aria-label="Galeria del meetup"
        onClick={onBackdropClick}
      >
        {frame && active !== null ? (
          <div className="rounded-2xl bg-[#0a0a0a] p-3 text-white sm:p-4">
            <div className="relative h-[min(72dvh,860px)]">
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(min-width: 640px) min(70rem, calc(100vw - 3.5rem)), calc(100vw - 3rem)"
                quality={frame.quality}
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2">
                <GalleryControl onClick={() => setActive((current) => shift(current, -1, total))}>
                  Anterior
                </GalleryControl>
                <GalleryControl onClick={() => setActive((current) => shift(current, 1, total))}>
                  Siguiente
                </GalleryControl>
              </div>
              <p className="text-sm text-white/70">
                {active + 1} de {total}
              </p>
              <GalleryControl onClick={close}>Cerrar</GalleryControl>
            </div>
          </div>
        ) : null}
      </dialog>
    </GalleryActions.Provider>
  );
}

export function GalleryOpenButton({
  index,
  className,
  children,
}: {
  index: number;
  className: string;
  children: ReactNode;
}) {
  const open = useContext(GalleryActions);
  return (
    <button type="button" onClick={() => open?.(index)} className={className}>
      {children}
    </button>
  );
}

function GalleryControl({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-11 rounded-full bg-white/10 px-4 text-sm text-white transition-colors hover:bg-white/20"
    >
      {children}
    </button>
  );
}

function shift(current: number | null, delta: number, total: number) {
  if (current === null || total === 0) return current;
  return (current + delta + total) % total;
}

function onBackdropClick(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close();
}
