const MARKS = {
  '01': '/brand/grok-bot/color/01.svg',
  '06': '/brand/grok-bot/color/06.svg',
  '07': '/brand/grok-bot/color/07.svg',
  '08': '/brand/grok-bot/color/08.svg',
  '09': '/brand/grok-bot/color/09.svg',
  '10': '/brand/grok-bot/color/10.svg',
  '11': '/brand/grok-bot/color/11.svg',
  '12': '/brand/grok-bot/color/12.svg',
} as const;

export type GrokBotMarkId = keyof typeof MARKS;

/** Silhouettes that are not the circle already used on the template QR. */
export const GROK_BOT_SILHOUETTE_MARKS = [
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
] as const satisfies readonly GrokBotMarkId[];

const LIGHT_CIRCLE_MARK = '/brand/grok-bot/bw/01.svg';

/** Official color Grok Bot sticker. Decorative: the surrounding copy names the section. */
export function GrokBotMark({ id, className }: { id: GrokBotMarkId; className?: string }) {
  const classes = className ? `shrink-0 object-contain ${className}` : 'shrink-0 object-contain';

  if (id === '01') {
    return (
      <>
        <img
          src={MARKS['01']}
          alt=""
          width={126}
          height={126}
          draggable={false}
          className={`theme-dark-only ${classes}`}
        />
        {/* Official 01 is white, so the light page uses the black-face mark. */}
        <img
          src={LIGHT_CIRCLE_MARK}
          alt=""
          width={126}
          height={126}
          draggable={false}
          className={`theme-light-only ${classes}`}
        />
      </>
    );
  }

  return (
    <img src={MARKS[id]} alt="" width={126} height={126} draggable={false} className={classes} />
  );
}
