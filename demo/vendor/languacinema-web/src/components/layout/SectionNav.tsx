'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { sectionLinks, sectionOf } from './nav';

/** The pages of a grouped destination (Watch & read, Practice, Words), on those pages. */
export function SectionNav() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const section = sectionOf(pathname);
  if (!section) return null;
  const links = sectionLinks(section, isAuthenticated);
  if (links.length < 2) return null;
  return (
    <nav aria-label={t('section')} className="border-b bg-background">
      <div className="container">
        <ul className="scrollbar-none -mb-px flex gap-1 overflow-x-auto">
          {links.map((l) => {
            const current = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current ? 'page' : undefined}
                  className={cn(
                    'inline-flex h-11 items-center whitespace-nowrap border-b-2 px-3 text-sm font-medium transition-colors',
                    current ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                  )}
                >
                  {t(l.label)}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
