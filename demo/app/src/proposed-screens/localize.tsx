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
export const LOCALIZABLE_FIELDS = ['title', 'subtitle', 'context', 'situation', 'goal', 'prompt', 'secondary_text', 'note', 'explanation', 'intro', 'instruction', 'label'] as const;

/**
 * Proposed (LX Design Audit v1): parts of the new structures carry their own localizations, for the
 * same guidance fields plus `label` (a scene's, a fact's or a contrast row's label). They are listed
 * by where they live; `meaning` and every target-language text stay unlocalized (required content).
 */
const NESTED: Record<string, string[]> = { scenes: ['facts'], models: ['facts', 'contrast'], contrast: [], facts: [], dividers: [] };
// `label` is also a top-level field now; listed once, or a label would be wrapped twice.
const NESTED_FIELDS: readonly string[] = [...new Set<string>([...LOCALIZABLE_FIELDS, 'label'])];
/**
 * Contrast rows may also carry an optional support-language `meaning` (A1-C01 review, 29 Nov 2026:
 * "I'm Mia, not Nora." → أنا ميا، ولست نورا.). It has no base field: shown only with support text on.
 */
const FIELDS_OF: Record<string, readonly string[]> = { contrast: [...NESTED_FIELDS, 'meaning'] };
for (const f of LOCALIZABLE_FIELDS) if (LOCALIZABLE_FIELDS.indexOf(f) !== LOCALIZABLE_FIELDS.lastIndexOf(f)) throw new Error(`localizable field listed twice: ${f}`);

/**
 * A guidance field. Typed as the authored string; after localizeScreen it may be an element (English
 * plus a support-language block), which the preview's RichText shim renders, as for every other
 * localized field.
 */
export type LocalizedField = string;

// A run of English inside right-to-left support text ("كلها ردود على How are you? وفي …"): it starts
// and ends with a letter (or ends with ? or !), so a sentence-final full stop stays with the Arabic.
const LATIN_RUN = /[A-Za-z][A-Za-z0-9’'\s,.?!-]*[A-Za-z0-9?!]|[A-Za-z]/g;

/** Text with each English run in its own <bdi>, so its punctuation stays with it in RTL text. */
function isolateLatin(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LATIN_RUN)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    out.push(<bdi key={m.index} dir="ltr">{m[0]}</bdi>);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export const SupportText: React.FC<{ text: string; lang: string }> = ({ text, lang }) => {
  const props = contentProps(lang);
  // Bold markers need the app's RichText; support text has none today, so isolate English runs instead.
  const rtl = (props as { dir?: string }).dir === 'rtl' && !text.includes('**');
  return (
    <span {...props} className="mt-1 block text-start text-[0.92em] font-normal leading-snug text-muted-foreground" style={{ unicodeBidi: 'isolate' }}>
      {rtl ? isolateLatin(text) : <AppRichText text={text} />}
    </span>
  );
};

/** English guidance followed by its support-language block. */
const Pair: React.FC<{ base: string | null | undefined; support: string; lang: string }> = ({ base, support, lang }) => (
  <>
    {base ? <AppRichText text={base} /> : null}
    <SupportText text={support} lang={lang} />
  </>
);

/** One object's own localizations resolved for `lang`; nested lists (scenes, models, contrast, facts) too. */
function localizeObject<T>(obj: T, lang: string | null, fields: readonly string[], nested: string[]): T {
  if (!obj || typeof obj !== 'object') return obj;
  const { localizations: all, ...rest } = obj as T & { localizations?: Record<string, Record<string, string>> };
  const out: Record<string, unknown> = { ...rest };
  for (const key of nested) {
    if (Array.isArray(out[key])) out[key] = (out[key] as unknown[]).map((item) => localizeObject(item, lang, FIELDS_OF[key] ?? NESTED_FIELDS, NESTED[key] ?? []));
  }
  const texts = lang && all ? all[lang] : undefined;
  if (texts) {
    for (const field of fields) {
      const support = texts[field];
      if (support) out[field] = <Pair base={out[field] as string | null | undefined} support={support} lang={lang as string} />;
    }
  }
  return out as T;
}

/**
 * Learner turns may carry a per-turn `instruction` with its own `localizations.ar.instruction`
 * (owner decision 29 Nov 2026), in guided exchanges and scripted role-play scenarios.
 */
function localizeTurns(turns: unknown, lang: string | null): unknown {
  if (!Array.isArray(turns)) return turns;
  return turns.map((t) => {
    const learner = (t as { learner?: Record<string, unknown> })?.learner;
    return learner && (learner.instruction !== undefined || learner.localizations) ? { ...(t as object), learner: localizeObject(learner, lang, ['instruction'], []) } : t;
  });
}

/** The screen with each localized guidance field resolved for `lang` (null: English only). */
export function localizeScreen<T extends PreviewScreenPayload>(screen: T, lang: string | null): T {
  const nested = Object.keys(NESTED).filter((key) => Array.isArray((screen as unknown as Record<string, unknown>)[key]));
  const turns = (screen as unknown as { turns?: unknown }).turns;
  // A1-C02 Batch B: a role card's `title` ("Practice card") may carry support text too.
  const role = (screen as unknown as { role?: { localizations?: unknown } | null }).role;
  if (!(screen as { localizations?: unknown }).localizations && !nested.length && !turns && !role?.localizations) return screen;
  let out = localizeObject(screen, lang, LOCALIZABLE_FIELDS, nested);
  // open_response (owner approval 30 Nov 2026): Arabic for each checklist item and for the closing text.
  const ar = lang ? (screen as { localizations?: Record<string, Record<string, unknown>> }).localizations?.[lang] : undefined;
  if ((screen as { type?: string }).type === 'open_response' && ar) {
    const o = out as unknown as { checklist?: unknown[]; feedback_done?: unknown };
    const items = ar.checklist;
    if (Array.isArray(items) && Array.isArray(o.checklist)) o.checklist = o.checklist.map((item, i) => (typeof items[i] === 'string' && items[i] ? <Pair base={item as string} support={items[i] as string} lang={lang as string} /> : item));
    if (typeof ar.feedback_done === 'string' && ar.feedback_done) o.feedback_done = <Pair base={o.feedback_done as string} support={ar.feedback_done} lang={lang as string} />;
  }
  if (role?.localizations) out = { ...out, role: localizeObject(role, lang, ['title'], []) } as T;
  return turns ? ({ ...out, turns: localizeTurns(turns, lang) } as T) : out;
}

/** Proposed (LX audit, L03-S11): a scripted role-play's own goal/situation may carry support text too. */
export function localizeScenario<T>(scenario: T, lang: string | null): T {
  // Scene divider labels ("Later" / لاحقًا) may carry support text too (A1-C01 Batch B).
  const out = localizeObject(scenario, lang, ['situation', 'goal'], ['dividers']);
  return { ...out, turns: localizeTurns((out as { turns?: unknown }).turns, lang) } as T;
}

/** The English text of a (possibly localized) field, for accessible names and comparisons. */
export function plainOf(value: unknown): string {
  if (typeof value === 'string') return value;
  if (React.isValidElement(value) && value.type === Pair) return ((value.props as { base?: string | null }).base ?? '') as string;
  return '';
}

/**
 * The text a guidance field was made from, for comparing fields after localization (a localized
 * field is a new element each time, so two equal notes would not compare equal by reference).
 */
export function sourceOf(value: unknown): string | null {
  if (typeof value === 'string') return value;
  if (React.isValidElement(value) && value.type === Pair) {
    const { base, support } = value.props as { base?: string | null; support: string };
    return `${base ?? ''}\u0000${support}`;
  }
  return null;
}
