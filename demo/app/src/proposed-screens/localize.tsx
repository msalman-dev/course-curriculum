// Proposed (ENG-01): support-language text kept apart from the course language.
//
// A screen may carry `localizations: { ar: { prompt: "…", note: "…" } }`. The base field stays the
// English guidance; the support text is a separate, reviewed string. In the preview the learner's
// support language (Arabic by default, or none) is resolved when the lesson is loaded: each
// localized field becomes the English text plus a separate block with its own lang and direction,
// instead of one "English · Arabic" string whose direction the browser has to guess.
// Target-language content (target text, audio, options, answers, patterns) is never localized.
import React from 'react';
import { RichText as AppRichText } from 'course-player-ui-original';
import { contentProps } from '@/lib/languages';
import type { PreviewScreenPayload } from './types';

/** Guidance fields that may have support-language text. Kept in step with tools/proposed_lc_extensions.ts. */
// Not `meaning`: a word's meaning is required content (an exercise may ask for it), so it stays in
// the base field and shows even with the support text off.
export const LOCALIZABLE_FIELDS = ['title', 'subtitle', 'context', 'situation', 'goal', 'prompt', 'secondary_text', 'note', 'explanation', 'intro'] as const;

export const SupportText: React.FC<{ text: string; lang: string }> = ({ text, lang }) => (
  <span {...contentProps(lang)} className="mt-1 block text-start text-[0.92em] font-normal leading-snug text-muted-foreground" style={{ unicodeBidi: 'isolate' }}>
    <AppRichText text={text} />
  </span>
);

/** English guidance followed by its support-language block. */
const Pair: React.FC<{ base: string | null | undefined; support: string; lang: string }> = ({ base, support, lang }) => (
  <>
    {base ? <AppRichText text={base} /> : null}
    <SupportText text={support} lang={lang} />
  </>
);

/** The screen with each localized guidance field resolved for `lang` (null: English only). */
export function localizeScreen<T extends PreviewScreenPayload>(screen: T, lang: string | null): T {
  const all = (screen as { localizations?: Record<string, Record<string, string>> }).localizations;
  if (!all) return screen;
  const { localizations: _drop, ...rest } = screen as T & { localizations?: unknown };
  const texts = lang ? all[lang] : undefined;
  if (!texts) return rest as T;
  const out: Record<string, unknown> = { ...rest };
  for (const field of LOCALIZABLE_FIELDS) {
    const support = texts[field];
    if (support) out[field] = <Pair base={out[field] as string | null | undefined} support={support} lang={lang as string} />;
  }
  return out as T;
}
