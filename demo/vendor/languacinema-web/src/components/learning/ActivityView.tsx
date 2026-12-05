'use client';

// One activity instance on one screen (ARCHITECTURE.md §7): what it shows, the answer primitive, the server's
// outcome, retries, the self-check after an unverified answer, and (reviews) the grade. Exactly one way forward
// sits in the player's bottom bar; a "not yet" never advances on its own.
import React, { useEffect, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import type { Grade } from '@languacinema/learning/contracts';
import { Button } from '@/components/ui/Button';
import { PlayerAction, PlayerFooter } from '@/components/study/player/PlayerShell';
import { useLearningAudio } from '@/components/words/useLearningAudio';
import { useFeedback } from '@/contexts/ExperienceContext';
import { useToast } from '@/contexts/ToastContext';
import { learningApi, type LearningApiError } from '@/lib/learning/api';
import { useAttempt, type Answer } from '@/lib/learning/useAttempt';
import type { ActivityInstance, ActivityOutcome } from '@/lib/learning/types';
import { cn } from '@/lib/utils';
import {
  BinaryJudgeInput,
  ChoiceListInput,
  ClozeInput,
  PairMatcherInput,
  SpeechInput,
  TextAnswerInput,
  TileBoardInput,
  TokenPickerInput,
  type InputProps,
} from './AnswerInputs';
import { OutcomePanel } from './OutcomePanel';
import { ClipExplore, NoticeBody, PresentationView, RecordCompare } from './Presentation';
import { StimulusBlocks } from './Stimulus';
import { afterLines } from '@/lib/learning/afterLines';

const INPUTS: Record<string, React.FC<InputProps>> = {
  ChoiceList: ChoiceListInput,
  ClozeLine: ClozeInput,
  TileBoard: TileBoardInput,
  TextAnswer: TextAnswerInput,
  SpeechAnswer: SpeechInput,
  ConversationRunner: SpeechInput,
  TokenPicker: TokenPickerInput,
  PairMatcher: PairMatcherInput,
  BinaryJudge: BinaryJudgeInput,
};
/** Primitives the learner reads, watches or listens to, then moves on from (a `viewed` attempt). */
const SELF_PACED = new Set(['Presentation', 'ClipPlayer', 'RecordCompare']);
const FINISHED = new Set(['correct', 'viewed', 'self_rated', 'skipped']);

export interface ActivityViewProps {
  instance: ActivityInstance;
  lang: string | null;
  /** First-try answers in a row (sounds and the streak badge). */
  streak?: number;
  /** Called once the learner moves on: the last outcome, and (reviews) the grade given. */
  onFinished: (outcome: ActivityOutcome, grade?: Grade) => void;
  /** Called with every outcome the server returns (first tries and retries), e.g. to add up its reward. */
  onAttempt?: (outcome: ActivityOutcome) => void;
  /** Label of the forward action after the activity (e.g. "Next stage"). */
  continueLabel?: string;
  /** Translations of a media lesson's lines, by line id (line exploration). */
  lineMeanings?: Record<string, string | null>;
}

export const ActivityView: React.FC<ActivityViewProps> = ({ instance, lang, streak = 0, onFinished, onAttempt, continueLabel, lineMeanings }) => {
  const t = useTranslations('learn.player');
  const feedback = useFeedback();
  const tAudio = useTranslations('vocabulary.toast');
  const toast = useToast();
  // The same message as the dictionary pages when a sound can't be played (never silent).
  const player = useLearningAudio((reason) => toast.error(reason === 'unavailable' ? tAudio('audioFailed') : tAudio('playFailed')));
  const { submit, submitting, error, local } = useAttempt(instance);
  const [draft, setDraft] = useState<Answer | null>(null);
  const [outcome, setOutcome] = useState<ActivityOutcome | null>(null);
  const [round, setRound] = useState(0);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState<LearningApiError | null>(null);
  const primitive = instance.interaction.primitive;
  const selfPaced = SELF_PACED.has(primitive) || (instance.answer.methods.length === 1 && instance.answer.methods[0] === 'self' && primitive !== 'Reveal');
  const embeddedCheck = primitive === 'ChoiceList' && (instance.interaction.config as { embedded_check?: boolean })?.embedded_check;
  const after = afterLines(instance);

  // Each outcome is heard and felt once, when it arrives.
  useEffect(() => {
    if (!outcome || outcome.result === 'viewed') return;
    if (outcome.result === 'correct') feedback.correct(streak + 1);
    else if (outcome.result === 'near_miss' || outcome.result === 'incorrect') feedback.notYet();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per outcome
  }, [outcome]);

  const send = async (answer: Answer) => {
    const o = await submit(answer);
    if (!o) return;
    onAttempt?.(o);
    setOutcome(o);
    // Content the learner only reads or watches moves on as soon as it's recorded.
    if (o.result === 'viewed') onFinished(o);
  };

  const needsGrade = !!outcome?.review && outcome.review.allowed_grades.length > 0;
  const finished = !!outcome && (FINISHED.has(outcome.result) || !outcome.can_retry);
  const selfCheck = !!outcome && outcome.result === 'unverified' && outcome.can_retry && instance.answer.methods.includes('self');
  const verdict = outcome ? (outcome.result === 'correct' ? 'correct' : outcome.result === 'near_miss' || outcome.result === 'incorrect' ? 'wrong' : null) : local === 'correct' ? 'correct' : local ? 'wrong' : null;

  const grade = async (g: Grade) => {
    if (!outcome) return;
    setGrading(true);
    setGradeError(null);
    try {
      await learningApi.grade(outcome.attempt_id, g);
      onFinished(outcome, g);
    } catch (err) {
      setGradeError(err as LearningApiError);
    } finally {
      setGrading(false);
    }
  };

  const Input = INPUTS[primitive] as React.FC<InputProps> | undefined;
  const inputProps: InputProps = { instance, lang, disabled: submitting || !!outcome, verdict, onDraft: setDraft };

  return (
    <div className="space-y-5" data-instance={instance.instance_id} data-activity={`${instance.activity}.${instance.variant}`} data-primitive={primitive} data-feedback-mode={instance.feedback_mode}>
      {primitive === 'Presentation' && <PresentationView instance={instance} lang={lang} player={player} />}
      {primitive === 'ClipPlayer' && <ClipExplore instance={instance} lang={lang} player={player} meanings={lineMeanings} />}
      {primitive === 'RecordCompare' && <RecordCompare instance={instance} lang={lang} player={player} />}
      {primitive === 'Reveal' && <StimulusBlocks blocks={instance.stimulus} lang={lang} player={player} />}
      {Input && (
        <>
          {embeddedCheck ? <NoticeBody instance={instance} lang={lang} player={player} /> : <StimulusBlocks blocks={instance.stimulus} lang={lang} player={player} />}
          {primitive === 'ConversationRunner' && <ConversationHelp instance={instance} />}
          <SupportHints instance={instance} />
          <div key={round}>{<Input {...inputProps} />}</div>
        </>
      )}
      {!Input && !selfPaced && primitive !== 'Reveal' && <p role="alert" className="text-muted-foreground">{t('unsupported')}</p>}
      {primitive === 'Reveal' && !outcome && <p className="text-muted-foreground">{t('revealPrompt')}</p>}

      {outcome && <OutcomePanel outcome={outcome} lang={lang} />}
      {/* The dialogue goes on once the answer is finished: closing lines, a follow-up. */}
      {outcome && finished && after.length > 0 && (
        <div data-after-lines="">
          <StimulusBlocks blocks={[{ kind: 'dialogue', turns: after }]} lang={lang} player={player} />
        </div>
      )}
      {(error || gradeError) && (
        <p role="alert" className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-foreground">{t('error')} {(error ?? gradeError)?.message}</p>
      )}

      {/* The one way forward. */}
      {!outcome && selfPaced && <PlayerAction onClick={() => void send({ method: 'self', value: { none: true } })} loading={submitting}>{continueLabel ?? t('continue')}</PlayerAction>}
      {!outcome && primitive === 'Reveal' && <SelfRating onRate={(r) => void send({ method: 'self', value: { self_rating: r } })} disabled={submitting} />}
      {!outcome && Input && <PlayerAction onClick={() => draft && void send(draft)} disabled={!draft} loading={submitting}>{t('check')}</PlayerAction>}
      {selfCheck && <SelfRating prompt={t('selfCheckPrompt')} onRate={(r) => void send({ method: 'self', value: { self_rating: r } })} disabled={submitting} />}
      {outcome && !selfCheck && !finished && (
        <PlayerAction autoFocus onClick={() => { setOutcome(null); setDraft(null); setRound((r) => r + 1); }}>{t('tryAgain')}</PlayerAction>
      )}
      {outcome && finished && outcome.result !== 'viewed' && (needsGrade
        ? <GradeBar outcome={outcome} onGrade={(g) => void grade(g)} disabled={grading} />
        : <PlayerAction autoFocus tone={outcome.result === 'correct' ? 'success' : 'default'} onClick={() => onFinished(outcome)}>{continueLabel ?? t('continue')}</PlayerAction>)}
    </div>
  );
};

/** Support the learner can use (frame, keywords); a hint costs a support mark. */
const SupportHints: React.FC<{ instance: ActivityInstance }> = ({ instance }) => {
  const t = useTranslations('learn.answer');
  const s = (instance.support ?? {}) as Record<string, string | undefined>;
  const shown = (['frame', 'keywords'] as const).filter((k) => s[k]);
  if (!shown.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {shown.map((k) => (
        <span key={k} className="rounded-full bg-info/10 px-3 py-1 text-sm text-foreground">
          <span className="font-semibold">{t(k)}:</span> <span dir="auto">{s[k]}</span>
        </span>
      ))}
    </div>
  );
};

const ConversationHelp: React.FC<{ instance: ActivityInstance }> = ({ instance }) => {
  const t = useTranslations('learn.answer');
  const c = (instance.interaction.config ?? {}) as { goal?: string; move?: string; phrase_bank?: string[]; turn?: number; turns?: number };
  return (
    <div className="space-y-2 rounded-2xl bg-primary/5 px-4 py-3">
      {typeof c.turn === 'number' && typeof c.turns === 'number' && <p className="text-xs font-semibold text-primary">{t('turnOf', { n: c.turn + 1, total: c.turns })}</p>}
      {c.move && <p dir="auto" className="text-foreground"><span className="font-semibold">{t('yourTurn')}</span> {c.move}</p>}
      {c.phrase_bank && c.phrase_bank.length > 0 && <div className="flex flex-wrap gap-1.5">{c.phrase_bank.map((p) => <span key={p} dir="auto" className="rounded-full bg-card px-2.5 py-0.5 text-sm">{p}</span>)}</div>}
    </div>
  );
};

const SelfRating: React.FC<{ onRate: (rating: 1 | 2 | 3) => void; disabled: boolean; prompt?: string }> = ({ onRate, disabled, prompt }) => {
  const t = useTranslations('learn.player');
  return (
    <PlayerFooter>
      <div className="w-full space-y-2">
        {prompt && <p className="text-center text-sm text-muted-foreground">{prompt}</p>}
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" size="lg" disabled={disabled} onClick={() => onRate(1)}>{t('selfNo')}</Button>
          <Button variant="outline" size="lg" disabled={disabled} onClick={() => onRate(2)}>{t('selfPartly')}</Button>
          <Button size="lg" disabled={disabled} onClick={() => onRate(3)}>{t('selfYes')}</Button>
        </div>
      </div>
    </PlayerFooter>
  );
};

/** Review grades with the next due time of each (the server's preview); the suggested one stands out. */
const GradeBar: React.FC<{ outcome: ActivityOutcome; onGrade: (g: Grade) => void; disabled: boolean }> = ({ outcome, onGrade, disabled }) => {
  const t = useTranslations('learn.grade');
  const format = useFormatter();
  const r = outcome.review!;
  const label = { 1: t('again'), 2: t('hard'), 3: t('good'), 4: t('easy') } as const;
  return (
    <PlayerFooter>
      <div className="grid w-full gap-2" style={{ gridTemplateColumns: `repeat(${r.allowed_grades.length}, minmax(0, 1fr))` }}>
        {r.allowed_grades.map((g) => (
          <Button key={g} size="lg" variant={g === r.suggested_grade ? 'default' : 'outline'} autoFocus={g === r.suggested_grade} disabled={disabled} onClick={() => onGrade(g)} className={cn('h-auto flex-col gap-0 py-2')} data-grade={g}>
            <span>{label[g]}</span>
            {r.intervals[String(g)] && <span className="text-xs font-normal opacity-80">{format.relativeTime(new Date(r.intervals[String(g)]!))}</span>}
          </Button>
        ))}
      </div>
    </PlayerFooter>
  );
};
