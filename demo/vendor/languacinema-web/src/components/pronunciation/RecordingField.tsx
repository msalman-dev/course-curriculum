'use client';

import React from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { Mic, RotateCcw, Square } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Recorder } from './useContributions';

/**
 * Record one take with the microphone, listen to it, record again. Used only for recordings the
 * learner chooses to send for review (contributions), never for private practice.
 */
export function RecordingField({ recorder, maxSeconds, disabled }: { recorder: Recorder; maxSeconds: number; disabled?: boolean }) {
  const t = useTranslations('vocabulary.contribute.recorder');
  const format = useFormatter();
  const { state, take, elapsed } = recorder;

  if (!recorder.supported) return <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">{t('unsupported')}</p>;

  return (
    <div className="space-y-3 rounded-xl border p-4">
      {state === 'recording' ? (
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="destructive" onClick={recorder.stop}>
            <Square className="h-4 w-4 fill-current" aria-hidden />
            {t('stop')}
          </Button>
          <span className="flex items-center gap-2 text-sm tabular-nums text-muted-foreground" role="status">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-destructive" aria-hidden />
            {t('recording', { seconds: format.number(Math.floor(elapsed)), max: format.number(maxSeconds) })}
          </span>
        </div>
      ) : take ? (
        <div className="space-y-3">
          <audio src={take.url} controls className="w-full" aria-label={t('preview')} />
          <Button type="button" variant="outline" size="sm" onClick={() => void recorder.start()} disabled={disabled}>
            <RotateCcw className="h-4 w-4" aria-hidden />
            {t('again')}
          </Button>
          {recorder.tooLarge && <p className="text-sm text-destructive">{t('tooLarge')}</p>}
        </div>
      ) : (
        <div className="space-y-2">
          <Button type="button" variant="soft" onClick={() => void recorder.start()} loading={state === 'starting'} disabled={disabled}>
            {state !== 'starting' && <Mic className="h-4 w-4" aria-hidden />}
            {t('start')}
          </Button>
          <p className="text-xs text-muted-foreground">{t('hint', { max: format.number(maxSeconds) })}</p>
        </div>
      )}
      {state === 'denied' && <p className="text-sm text-destructive">{t('denied')}</p>}
      {state === 'error' && <p className="text-sm text-destructive">{t('failed')}</p>}
    </div>
  );
}
