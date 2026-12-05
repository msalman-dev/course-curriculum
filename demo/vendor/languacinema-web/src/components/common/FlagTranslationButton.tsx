'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Flag, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import type { FlagTarget } from '@/types';

/**
 * "Report this translation" for one translation a learner was shown. The report names what was shown
 * (a gloss, an equivalent word, a sentence link: ARCHITECTURE.md §9.1). Signed-in learners only; a
 * repeat report (409) just shows the reported state.
 */
export function FlagTranslationButton({ target, className }: { target: FlagTarget; className?: string }) {
  const t = useTranslations('vocabulary');
  const { isAuthenticated } = useAuth();
  const { success, error } = useToast();
  const [state, setState] = useState<'idle' | 'sending' | 'flagged'>('idle');
  const key = `${target.kind}:${target.id}:${target.entry_id ?? ''}`;

  useEffect(() => {
    setState('idle');
    if (!isAuthenticated) return;
    let live = true;
    api
      .checkTranslationFlagged(target)
      .then((r) => live && r.data?.flagged && setState('flagged'))
      .catch(() => undefined);
    return () => {
      live = false;
    };
    // `key` stands for the target's contents.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, isAuthenticated]);

  if (!isAuthenticated) return null;

  const report = async () => {
    if (state !== 'idle') return;
    setState('sending');
    try {
      await api.flagTranslation(target);
      setState('flagged');
      success(t('word.toast.flagged'));
    } catch (err: any) {
      if (err?.response?.status === 409) setState('flagged');
      else {
        setState('idle');
        error(t('word.toast.flagFailed'));
      }
    }
  };

  const flagged = state === 'flagged';
  return (
    <button
      type="button"
      onClick={report}
      disabled={state !== 'idle'}
      className={cn(
        'grid h-8 w-8 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        flagged ? 'text-destructive' : 'text-muted-foreground hover:bg-destructive/10 hover:text-destructive',
        className
      )}
      title={flagged ? t('word.flagged') : t('word.flag')}
      aria-label={flagged ? t('word.flagged') : t('word.flag')}
    >
      {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Flag className={cn('h-4 w-4', flagged && 'fill-current')} aria-hidden />}
    </button>
  );
}
