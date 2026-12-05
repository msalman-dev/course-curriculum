'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { isCurrent, navItems } from './nav';

/** The learner's five destinations as a tab bar, on phones and tablets. */
export function BottomNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const items = navItems(true);
  return (
    <nav
      aria-label={t('main')}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 pb-safe backdrop-blur-lg supports-[backdrop-filter]:bg-background/75 lg:hidden"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-around px-1">
        {items.map((item) => {
          const current = isCurrent(item, pathname);
          return (
            <li key={item.label} className="flex-1">
              <Link
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 rounded-xl px-1 pb-1.5 pt-2 text-[11px] font-medium transition-colors',
                  current ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <span
                  className={cn(
                    'grid h-8 w-12 place-items-center rounded-full transition-all duration-200 ease-spring',
                    current && 'scale-105 bg-primary/10'
                  )}
                >
                  <item.icon className={cn('h-5 w-5', current && 'stroke-[2.4]')} aria-hidden />
                </span>
                <span className="max-w-full truncate">{t(item.label)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
