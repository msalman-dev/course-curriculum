/** Shapes of the deck study endpoints (server/src/modules/decks/deck-study.service.ts). */

export type StudyFilter = 'due' | 'pastDue' | 'caughtUp' | 'learned' | 'new' | 'all';
export type StudyMode = 'translate' | 'pronounce' | 'reorder' | 'recognize';
export type StudyKind = 'word' | 'sentence' | 'cue' | 'exercise' | 'custom';

export interface StudyCard {
  _id: string;
  card_type: string;
  kind: StudyKind;
  mode: StudyMode;
  review_count: number;
  review_after: string | null;
  is_learned: boolean;
  /** The answer, in the deck's language. */
  target: string;
  /** The learner's translation (or English), a custom card's front, or null. */
  prompt: string | null;
  prompt_fallback: boolean;
  prompt_language: 'native' | 'english' | 'unknown';
  word_id: string | null;
  sentence_id: string | null;
  word: { gender: string | null; plural: string | null; word_type: string | null } | null;
  cue: { start: number; end: number; target_model: string; media_url: string | null; youtube_id: string | null } | null;
  extra_words: string[];
}

export interface StudyDeck {
  _id: string;
  name: string;
  color: string | null;
  language: { _id: string; abbreviation: string; name: string } | null;
}

export interface StudySession {
  deck: StudyDeck;
  filter: StudyFilter;
  cards: StudyCard[];
  total_matching: number;
}

export interface DeckPreview {
  deck: StudyDeck;
  cards: Pick<StudyCard, '_id' | 'kind' | 'target' | 'prompt' | 'prompt_language'>[];
  total: number;
}

/** Card-level progress per deck (GET /decks/progress). */
export interface DeckProgress {
  totalCards: number;
  newCards: number;
  pastDue: number;
  caughtUp: number;
  learned: number;
  progressPercent: number;
}
