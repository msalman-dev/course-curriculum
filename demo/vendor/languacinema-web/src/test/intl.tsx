// Renders components with the app's real messages (no stubbed strings), in English or Arabic.
import React from 'react';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { ExperienceProvider } from '@/contexts/ExperienceContext';
import { ToastProvider } from '@/contexts/ToastContext';

const files = import.meta.glob<{ default: Record<string, unknown> }>('../../messages/*/*.json', { eager: true });
const messages = (locale: string) =>
  Object.fromEntries(Object.entries(files).filter(([p]) => p.includes(`/messages/${locale}/`)).map(([p, m]) => [p.split('/').pop()!.replace('.json', ''), m.default]));

export function renderIntl(ui: React.ReactElement, locale: 'en' | 'ar' = 'en') {
  return render(<NextIntlClientProvider locale={locale} messages={messages(locale) as never} timeZone="UTC"><ExperienceProvider><ToastProvider>{ui}</ToastProvider></ExperienceProvider></NextIntlClientProvider>);
}
