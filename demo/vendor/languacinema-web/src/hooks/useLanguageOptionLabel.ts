import { useTranslations } from 'next-intl';
import type { LanguageOption } from '@/lib/languageAvailability';

/** Text for a language in a picker, marked when it is a beta or coming-soon course. */
export function useLanguageOptionLabel() {
  const t = useTranslations('common.languageOption');
  return (label: string, badge: LanguageOption<unknown>['badge'] = null) => {
    if (badge === 'beta') return t('beta', { language: label });
    if (badge === 'coming_soon') return t('comingSoon', { language: label });
    return label;
  };
}
