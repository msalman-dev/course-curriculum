'use client';

import React from 'react';
import { Blocks, Star, Lightbulb } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { normalizeRichHtml, sanitizeRich } from '@/lib/richText';
import type { Insight, InsightSectionData, InsightTranslation } from '@/types';
import { pickForLearner } from '@/lib/translationFallback';

// Re-exported for the study views that already import it from here.
export { sanitizeRich };

// Insight/grammar cards: typed section → colored panel (icon + heading + rich body).
type SectionKind = 'structure' | 'example' | 'tip';
const SECTION_STYLE: Record<string, { cls: string; label: string; icon: React.ReactNode; fallback: SectionKind }> = {
  structure: { cls: 'border-primary/15 bg-primary/5', label: 'text-primary', icon: <Blocks className="h-4 w-4" />, fallback: 'structure' },
  example: { cls: 'border-primary/15 bg-primary/5', label: 'text-primary', icon: <Star className="h-4 w-4" />, fallback: 'example' },
  tip: { cls: 'border-success/15 bg-success/5', label: 'text-success', icon: <Lightbulb className="h-4 w-4" />, fallback: 'tip' },
};

export const InsightSection: React.FC<{ section: InsightSectionData }> = ({ section }) => {
  const t = useTranslations('study');
  // Normalized, not just sanitized: authored bodies are often pasted out of a
  // chat assistant, which wraps whole blocks of prose inside heading tags.
  const body = normalizeRichHtml(section.body || '');
  // `dir="auto"` lets the browser pick direction from the first strong character,
  // so an Arabic explanation renders RTL beside an English one without authoring
  // a direction per section.
  if (!section.kind || section.kind === 'text') {
    return (
      <div>
        {section.heading && (
          <h2 dir="auto" className="text-lg font-bold mb-1">
            {section.heading}
          </h2>
        )}
        <div dir="auto" className="sentence-rich" dangerouslySetInnerHTML={{ __html: body }} />
      </div>
    );
  }
  const style = SECTION_STYLE[section.kind] || SECTION_STYLE.structure;
  return (
    <div className={`rounded-2xl border p-4 ${style.cls}`}>
      <p className={`flex items-center gap-2 mb-1 text-sm font-semibold ${style.label}`}>
        {style.icon} {section.heading ? <bdi dir="auto">{section.heading}</bdi> : t(`insight.${style.fallback}`)}
      </p>
      <div
        dir="auto"
        className="sentence-rich text-foreground/80"
        dangerouslySetInnerHTML={{ __html: body }}
      />
    </div>
  );
};

// Pick the localized `sections` in the learner's language, else English, else none.
export const pickLocalizedSections = (
  translations: InsightTranslation[] | undefined,
  sourceLangId?: string,
): InsightSectionData[] | null => {
  return pickForLearner(translations, (t) => t.source_language_id, sourceLangId)?.row.sections || null;
};

// Resolve what a learner should read: localized sections → base sections → legacy HTML.
export const resolveInsightSections = (
  insight: Pick<Insight, 'sections' | 'translations'>,
  sourceLangId?: string,
): InsightSectionData[] =>
  pickLocalizedSections(insight.translations, sourceLangId) || insight.sections || [];

// Prose styling for legacy single-HTML insight bodies inside the study overlays.
export const INSIGHT_LEGACY_CLASS =
  'prose prose-sm max-w-none [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:ps-5 [&_li]:my-0.5 [&_h1]:text-lg [&_h2]:text-base [&_h3]:text-sm [&_a]:text-warning-ink [&_a]:underline [&_blockquote]:border-l-warning/50 [&_blockquote]:bg-warning/5 [&_blockquote]:py-1 [&_blockquote]:px-3 [&_img]:rounded-lg [&_img]:max-w-full [&_img]:my-2 [&_video]:rounded-lg [&_video]:w-full [&_video]:my-2 [&_audio]:w-full [&_audio]:my-2';

interface InsightBodyProps {
  insight: Insight;
  sourceLanguageId?: string;
  /** Classes for the legacy single-HTML fallback (used when the insight has no sections). */
  legacyClassName?: string;
}

/**
 * The body of an insight: structured typed sections when authored, otherwise the
 * legacy `content` HTML. Shared by the story, video and movie study cards.
 */
export const InsightBody: React.FC<InsightBodyProps> = ({
  insight,
  sourceLanguageId,
  legacyClassName = 'sentence-rich',
}) => {
  const sections = resolveInsightSections(insight, sourceLanguageId);

  if (sections.length > 0) {
    return (
      <div className="space-y-4">
        {sections.map((s, i) => (
          <InsightSection key={i} section={s} />
        ))}
      </div>
    );
  }

  return (
    <div
      dir="auto"
      className={legacyClassName}
      dangerouslySetInnerHTML={{ __html: normalizeRichHtml(insight.content || '') }}
    />
  );
};
