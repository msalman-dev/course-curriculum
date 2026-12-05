// Card types a learner can add a word or a sentence with (backend deck-card-type slugs).
// Their names and descriptions live under `vocabulary.cardTypes.<slug>`.

export const WORD_CARD_TYPES = ['vocab_word_translate', 'word_pronounce'] as const;
export const SENTENCE_CARD_TYPES = ['vocab_sentence_translate', 'sentence_pronounce'] as const;

export type WordCardType = (typeof WORD_CARD_TYPES)[number];
export type SentenceCardType = (typeof SENTENCE_CARD_TYPES)[number];
export type CardType = WordCardType | SentenceCardType;

const ALL: readonly string[] = [...WORD_CARD_TYPES, ...SENTENCE_CARD_TYPES];
export const isCardType = (slug: unknown): slug is CardType => typeof slug === 'string' && ALL.includes(slug);

/** The slugs of a set of review cards (populated `deck_card_type_id`), limited to `allowed`. */
export function slugsOfCards<T extends CardType>(cards: readonly { deck_card_type_id?: { slug?: string } | string | null }[] | undefined, allowed: readonly T[]): T[] {
  const slugs = (cards ?? []).map((c) => (typeof c.deck_card_type_id === 'object' ? c.deck_card_type_id?.slug : undefined));
  return allowed.filter((s) => slugs.includes(s));
}

/** What adding one card per type did: each type is added, already there, or failed. */
export interface AddCardsOutcome<T extends string> {
  added: T[];
  existing: T[];
  failed: T[];
  /** The first added card's id, when the API returned one. */
  firstCardId?: string;
}

/**
 * Adds one review card per type. A failure doesn't stop the other types (one missing card type must not
 * hide the cards that were added); the caller reports all three groups.
 */
export async function addCards<T extends string>(slugs: readonly T[], add: (slug: T) => Promise<{ success?: boolean; data?: any }>): Promise<AddCardsOutcome<T>> {
  const out: AddCardsOutcome<T> = { added: [], existing: [], failed: [] };
  for (const slug of slugs) {
    try {
      const r = await add(slug);
      if (r.success) {
        out.added.push(slug);
        out.firstCardId ??= r.data?.card?._id || r.data?._id;
      } else out.failed.push(slug);
    } catch (err) {
      if (isAlreadyInReview(err)) out.existing.push(slug);
      else out.failed.push(slug);
    }
  }
  return out;
}

/** "Already in review" errors from the add endpoints. */
export const isAlreadyInReview = (err: unknown) =>
  String((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? '')
    .toLowerCase()
    .includes('already');
