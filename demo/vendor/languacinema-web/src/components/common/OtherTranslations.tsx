'use client';

import React, { useId } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';
import { languageLabel } from '@/lib/learnerLabels';
import { Switch } from '@/components/ui/Switch';

export interface LanguageTranslation {
  languageId: string;
  text: string;
}

interface OtherTranslationsListProps {
  translations: LanguageTranslation[];
  /** `hero`: centered stack under a sentence's headline. `compact`: one line each, in list rows. */
  variant?: 'hero' | 'compact';
  /** Optional per-translation action, e.g. a listen button (hero only). */
  renderAction?: (tr: LanguageTranslation) => React.ReactNode;
  className?: string;
}

/** Every translation of an item, each labeled with its language's name. */
export const OtherTranslationsList: React.FC<OtherTranslationsListProps> = ({
  translations,
  variant = 'compact',
  renderAction,
  className = '',
}) => {
  const locale = useLocale();
  const { languages } = useLanguagePrefs();
  const labelOf = (id: string) => languageLabel(locale, languages.find((l) => l._id === id)) || '';

  if (variant === 'compact') {
    return (
      <ul className={`space-y-0.5 ${className}`}>
        {translations.map((tr, i) => (
          <li key={`${tr.languageId}-${i}`} className="text-sm text-muted-foreground text-start">
            <span className="me-1.5 text-xs font-medium text-muted-foreground/80">{labelOf(tr.languageId)}</span>
            <span dir="auto">{tr.text}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`mx-auto w-full max-w-xl divide-y divide-border/70 ${className}`}>
      {translations.map((tr, i) => (
        <li key={`${tr.languageId}-${i}`} className="py-3 first:pt-0 last:pb-0 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{labelOf(tr.languageId)}</p>
          <div className="mt-1 flex items-center justify-center gap-2">
            <p dir="auto" className="text-lg md:text-xl text-foreground/80">{tr.text}</p>
            {renderAction?.(tr)}
          </div>
        </li>
      ))}
    </ul>
  );
};

/** Shown where the learner's native language has no translation. */
export const MissingTranslationNote: React.FC<{ className?: string }> = ({ className = '' }) => {
  const t = useTranslations('common.otherTranslations');
  return <p className={`text-sm text-muted-foreground ${className}`}>{t('missing')}</p>;
};

/** "Show other translations" switch. */
export const ShowOtherTranslationsToggle: React.FC<{ checked: boolean; onChange: (next: boolean) => void; className?: string }> = ({
  checked,
  onChange,
  className = '',
}) => {
  const t = useTranslations('common.otherTranslations');
  const id = useId();
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${className}`}>
      <Switch checked={checked} onCheckedChange={onChange} aria-labelledby={id} />
      <span id={id} className="cursor-pointer" onClick={() => onChange(!checked)}>
        {t('toggle')}
      </span>
    </span>
  );
};
