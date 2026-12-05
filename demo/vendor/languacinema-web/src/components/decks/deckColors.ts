/**
 * A deck's own colour, used only as a small accent (swatch, stripe), never for text.
 * The values are the ones the server accepts (decks.validators.ts); `cyan` is kept for decks
 * created before it was dropped.
 */
export const DECK_COLORS = ['purple', 'blue', 'green', 'yellow', 'orange', 'red', 'pink', 'gray', 'black'] as const;
export type DeckColor = (typeof DECK_COLORS)[number];

const SWATCH: Record<string, string> = {
  purple: 'bg-violet-500',
  blue: 'bg-blue-500',
  green: 'bg-emerald-500',
  yellow: 'bg-amber-400',
  orange: 'bg-orange-500',
  red: 'bg-rose-500',
  pink: 'bg-pink-500',
  gray: 'bg-zinc-400',
  black: 'bg-zinc-800 dark:bg-zinc-300',
  cyan: 'bg-cyan-500',
};

export const deckSwatch = (color?: string | null) => SWATCH[color ?? ''] ?? SWATCH.purple!;

export const isDeckColor = (color: unknown): color is DeckColor => DECK_COLORS.includes(color as DeckColor);
