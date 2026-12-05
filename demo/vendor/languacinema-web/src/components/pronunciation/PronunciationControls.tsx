'use client';

import React, { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronDown, Mic, Snail, Square, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SLOW_RATE, accentName, pronunciationLoader } from '@/lib/pronunciation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import type { LearningAudio } from '@/components/words/useLearningAudio';
import type { PronunciationDto, PronunciationKind } from '@/types';
import { ContributeRecordingDialog } from './ContributeRecordingDialog';
import { PronunciationPanel } from './PronunciationPanel';
import { useContributionTerms } from './useContributions';
import { usePronunciations } from './usePronunciations';

/**
 * The pronunciation header of a word or sentence page: Listen (one tap, the viewer's default),
 * Slow (the same at 0.75×) and a small "accent · N voices" control that opens the panel.
 * Hidden entirely when nothing can be played.
 */
export function PronunciationControls({
  kind,
  id,
  text,
  languageCode,
  audio,
  player,
  className,
}: {
  kind: PronunciationKind;
  id: string;
  text: string;
  languageCode?: string;
  /** The default sent with the word or sentence (used until the full list arrives). */
  audio: PronunciationDto | null | undefined;
  player: LearningAudio;
  className?: string;
}) {
  const t = useTranslations('vocabulary.pronunciation');
  const locale = useLocale();
  const { isAuthenticated } = useAuth();
  const pron = usePronunciations(kind, id, languageCode, audio);
  const terms = useContributionTerms();
  const [panelOpen, setPanelOpen] = useState(false);
  const [contributeOpen, setContributeOpen] = useState(false);
  const canContribute = !!terms && isAuthenticated && !!languageCode;

  const current = pron.current;
  const count = pron.list?.items.length ?? 0;
  if (!current && !canContribute) return null;

  const accent = current ? accentName(locale, current.locale) : '';
  const key = current ? `pron:${current.id}` : '';
  const slowKey = current ? `pron-slow:${current.id}` : '';
  const playing = !!current && player.playingKey === key;
  const slowPlaying = !!current && player.playingKey === slowKey;
  const loader = pronunciationLoader(kind, id, current);

  const openContribute = () => {
    setPanelOpen(false);
    setContributeOpen(true);
  };

  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-2', className)}>
      {current ? (
        <>
          <Button
            size="lg"
            variant={playing ? 'default' : 'soft'}
            loading={player.loadingKey === key}
            onClick={() => void player.play(key, loader, { rate: pron.rate })}
            aria-label={playing ? t('stop') : t('listenTo', { text, accent })}
          >
            {player.loadingKey !== key && (playing ? <Square className="h-4 w-4 fill-current" aria-hidden /> : <Volume2 className="h-5 w-5" aria-hidden />)}
            {playing ? t('stop') : t('listen')}
          </Button>
          <Button
            size="icon"
            variant={slowPlaying ? 'default' : 'soft'}
            className="h-12 w-12 rounded-xl"
            loading={player.loadingKey === slowKey}
            onClick={() => void player.play(slowKey, loader, { rate: SLOW_RATE })}
            aria-label={slowPlaying ? t('stop') : t('slow', { text })}
            title={t('slowTitle')}
          >
            {player.loadingKey !== slowKey && <Snail className="h-5 w-5" aria-hidden />}
          </Button>
          {count > 0 && (
            <Button variant="outline" size="sm" className="rounded-full" aria-haspopup="dialog" onClick={() => setPanelOpen(true)}>
              <span className="max-w-[16rem] truncate sm:max-w-none">{t('summary', { accent, count })}</span>
              <ChevronDown className="h-4 w-4" aria-hidden />
            </Button>
          )}
          <PronunciationPanel
            open={panelOpen}
            onClose={() => setPanelOpen(false)}
            kind={kind}
            id={id}
            text={text}
            languageCode={languageCode}
            pron={pron}
            player={player}
            onContribute={canContribute ? openContribute : undefined}
          />
        </>
      ) : (
        // Nothing to play yet: a contributor can still be the first to record it.
        <Button variant="outline" size="sm" className="rounded-full" onClick={() => setContributeOpen(true)}>
          <Mic className="h-4 w-4" aria-hidden />
          {t('contribute')}
        </Button>
      )}
      {canContribute && terms && (
        <ContributeRecordingDialog
          open={contributeOpen}
          onClose={() => setContributeOpen(false)}
          kind={kind}
          id={id}
          text={text}
          languageCode={languageCode!}
          locales={pron.list?.locales ?? []}
          defaultLocale={current?.locale ?? pron.list?.locales[0] ?? null}
          terms={terms}
        />
      )}
    </div>
  );
}
