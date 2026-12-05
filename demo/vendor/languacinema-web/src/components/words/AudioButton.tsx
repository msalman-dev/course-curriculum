'use client';

import type React from 'react';
import { useTranslations } from 'next-intl';
import { Loader2, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LearningAudio } from './useLearningAudio';

const SIZES = {
  sm: 'h-8 w-8 [&_svg]:h-4 [&_svg]:w-4',
  default: 'h-10 w-10 [&_svg]:h-5 [&_svg]:w-5',
  lg: 'h-12 w-12 [&_svg]:h-6 [&_svg]:w-6',
} as const;

/**
 * The listen button for learning audio (a word, a sentence, a form). It plays the clip and
 * nothing else: no interface sound, no reward. Pressing it while playing stops the clip.
 */
export function AudioButton({
  playing,
  loading,
  onClick,
  label,
  size = 'default',
  className,
}: {
  playing?: boolean;
  loading?: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** What is played, e.g. "Listen to “Haus”". Defaults to "Listen". */
  label?: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const t = useTranslations('vocabulary.audio');
  const name = playing ? t('stop') : label || t('listen');
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      aria-label={name}
      title={name}
      aria-busy={loading || undefined}
      className={cn(
        'relative z-10 inline-grid shrink-0 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-wait',
        playing ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary hover:bg-primary/15',
        SIZES[size],
        className
      )}
    >
      {loading ? <Loader2 className="animate-spin" aria-hidden /> : <Volume2 aria-hidden />}
    </button>
  );
}

/** An AudioButton wired to a `useLearningAudio` player under `playKey`. */
export function PlayerButton({
  player,
  playKey,
  load,
  rate,
  ...props
}: {
  player: LearningAudio;
  playKey: string;
  load: () => Promise<string | null>;
  rate?: number;
} & Omit<React.ComponentProps<typeof AudioButton>, 'playing' | 'loading' | 'onClick'>) {
  return (
    <AudioButton
      {...props}
      playing={player.playingKey === playKey}
      loading={player.loadingKey === playKey}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        void player.play(playKey, load, { rate });
      }}
    />
  );
}
