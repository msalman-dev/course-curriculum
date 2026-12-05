'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/utils';

/** Centered card layout shared by the sign-in, sign-up and password-reset pages. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const t = useTranslations('auth.fields');
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-primary/10 via-background to-background px-4 py-10">
      <div className={cn('w-full', wide ? 'max-w-xl' : 'max-w-md')}>
        <div className="mb-8 text-center">
          <Link href="/" aria-label={t('homeLink')} className="inline-flex">
            <Logo />
          </Link>
          <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8">{children}</div>
        {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
      </div>
    </div>
  );
}
