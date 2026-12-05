'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useNavigate, useSearchParams } from '@/lib/router';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useFeedback } from '@/contexts/ExperienceContext';
import { api } from '@/lib/api';
import { PageSpinner } from '@/components/ui/Spinner';
import { SetupWizard, type AccountDetails, type SetupChoices } from '@/components/auth/SetupWizard';
import { type Language, type Level } from '@/types';

/** Sign-up is the setup wizard ending with the account; `?learn=de` preselects the course. */
export const Signup: React.FC = () => {
  const t = useTranslations('auth');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { signup } = useAuth();
  const { error: showError, success } = useToast();
  const feedback = useFeedback();

  const [languages, setLanguages] = useState<Language[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.all([api.getLanguages(), api.getLevels()])
      .then(([langs, levs]) => {
        setLanguages(langs.data ?? []);
        setLevels([...(levs.data ?? [])].sort((a, b) => a.position - b.position));
      })
      .catch(() => showError(t('signup.errors.loadData')))
      .finally(() => setLoading(false));
  }, [showError, t]);

  const finish = async (choices: SetupChoices, account: AccountDetails | null) => {
    if (!account) return;
    setBusy(true);
    try {
      await signup({
        name: account.name,
        email: account.email,
        password: account.password,
        password_confirmation: account.password,
        source_language_id: choices.sourceLanguageId,
        target_language_id: choices.targetLanguageId,
        level_id: choices.levelId,
      });
    } catch (err: unknown) {
      // The API's reason (e.g. the email is taken) is useful, so keep it when there is one.
      const message = (err as { message?: string })?.message;
      const reason = message && message !== 'Signup failed' ? message : undefined;
      showError(reason ? t('signup.errors.failedWithReason', { reason }) : t('signup.errors.failed'));
      setBusy(false);
      return;
    }
    // The account exists now; the goal is a best-effort follow-up (it defaults to 15 minutes).
    await api.updateMyLanguageProfile(choices.targetLanguageId, { daily_goal_minutes: choices.dailyMinutes }).catch(() => undefined);
    feedback.celebrate({ sound: 'complete' });
    success(t('setup.welcome', { name: account.name.split(' ')[0] ?? account.name }));
    navigate('/dashboard', { replace: true });
  };

  if (loading) return <PageSpinner />;

  return (
    <SetupWizard
      languages={languages}
      levels={levels}
      initial={{ learnCode: params.get('learn')?.toLowerCase() ?? null }}
      withAccount
      busy={busy}
      onFinish={finish}
      footer={
        <>
          {t('signup.hasAccount')}{' '}
          <Link to="/login" className="font-medium text-primary hover:underline">
            {t('signup.login')}
          </Link>
        </>
      }
    />
  );
};
