'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigate } from '@/lib/router';
import { api } from '@/lib/api';
import { type Language, type Level, type User } from '@/types';
import { useToast } from '@/contexts/ToastContext';
import { useAuth } from '@/contexts/AuthContext';
import { PageSpinner } from '@/components/ui/Spinner';
import { SetupWizard, type SetupChoices } from '@/components/auth/SetupWizard';

/** The setup wizard for a signed-in learner: change course, language, level and goal in one go. */
export const Onboarding: React.FC = () => {
  const t = useTranslations('auth.onboarding');
  const navigate = useNavigate();
  const { success, error } = useToast();
  const { user, refreshUser } = useAuth();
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
      .catch(() => error(t('errors.loadData')))
      .finally(() => setLoading(false));
  }, [error, t]);

  const finish = async (choices: SetupChoices) => {
    setBusy(true);
    try {
      await api.updateCurrentUser({
        source_language_id: choices.sourceLanguageId,
        target_language_id: choices.targetLanguageId,
        level_id: choices.levelId,
      } as Partial<User>);
      await api.updateMyLanguageProfile(choices.targetLanguageId, { daily_goal_minutes: choices.dailyMinutes });
      await refreshUser?.();
      success(t('done'));
      navigate('/dashboard');
    } catch {
      error(t('errors.save'));
      setBusy(false);
    }
  };

  if (loading) return <PageSpinner label={t('preparing')} />;

  return (
    <SetupWizard
      languages={languages}
      levels={levels}
      initial={{
        targetLanguageId: user?.target_language_id ?? undefined,
        sourceLanguageId: user?.source_language_id ?? undefined,
        levelId: user?.level_id ?? undefined,
      }}
      withAccount={false}
      busy={busy}
      onFinish={finish}
    />
  );
};
