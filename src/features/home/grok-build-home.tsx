import { GrokBuildStage } from './grok-build-stage';

/**
 * Homepage section for Grok Build meetups. The wordmark sits in the heading, like the Grok Bot
 * cradle. The official header clip loops on its own while the section is on screen.
 */
export function GrokBuildHome() {
  return (
    <GrokBuildStage>
      <header className="mx-auto max-w-2xl text-center">
        <h2 id="grok-build-home" className="page-title text-3xl text-foreground md:text-4xl">
          Le prestamos el teclado a{' '}
          <span className="grok-build-home-wordmark">
            <img
              src="/brand/grok-build/wordmark-white.svg"
              alt="Grok Build"
              width={868}
              height={141}
              className="theme-dark-only"
            />
            <img
              src="/brand/grok-build/wordmark-black.svg"
              alt="Grok Build"
              width={868}
              height={141}
              className="theme-light-only"
            />
          </span>
        </h2>
        <p className="mt-3 text-base text-pretty text-foreground/60 md:text-lg">
          En Villahermosa, los meetups son espacios abiertos para que tus agentes hagan realidad tus
          ideas junto con la comunidad.
        </p>
      </header>
    </GrokBuildStage>
  );
}
