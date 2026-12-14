/**
 * Homepage section for the Grok model. The official wordmark replaces the word "Grok"
 * in the heading, the same way the other homepage sections carry their names.
 * Package files: white ink for dark UI, black ink for light UI.
 */
export function GrokModel() {
  return (
    <section aria-labelledby="grok-model" className="px-5 pt-8 pb-28 md:px-6 md:pt-12">
      <header className="mx-auto max-w-2xl text-center">
        <h2 id="grok-model" className="page-title text-3xl text-foreground md:text-4xl">
          La Super Inteligencia en un solo modelo, eso es{' '}
          <span className="grok-model-wordmark">
            <img
              src="/brand/grok/wordmark-white.svg"
              alt="Grok"
              width={325}
              height={141}
              className="theme-dark-only"
            />
            <img
              src="/brand/grok/wordmark-black.svg"
              alt="Grok"
              width={325}
              height={141}
              className="theme-light-only"
            />
          </span>
        </h2>
        <p className="mt-3 text-base text-pretty text-foreground/60 md:text-lg">
          Contexto largo y herramientas, directamente desde los laboratorios de SpaceXSI hasta
          Villahermosa.
        </p>
      </header>
      <div aria-hidden className="grok-model-mark mx-auto mt-10 md:mt-14">
        <img
          src="/brand/grok/mark-white.svg"
          alt=""
          width={145}
          height={141}
          className="theme-dark-only"
        />
        <img
          src="/brand/grok/mark-black.svg"
          alt=""
          width={145}
          height={141}
          className="theme-light-only"
        />
      </div>
    </section>
  );
}
