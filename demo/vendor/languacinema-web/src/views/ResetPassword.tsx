'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/router';
import { useToast } from '@/contexts/ToastContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthShell } from '@/components/auth/AuthShell';
import { Mail, Loader2, ArrowLeft } from 'lucide-react';

// Stub: the server has no password-reset endpoint yet, and the route is hidden outside
// development (features.passwordReset). Only the copy is translated here.
export const ResetPassword: React.FC = () => {
  const t = useTranslations('auth');
  const { error: showError, success } = useToast();

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      showError(t('reset.errors.missing'));
      return;
    }

    setIsLoading(true);

    // Simulate API call (implement actual password reset API)
    setTimeout(() => {
      setEmailSent(true);
      success(t('reset.sentToast'));
      setIsLoading(false);
    }, 1500);
  };

  return (
    <AuthShell
      title={t('reset.title')}
      subtitle={emailSent ? t('reset.subtitleSent') : t('reset.subtitle')}
      footer={
        <>
          {t('reset.noAccount')}{' '}
          <Link to="/signup" className="font-medium text-primary hover:underline">
            {t('reset.signup')}
          </Link>
        </>
      }
    >
      {!emailSent ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              {t('fields.email')}
            </label>
            <div className="relative">
              <Mail className="absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                dir="ltr"
                placeholder={t('fields.emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ps-10 rtl:pe-10 rtl:ps-3 rtl:text-end"
                disabled={isLoading}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="me-2 h-5 w-5 animate-spin" />
                {t('reset.submitting')}
              </>
            ) : (
              t('reset.submit')
            )}
          </Button>
        </form>
      ) : (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <Mail className="h-8 w-8 text-success" />
          </div>
          <p className="text-muted-foreground">
            {t.rich('reset.sentBody', {
              email: () => (
                <strong dir="ltr" className="text-foreground">
                  {email}
                </strong>
              ),
            })}
          </p>
          <Button onClick={() => setEmailSent(false)} variant="outline" className="w-full">
            {t('reset.tryAnother')}
          </Button>
        </div>
      )}

      <div className="mt-6 text-center">
        <Link to="/login" className="inline-flex items-center text-sm text-primary hover:underline">
          <ArrowLeft className="me-2 h-4 w-4 rtl:-scale-x-100" />
          {t('reset.backToLogin')}
        </Link>
      </div>
    </AuthShell>
  );
};
