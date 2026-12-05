'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Check, Construction, Play } from 'lucide-react';
import type {
  ComparisonScreen,
  LanguageCardScreen,
  LessonOpeningScreen,
  NoticeScreen,
  PendingScreen,
  PhraseSetScreen,
  SituationScreen,
} from '@/types/course';
import { AudioButton } from '../LessonAudio';
import { useLessonAudio } from '../lessonAudioContext';
import { useSpeakerName } from '../castNames';
import { highlightSpans } from '../format';
import { Card, Eyebrow, LessonImage, RichText, ScreenTitle } from '../ui';
import { ChoiceBlock } from './ChoiceBlock';

// Screens that present language (C-01, C-03, C-04, C-05, C-07). None of them block Continue,
// except a comparison or notice with an embedded check.

export const LessonOpeningView: React.FC<{ screen: LessonOpeningScreen }> = ({ screen }) => (
  <div className="space-y-6">
    <LessonImage image={screen.image} />
    <div className="space-y-2">
      {screen.eyebrow && <Eyebrow>{screen.eyebrow}</Eyebrow>}
      <h1 dir="auto" className="text-[2rem] font-extrabold leading-tight tracking-tight text-foreground">{screen.title}</h1>
      <p dir="auto" className="text-lg text-muted-foreground">{screen.subtitle}</p>
    </div>
    {screen.features && screen.features.length > 0 && (
      <ul className="space-y-2">
        {screen.features.map((feature) => (
          <li key={feature} dir="auto" className="flex items-center gap-3 text-foreground/80">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/5 text-primary" aria-hidden>
              <Check className="h-3.5 w-3.5" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export const SituationView: React.FC<{ screen: SituationScreen }> = ({ screen }) => {
  const t = useTranslations('lesson.player');
  const speakerName = useSpeakerName();
  const { play } = useLessonAudio();
  const lines = screen.lines ?? [];

  const playAll = async () => {
    for (const line of lines) {
      if (!(await play(line.audio))) return; // interrupted, e.g. the learner tapped one line
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        {screen.eyebrow && <Eyebrow>{screen.eyebrow}</Eyebrow>}
        <ScreenTitle>{screen.title}</ScreenTitle>
        <p dir="auto" className="text-lg text-muted-foreground">{screen.context}</p>
      </div>
      <LessonImage image={screen.image} />
      {lines.length > 0 && (
        <Card className="space-y-3">
          {lines.length > 1 && (
            <button type="button" onClick={() => void playAll()} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              <Play className="h-4 w-4" aria-hidden /> {t('playConversation')}
            </button>
          )}
          {lines.map((line, i) => (
            <div key={i} data-content="" className="flex items-center gap-3">
              <AudioButton audio={line.audio} size="sm" label={`${speakerName(line.speaker)}: ${line.text}`} />
              <p className="text-lg text-foreground">
                <span className="font-semibold text-muted-foreground">{speakerName(line.speaker)}:</span> {line.text}
              </p>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

export const LanguageCardView: React.FC<{ screen: LanguageCardScreen }> = ({ screen }) => (
  <div className="space-y-5">
    {screen.label && <Eyebrow>{screen.label}</Eyebrow>}
    <Card className="flex flex-col items-center gap-4 py-8 text-center">
      <LessonImage image={screen.image} className="mb-2" />
      <p data-content="" className="text-5xl font-extrabold tracking-tight text-foreground">{screen.target.text}</p>
      <AudioButton audio={screen.target.audio} size="lg" showSlow label={screen.target.text} />
      <p dir="auto" className="max-w-sm text-lg text-muted-foreground">
        <RichText text={screen.meaning} />
      </p>
    </Card>
    {screen.example && (
      <div data-content="" className="flex items-center gap-3 rounded-2xl bg-warning/5 px-4 py-3">
        <AudioButton audio={screen.example.audio} size="sm" label={screen.example.text} />
        <p className="text-lg text-warning-ink">{screen.example.text}</p>
      </div>
    )}
    {screen.note && (
      <p dir="auto" className="text-muted-foreground">
        <RichText text={screen.note} />
      </p>
    )}
  </div>
);

export const PhraseSetView: React.FC<{ screen: PhraseSetScreen }> = ({ screen }) => (
  <div className="space-y-5">
    <ScreenTitle>{screen.title}</ScreenTitle>
    <LessonImage image={screen.image} />
    <div className="space-y-3">
      {screen.phrases.map((phrase, i) => (
        <Card key={i} data-content="" className="flex items-center gap-4">
          <AudioButton audio={phrase.audio} showSlow label={phrase.text} />
          <p className="text-2xl font-bold text-foreground">{phrase.text}</p>
        </Card>
      ))}
    </div>
    {screen.note && (
      <p dir="auto" className="text-muted-foreground">
        <RichText text={screen.note} />
      </p>
    )}
  </div>
);

/** Two forms side by side (C-05), e.g. "She is from Egypt." for Maya and "He is from Brazil." for Leo. */
export const ComparisonView: React.FC<{ screen: ComparisonScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => (
  <div className="space-y-5">
    <ScreenTitle>{screen.title}</ScreenTitle>
    <div className="grid grid-cols-2 gap-3">
      {screen.items.map((item, i) => (
        <Card key={i} className="flex flex-col items-center gap-3 px-3 py-6 text-center">
          {item.label && <Eyebrow>{item.label}</Eyebrow>}
          <p data-content="" className="text-xl font-bold text-foreground">{item.text}</p>
          <AudioButton audio={item.audio} showSlow label={item.label ? `${item.label}: ${item.text}` : item.text} />
        </Card>
      ))}
    </div>
    {screen.note && (
      <p dir="auto" className="text-muted-foreground">
        <RichText text={screen.note} />
      </p>
    )}
    {screen.check && (
      <ChoiceBlock prompt={screen.check.prompt} stimulus={screen.check.stimulus} options={screen.check.options} onResolved={onResolved} />
    )}
  </div>
);

export const NoticeView: React.FC<{ screen: NoticeScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => (
  <div className="space-y-5">
    <ScreenTitle>{screen.title}</ScreenTitle>
    <div className="rounded-3xl border border-info/20 bg-info/5 p-5">
      <p dir="auto" className="text-lg text-foreground/80">
        <RichText text={screen.explanation} />
      </p>
      <div className="mt-4 space-y-3">
        {screen.examples.map((example, i) => (
          <div key={i} data-content="" className="flex items-center gap-3">
            <AudioButton audio={example.audio} size="sm" label={example.text} />
            <p className="text-2xl font-semibold text-foreground">
              <RichText text={highlightSpans(example.text, example.highlight)} className="[&_strong]:text-info" />
            </p>
          </div>
        ))}
      </div>
    </div>
    {screen.check && (
      <ChoiceBlock prompt={screen.check.prompt} stimulus={screen.check.stimulus} options={screen.check.options} onResolved={onResolved} />
    )}
  </div>
);

export const PendingScreenView: React.FC<{ screen: PendingScreen | null }> = ({ screen }) => {
  const t = useTranslations('lesson.player');
  return (
    <Card className="flex flex-col items-center gap-3 py-10 text-center">
      <Construction className="h-8 w-8 text-muted-foreground/80" aria-hidden />
      <p className="font-semibold text-foreground/80">{t('pendingTitle')}</p>
      <p className="text-sm text-muted-foreground">
        {screen ? t.rich('pendingType', { type: screen.type, code: (c) => <bdi dir="ltr">{c}</bdi> }) : t('pendingMissing')}{' '}
        {t('pendingContinue')}
      </p>
    </Card>
  );
};
