'use client';

import React from 'react';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { languageIdOf } from '@/lib/languageAvailability';
import { pickForLearner } from '@/lib/translationFallback';
import { TranslationFallbackTag } from './TranslationFallbackTag';

type Row = { text?: string | null; translated_text?: string | null; target_language_id?: unknown };

/**
 * One translation line: in the learner's language, else in English with an
 * "in English" tag, else nothing at all (never a language they may not read).
 */
export const LearnerTranslation: React.FC<{
  translations: readonly Row[] | null | undefined;
  className?: string;
  /** Language of the translated content, when known. */
  contentLanguageId?: unknown;
  render?: (text: string) => React.ReactNode;
}> = ({ translations, className, contentLanguageId, render = (text) => text }) => {
  const { sourceLanguageId } = useLanguagePrefs();
  const rows = (translations ?? []).filter((t) => t.text || t.translated_text);
  const picked = pickForLearner(rows, (t) => t.target_language_id, sourceLanguageId, contentLanguageId ? languageIdOf(contentLanguageId) : null);
  if (!picked) return null;
  return (
    <p dir="auto" className={className}>
      {render(String(picked.row.text || picked.row.translated_text))}
      <TranslationFallbackTag show={picked.fallback} />
    </p>
  );
};
