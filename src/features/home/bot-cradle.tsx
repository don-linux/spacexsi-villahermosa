import { GrokBotWordmark } from '@/components/ui/grok-bot-wordmark';

import { BotCradleStage } from './bot-cradle-stage';

/**
 * Newton's cradle for the homepage. The heading stays on the server so the wordmark
 * SVG is not part of the client bundle. Motion lives in `BotCradleStage`.
 */
export function BotCradle() {
  return (
    <BotCradleStage>
      <header className="mx-auto max-w-2xl text-center">
        <h2 id="grok-bot-home" className="page-title text-3xl text-foreground md:text-4xl">
          El hogar de los meetups de <GrokBotWordmark className="grok-home-wordmark" />
        </h2>
        <p className="mt-3 text-base text-pretty text-foreground/60 md:text-lg">
          Aprende las novedades de Grok Bot, en la comunidad de Villahermosa.
        </p>
      </header>
    </BotCradleStage>
  );
}
