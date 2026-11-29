// Proposed (LX-01, LX Design Audit v1): scene_sequence, contextual presentation of several short
// encounters, one at a time, on one screen (one parent screen id; scene ids are local to it).
//
// - Each scene: picture (or a compact fallback), its label and required cue as text outside the
//   picture, optional name card and facts, and 1–6 lines with a speaker avatar, name and audio.
// - The footer button is "Next scene" until the last scene, then the screen's CTA; Back returns to
//   the previous scene. The segments at the top jump to any scene already visited, never ahead.
// - Visiting every scene unlocks Continue. Nothing is scored and no answer is recorded: `visited`
//   is presentation state only. Audio never plays by itself and never has to be played.
// - Changing scene stops whatever is playing (each scene has its own audio provider, so leaving it
//   cancels its audio); one line at a time, never overlapping.
import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Play } from 'lucide-react';
import { LessonAudioProvider, AudioButton } from '@/components/course-player/LessonAudio';
import { useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { useSpeakerName } from '@/components/course-player/castNames';
import { highlightSpans } from '@/components/course-player/format';
import { Card, RichText, ScreenTitle } from '@/components/course-player/ui';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import { PreviewImage } from './PreviewImage';
import { SpeakerAvatar } from './SpeakerAvatar';
import { FactTiles } from './Facts';
import { plainOf } from './localize';
import type { Scene, SceneLine, SceneSequenceScreen } from './types';

/** The player's footer while a multi-step presentation screen is on stage. */
export interface StageNav {
  /** Footer label; the button runs `next` instead of leaving the screen when it is set. */
  label?: string;
  next?: () => void;
  back?: (() => void) | null;
}

/** Presentation state kept by the player for the lesson run (restored on return, reset on a new run). */
export interface PresentationMemory {
  get: () => { index: number; seen: number } | undefined;
  set: (value: { index: number; seen: number }) => void;
}

/** A name card drawn by the player: the name is real text, so artwork never carries it. */
export const NameBadge: React.FC<{ text: string }> = ({ text }) => {
  const tp = useTranslations('lessonPreview');
  return (
    <div data-name-badge="" aria-label={`${tp('nameCard')}: ${text}`} role="img" className="mx-auto w-44 rounded-xl border-2 border-border bg-card px-4 pb-3 pt-2 text-center shadow-sm">
      <span aria-hidden className="mx-auto mb-1.5 block h-1.5 w-8 rounded-full bg-muted" />
      <span aria-hidden className="block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{tp('nameCard')}</span>
      <span aria-hidden data-content="" className="block text-3xl font-extrabold text-foreground">{text}</span>
    </div>
  );
};

/** The scene's lines in one column, each with who says it; "Play the scene" plays them in order. */
const SceneLines: React.FC<{ lines: SceneLine[] }> = ({ lines }) => {
  const tp = useTranslations('lessonPreview');
  const speakerName = useSpeakerName();
  const { play } = useLessonAudio();
  const playAll = async () => {
    for (const line of lines) if (!(await play(line.audio))) return; // stopped or interrupted
  };
  return (
    <Card className="space-y-3">
      {lines.length > 1 && (
        <button type="button" onClick={() => void playAll()} className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary/10">
          <Play className="h-4 w-4" aria-hidden /> {tp('playScene')}
        </button>
      )}
      <ol className="space-y-3">
        {lines.map((line, i) => (
          <li key={i} data-scene-line="" className="flex items-center gap-3">
            <SpeakerAvatar speaker={line.speaker} />
            <div data-content="" className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-muted-foreground">{speakerName(line.speaker)}</p>
              <p className="text-lg text-foreground">
                <RichText text={highlightSpans(line.text, line.highlight)} className="[&_strong]:text-primary" />
              </p>
            </div>
            <AudioButton audio={line.audio} size="sm" label={`${speakerName(line.speaker)}: ${line.text}`} />
          </li>
        ))}
      </ol>
    </Card>
  );
};

const SceneBody: React.FC<{ scene: Scene }> = ({ scene }) => (
  <div className="space-y-4">
    <PreviewImage image={scene.image} />
    <div className="text-center">
      <p data-scene-label="" dir="auto" className="text-2xl font-extrabold text-foreground [&_span[lang]]:text-base [&_span[lang]]:font-normal">
        <RichText text={scene.label} />
      </p>
      {/* Required cue: shown whatever the support-text setting. */}
      {scene.cue && (
        <p {...contentProps(scene.cue.lang ?? null)} data-cue="" className="text-xl font-semibold text-muted-foreground">
          {scene.cue.text}
        </p>
      )}
    </div>
    {(scene.badge || scene.facts?.length) && (
      <div className="grid items-center gap-3 sm:grid-cols-2">
        {scene.badge && <NameBadge text={scene.badge.text} />}
        {scene.facts?.length ? <FactTiles facts={scene.facts} /> : null}
      </div>
    )}
    <SceneLines lines={scene.lines} />
  </div>
);

export const SceneSequenceView: React.FC<{
  screen: SceneSequenceScreen;
  onNav: (nav: StageNav | null) => void;
  /** Every scene visited (presentation only; never an answer). */
  onVisitedAll: () => void;
  memory?: PresentationMemory;
}> = ({ screen, onNav, onVisitedAll, memory }) => {
  const tp = useTranslations('lessonPreview');
  const total = screen.scenes.length;
  const [state, setState] = useState(() => memory?.get() ?? { index: 0, seen: 0 });
  const { index, seen } = state;
  const scene = screen.scenes[index] as Scene;
  const go = (to: number) => {
    if (to < 0 || to > Math.min(seen + 1, total - 1)) return; // never skip an unseen scene
    const next = { index: to, seen: Math.max(seen, to) };
    setState(next);
    memory?.set(next);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (seen >= total - 1) onVisitedAll();
  }, [seen, total, onVisitedAll]);

  // The footer: "Next scene" until the last scene, then the screen's own CTA (the player's default).
  useEffect(() => {
    onNav({
      label: index < total - 1 ? tp('nextScene') : undefined,
      next: index < total - 1 ? () => go(index + 1) : undefined,
      back: index > 0 ? () => go(index - 1) : null,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, seen, total]);
  useEffect(() => () => onNav(null), [onNav]);

  return (
    <div className="space-y-4" data-scene-sequence={screen.id}>
      <ScreenTitle>{screen.title}</ScreenTitle>
      {total > 1 && (
        <nav aria-label={tp('scenes')} className="space-y-1.5">
          <ol className="flex gap-1.5">
            {screen.scenes.map((s, i) => (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  data-scene-segment={s.id}
                  onClick={() => go(i)}
                  disabled={i > seen}
                  aria-current={i === index ? 'step' : undefined}
                  aria-label={tp('sceneOf', { n: i + 1, total, label: plainOf(s.label) })}
                  className={cn(
                    'block h-6 w-full rounded-full py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-default',
                    'bg-clip-content',
                    i === index ? 'bg-primary' : i <= seen ? 'bg-primary/40' : 'bg-border'
                  )}
                />
              </li>
            ))}
          </ol>
          <p data-scene-count="" aria-live="polite" className="text-sm text-muted-foreground">
            {tp('sceneCount', { n: index + 1, total })}
          </p>
        </nav>
      )}
      {/* A new provider per scene: leaving the scene stops its audio. */}
      <LessonAudioProvider key={scene.id} screenDocId={`${screen.id}#${scene.id}`}>
        <div data-scene={scene.id}>
          <SceneBody scene={scene} />
        </div>
      </LessonAudioProvider>
    </div>
  );
};
