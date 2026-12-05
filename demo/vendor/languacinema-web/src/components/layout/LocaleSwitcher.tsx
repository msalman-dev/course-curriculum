'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Check, Globe } from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { endonym } from '@/lib/languages';
import { Menu, MenuItem, MenuLabel } from '@/components/ui/Menu';
import { cn } from '@/lib/utils';

/** Picks the interface language (any configured locale); the learning language is separate. */
export function LocaleSwitcher({ className, showName = true }: { className?: string; showName?: boolean }) {
  const locale = useLocale();
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();

  const switchTo = (next: string) => {
    // Read at click time: useSearchParams() would opt every page with a header out of static rendering.
    router.replace(`${pathname}${window.location.search}`, { locale: next as Locale });
  };

  return (
    <Menu
      label={showName ? undefined : t('interfaceLanguage')}
      triggerClassName={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
        className
      )}
      trigger={
        <>
          <Globe className="h-4 w-4" aria-hidden />
          {showName && <span lang={locale}>{endonym(locale)}</span>}
          <span className="sr-only">{t('interfaceLanguage')}</span>
        </>
      }
    >
      <MenuLabel>{t('interfaceLanguage')}</MenuLabel>
      {routing.locales.map((l) => (
        <MenuItem key={l} selected={l === locale} onClick={() => l !== locale && switchTo(l)}>
          <span lang={l} className="flex-1">
            {endonym(l)}
          </span>
          {l === locale && <Check className="text-primary" aria-hidden />}
        </MenuItem>
      ))}
    </Menu>
  );
}
