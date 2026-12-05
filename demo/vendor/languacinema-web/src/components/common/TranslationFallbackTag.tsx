'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

/** Marks a translation shown in English because the learner's language has none yet. */
export const TranslationFallbackTag: React.FC<{ show?: boolean; className?: string }> = ({ show = true, className = '' }) => {
  const t = useTranslations('common.translationFallback');
  if (!show) return null;
  return (
    <span title={t('hint')} className={`ms-1.5 whitespace-nowrap rounded bg-muted px-1.5 py-0.5 align-middle text-xs font-medium text-muted-foreground ${className}`}>
      {t('inEnglish')}
    </span>
  );
};
