import Image from 'next/image';

import type { EventFlyer, EventImage } from '@/features/events/types';

import { EventGalleryLightbox, GalleryOpenButton } from './event-gallery-lightbox';

export function EventGallery({ flyers, photos }: { flyers: EventFlyer[]; photos: EventImage[] }) {
  const frames = [...flyers.map(galleryFrame), ...photos.map(galleryFrame)];

  return (
    <EventGalleryLightbox frames={frames}>
      <section className="mt-14">
        <h2 className="text-sm font-medium tracking-wide text-foreground/45 uppercase">Programa</h2>
        <ul className="mt-5 grid gap-8 sm:grid-cols-2">
          {flyers.map((flyer, index) => (
            <li key={flyer.speaker}>
              <figure>
                <GalleryOpenButton
                  index={index}
                  className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border-0 bg-black p-0"
                >
                  <Image
                    src={flyer.src}
                    alt={flyer.alt}
                    sizes="(min-width: 1168px) 33.5rem, (min-width: 768px) calc((100vw - 5rem) / 2), (min-width: 640px) calc((100vw - 4.5rem) / 2), calc(100vw - 2.5rem)"
                    quality={flyer.quality}
                    className="h-auto w-full"
                    style={{ width: '100%', height: 'auto' }}
                  />
                </GalleryOpenButton>
                <figcaption className="mt-3 text-sm">
                  <span className="block text-foreground">{flyer.title}</span>
                  {flyer.subtitle ? (
                    <span className="mt-0.5 block text-foreground/70">{flyer.subtitle}</span>
                  ) : null}
                  <span className="mt-0.5 block text-foreground/55">{flyer.speaker}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {photos.length > 0 ? (
        <section className="mt-14">
          <h2 className="text-sm font-medium tracking-wide text-foreground/45 uppercase">Fotos</h2>
          <div className="mt-5">
            <GalleryOpenButton
              index={flyers.length}
              className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border-0 bg-black p-0"
            >
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                sizes="(min-width: 768px) min(69rem, calc(100vw - 3rem)), calc(100vw - 2.5rem)"
                quality={photos[0].quality}
                className="object-cover"
              />
            </GalleryOpenButton>
            {photos.length > 1 ? (
              <ul className="mt-2 grid grid-cols-2 gap-2 min-[720px]:[grid-template-columns:repeat(auto-fill,minmax(11rem,1fr))]">
                {photos.slice(1).map((photo, index) => (
                  <li key={photo.src.src} className="min-w-0">
                    <GalleryOpenButton
                      index={flyers.length + index + 1}
                      className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl border-0 bg-black p-0"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1168px) 11.125rem, (min-width: 720px) 15rem, calc((100vw - 3rem) / 2)"
                        quality={photo.quality}
                        className="object-cover"
                      />
                    </GalleryOpenButton>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}
    </EventGalleryLightbox>
  );
}

function galleryFrame(image: EventImage): EventImage {
  if (image.quality === undefined) return { src: image.src, alt: image.alt };
  return { src: image.src, alt: image.alt, quality: image.quality };
}
