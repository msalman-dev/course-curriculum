'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Languages } from 'lucide-react';
import { Select } from '@/components/ui/Input';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { pickTranslation } from '@/lib/languageAvailability';
import { displayLanguageName } from '@/lib/languages';

/**
 * Immersion-first translation control.
 *
 * Content stays in the target language; translations are revealed on demand.
 * Accepts the various translation shapes used across the app and normalizes
 * them. Translations are grouped by language (a word can have several senses in
 * the same language), a dropdown lets the visitor switch among the languages
 * that actually have a translation, and the default selection is the visitor's
 * native language, else English. With neither, nothing is preselected: the visitor
 * picks a labeled language themselves rather than being shown one they may not read.
 */

export type RawTranslation = {
  _id?: string;
  text: string;
  // Word/Sentence/Cue translation rows expose target_language_id (string or populated)…
  target_language_id?: string | { _id: string; name?: string; abbreviation?: string };
  // …while the guest-mode sentence payload exposes languageId.
  languageId?: string;
};

interface TranslationRevealProps {
  translations: RawTranslation[] | undefined;
  className?: string;
  defaultOpen?: boolean;
  align?: 'left' | 'center';
  /** Optional per-translation actions (e.g. a flag-as-incorrect button). */
  renderItemActions?: (t: RawTranslation) => React.ReactNode;
}

interface NormEntry {
  langId: string;
  name: string;
  abbr: string;
  text: string;
  raw: RawTranslation;
}

export const TranslationReveal: React.FC<TranslationRevealProps> = ({
  translations,
  className = '',
  defaultOpen = false,
  align = 'left',
  renderItemActions,
}) => {
  const t = useTranslations('vocabulary.translation');
  const tf = useTranslations('common.translationFallback');
  const locale = useLocale();
  const { languages, translationContext } = useLanguagePrefs();

  const { groups, order, defaultLang } = useMemo(() => {
    const groups = new Map<string, NormEntry[]>();
    const order: string[] = [];

    (translations || []).forEach((t) => {
      if (!t || !t.text) return;
      let langId = '';
      let name = '';
      let abbr = '';

      const tl = t.target_language_id;
      if (tl && typeof tl === 'object') {
        langId = tl._id;
        name = tl.name || '';
        abbr = tl.abbreviation || '';
      } else if (typeof tl === 'string') {
        langId = tl;
      } else if (t.languageId) {
        langId = t.languageId;
      }

      // Fill missing language metadata from the global languages list.
      if (langId && (!name || !abbr)) {
        const meta = languages.find((l) => l._id === langId);
        if (meta) {
          name = name || meta.name;
          abbr = abbr || meta.abbreviation;
        }
      }

      // Group unknown-language translations under a stable bucket so they still show.
      const key = langId || `__unknown_${order.length}`;
      const entry: NormEntry = { langId: key, name: name || '', abbr: abbr || '', text: t.text, raw: t };
      if (!groups.has(key)) {
        groups.set(key, []);
        order.push(key);
      }
      groups.get(key)!.push(entry);
    });

    const defaultLang = pickTranslation(order, (key) => key, translationContext)?.row ?? '';

    return { groups, order, defaultLang };
  }, [translations, languages, translationContext]);

  const [open, setOpen] = useState(defaultOpen);
  const [chosen, setChosen] = useState<string | null>(null);

  // Follow `defaultOpen` (e.g. once async auth resolves) until the visitor
  // manually opens/closes the reveal, after which their choice wins.
  const manuallyToggled = useRef(false);
  useEffect(() => {
    if (!manuallyToggled.current) setOpen(defaultOpen);
  }, [defaultOpen]);

  const toggle = (next: boolean) => {
    manuallyToggled.current = true;
    setOpen(next);
  };

  if (order.length === 0) return null;

  const selected = chosen && groups.has(chosen) ? chosen : defaultLang;
  const selectedEntries = groups.get(selected) || [];
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start';

  const labelFor = (key: string) => {
    const e = groups.get(key)?.[0];
    if (!e) return t('fallbackName');
    // The language's name in the interface language ("Arabic" / "العربية").
    const name = e.abbr ? displayLanguageName(locale, e.abbr, e.name) : e.name;
    return name || t('fallbackName');
  };

  if (!open) {
    return (
      <div className={`flex ${align === 'center' ? 'justify-center' : ''} ${className}`}>
        <button
          onClick={() => toggle(true)}
          aria-expanded={false}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Languages className="h-4 w-4" aria-hidden />
          {t('show')}
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-2 ${alignCls} ${className}`}>
      <div className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''}`}>
        {order.length > 1 || !selected ? (
          <div className="inline-flex items-center gap-1.5">
            <Languages className="h-4 w-4 text-muted-foreground" aria-hidden />
            <Select
              value={selected}
              onChange={(e) => setChosen(e.target.value)}
              aria-label={t('chooseLanguage')}
              className="h-8 w-auto py-0 ps-2 text-xs font-medium"
            >
              {!selected && (
                <option value="" disabled>
                  {t('chooseLanguage')}
                </option>
              )}
              {order.map((key) => (
                <option key={key} value={key}>
                  {labelFor(key)}
                </option>
              ))}
            </Select>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Languages className="h-4 w-4" aria-hidden />
            {labelFor(selected)}
          </span>
        )}
        <button
          onClick={() => toggle(false)}
          aria-expanded={true}
          className="rounded px-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t('hide')}
        </button>
      </div>

      <div className={`flex flex-col gap-1.5 ${alignCls}`}>
        {!selected && <p className="text-sm text-muted-foreground">{tf('none')}</p>}
        {selectedEntries.map((e, i) => (
          <div
            key={e.raw._id || i}
            className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''}`}
          >
            <span dir="auto" className="text-xl text-foreground/80">
              {e.text}
            </span>
            {renderItemActions?.(e.raw)}
          </div>
        ))}
      </div>
    </div>
  );
};
