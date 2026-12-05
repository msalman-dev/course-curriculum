'use client';

import { ReviewPlayer } from '@/components/learning/players/ReviewPlayer';
import { useTargetLanguage } from './useLearnData';

/** /learn/review[?deck=]: review all due tasks, or one deck's. */
export function ReviewView({ deckId }: { deckId?: string }) {
  const { code } = useTargetLanguage();
  const deck = deckId && /^[0-9a-f]{24}$/i.test(deckId) ? deckId : undefined;
  return <ReviewPlayer {...(deck ? { deckId: deck } : {})} lang={code} backHref={deck ? `/learn/decks/${deck}` : '/learn'} />;
}
