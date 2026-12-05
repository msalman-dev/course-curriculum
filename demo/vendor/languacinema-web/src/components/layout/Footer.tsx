'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/brand/Logo';
import { isPathEnabled } from '@/lib/features';

type FooterLink = { href: string; label: string };

/** Full marketing footer for visitors; a single quiet row for signed-in learners. */
export const Footer: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();
  const legal = (
    <>
      <Link href="/privacy" className="hover:text-foreground">
        {t('privacy')}
      </Link>
      <Link href="/terms" className="hover:text-foreground">
        {t('terms')}
      </Link>
    </>
  );

  if (compact) {
    return (
      <footer className="border-t">
        <div className="container flex flex-col gap-3 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year })}</p>
          <div className="flex flex-wrap gap-5">
            {isPathEnabled('/help') && (
              <Link href="/help" className="hover:text-foreground">
                {t('help')}
              </Link>
            )}
            {isPathEnabled('/contact') && (
              <Link href="/contact" className="hover:text-foreground">
                {t('contact')}
              </Link>
            )}
            {legal}
          </div>
        </div>
      </footer>
    );
  }

  // Only pages a visitor can open without an account.
  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t('learn'),
      links: [
        { href: '/courses', label: t('levels') },
        { href: '/youtube', label: t('videos') },
        { href: '/novels', label: t('novels') },
        { href: '/vocabulary', label: t('words') },
      ],
    },
    {
      title: t('product'),
      links: [
        { href: '/features', label: t('features') },
        { href: '/pricing', label: t('pricing') },
        { href: '/help', label: t('help') },
      ],
    },
    {
      title: t('company'),
      links: [
        { href: '/about', label: t('about') },
        { href: '/blog', label: t('blog') },
        { href: '/careers', label: t('careers') },
        { href: '/contact', label: t('contact') },
      ],
    },
  ];

  return (
    <footer className="border-t bg-muted/40">
      <h2 className="sr-only">{t('heading')}</h2>
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">{t('tagline')}</p>
          </div>
          {columns.map((col) => {
            const links = col.links.filter((l) => isPathEnabled(l.href));
            if (links.length === 0) return null;
            return (
              <div key={col.title}>
                <h3 className="mb-3 text-sm font-semibold">{col.title}</h3>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year })}</p>
          <div className="flex gap-5">{legal}</div>
        </div>
      </div>
    </footer>
  );
};
