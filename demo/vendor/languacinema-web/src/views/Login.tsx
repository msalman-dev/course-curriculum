'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useNavigate, useSearchParams } from '@/lib/router';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthShell } from '@/components/auth/AuthShell';
import { isFeatureEnabled } from '@/lib/features';
import { Mail, Lock, Loader2 } from 'lucide-react';

export const Login: React.FC = () => {
  const t = useTranslations('auth');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const { error: showError, success } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Only same-site paths: never redirect to another origin after login.
  const next = searchParams.get('next');
  const from = next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      showError(t('login.errors.missing'));
      return;
    }

    setIsLoading(true);

    try {
      await login({ email, password });
      success(t('login.welcome'));
      navigate(from, { replace: true });
    } catch (err: any) {
      console.error('Login failed:', err?.message);
      showError(t('login.errors.failed'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      title={t('login.title')}
      subtitle={t('login.subtitle')}
      footer={
        <>
          {t('login.noAccount')}{' '}
          <Link to="/signup" className="font-medium text-primary hover:underline">
            {t('login.signup')}
          </Link>
        </>
      }
    >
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

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="password" className="text-sm font-medium">
              {t('fields.password')}
            </label>
            {isFeatureEnabled('passwordReset') && (
              <Link to="/reset-password" className="text-sm text-primary hover:underline">
                {t('login.forgot')}
              </Link>
            )}
          </div>
          <div className="relative">
            <Lock className="absolute start-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              placeholder={t('login.passwordPlaceholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="ps-10"
              disabled={isLoading}
              autoComplete="current-password"
              required
            />
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="me-2 h-5 w-5 animate-spin" />
              {t('login.submitting')}
            </>
          ) : (
            t('login.submit')
          )}
        </Button>
      </form>

    </AuthShell>
  );
};
