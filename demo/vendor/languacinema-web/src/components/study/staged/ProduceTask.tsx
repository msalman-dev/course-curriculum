'use client';

import React, { useMemo, useState } from 'react';
import { Check, Eye, Keyboard, Lightbulb, Mic, SkipForward, Square } from 'lucide-react';
import { useFormatter, useTranslations } from 'next-intl';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useFeedback } from '@/contexts/ExperienceContext';
import { Button } from '@/components/ui/Button';
import { Feedback } from '@/components/course-player/ui';
import { PlayerAction, PlayerFooter } from '@/components/study/player/PlayerShell';
import { answerKey, contentProps, speechLocale } from '@/lib/languages';
import { matchesModel, targetUsed } from '@/lib/study/stagedLesson';
import type { PartCard, PartCardReviewBody, PartCardReviewVariant } from '@/types';

export interface ProduceResult extends PartCardReviewBody {
  response: string;
}

/**
 * Which taught items an answer used. A card with several `targets` (one answer can
 * show "Could we…" and "leave it up") reports each separately — optional ones only
 * count for themselves, never as missing; otherwise its single
 * `target_pattern`. Form only — this says nothing about whether the meaning fits.
 */
function targetEvidence(card: PartCard, text: string, todaysExpression: string) {
  const targets = card.meta?.targets;
  if (targets?.length) {
    const map: { [itemKey: string]: boolean } = {};
    const missing: string[] = [];
    let required = 0;
    for (const t of targets) {
      const used = targetUsed(t.pattern, text);
      if (used === null) continue;
      map[t.item_key] = used;
      // An optional target (an extra the model shows) is recorded when used, never asked for.
      if (t.optional) continue;
      required++;
      if (!used) missing.push(t.label);
    }
    return { target_used: required ? missing.length === 0 : null, targets: map, missing };
  }
  const used = targetUsed(card.meta?.target_pattern, text);
  return { target_used: used, targets: null, missing: used === false ? [todaysExpression] : [] };
}

interface ProduceTaskProps {
  card: PartCard;
  /** A due review asks the same item in a new context. */
  variant?: PartCardReviewVariant | null;
  /** Conversation turns are lighter: the panel already shows the situation. */
  inPanel?: boolean;
  /** Code of the language being learned (speech recognition, direction of answers and models). */
  languageCode?: string;
  /** Keep the actions inside the task (several tasks on one screen, e.g. the finish's reviews). */
  inline?: boolean;
  onDone: (result: ProduceResult) => void;
}

/**
 * An open answer. The learner writes first; models stay hidden until asked for
 * (asking counts as support). An exact model match is accepted; anything else is
 * compared with two models and a rubric, and the learner judges it. The taught
 * pattern's presence is reported separately from whether the message worked.
 */
export const ProduceTask: React.FC<ProduceTaskProps> = ({ card, variant, inPanel, languageCode, inline, onDone }) => {
  const feedback = useFeedback();
  const inlineActions = inPanel || inline;
  const t = useTranslations('study');
  const format = useFormatter();
  const todays = t('produce.todaysExpression');
  const c = card.content || {};
  const prompt: string = variant?.prompt || c.prompt || '';
  const situation = variant ? variant.situation : inPanel ? null : card.meta?.situation;
  const models = useMemo<string[]>(
    () => [variant?.answer || c.answer, ...(variant?.accepted_answers || c.accepted_answers || [])].filter(Boolean),
    [variant, c.answer, c.accepted_answers]
  );
  const supporting = card.evidence === 'supporting';
  const optional = card.role === 'optional';
  const hint = card.meta?.hint;

  const [value, setValue] = useState('');
  // Speak or type, as in the course player: conversations start on the mic, other tasks on the keyboard.
  const speech = useSpeechRecognition(speechLocale(languageCode));
  const lang = contentProps(languageCode);
  const [via, setVia] = useState<'speech' | 'typing'>(inPanel && speech.supported ? 'speech' : 'typing');
  const [hintShown, setHintShown] = useState(false);
  const [modelShown, setModelShown] = useState(false);
  const [checked, setChecked] = useState(false);
  const [retrying, setRetrying] = useState(false);
  // A model match is confirmed on screen before moving on (as in the course player); the learner continues.
  const [matched, setMatched] = useState<ProduceResult | null>(null);

  const evidence = checked ? targetEvidence(card, value, todays) : null;
  const supported = hintShown || modelShown;

  // After a second miss the learner chooses: try again, or move on (recorded as not yet).
  const [stuck, setStuck] = useState(false);
  const tryAgain = () => {
    setRetrying(true);
    setModelShown(true);
    setChecked(false);
    setStuck(false);
    setValue('');
  };
  // Same everywhere: a first "Not yet" shows the model and asks for another try; a second lets the
  // learner choose. Nothing moves on by itself.
  const notYet = () => {
    feedback.notYet();
    if (!retrying) return tryAgain();
    setStuck(true);
  };

  const finish = (communicated: boolean) =>
    onDone({
      difficulty: communicated && !supported ? 'good' : 'hard',
      correct: communicated,
      communicative: communicated,
      target_used: evidence?.target_used ?? null,
      targets: evidence?.targets ?? null,
      mode: supported ? 'supported' : 'independent',
      response: value.trim(),
    });

  const check = (text = value) => {
    if (!text.trim()) return;
    if (supporting) {
      // Supporting turns (a name, a thank-you) keep the conversation going; they are not assessed.
      onDone({ difficulty: 'good', correct: true, communicative: true, target_used: null, mode: 'independent', response: text.trim() });
      return;
    }
    setValue(text);
    // A model match needs no self-check: it is confirmed right away, as the course player does.
    // A conversation turn moves on at once (the chat keeps the answer); elsewhere the learner continues.
    // The shared model check, or the same text under the language's own letter rules.
    if (matchesModel(models, text) || models.some((m) => answerKey(m, languageCode) === answerKey(text, languageCode))) {
      const supportedNow = hintShown || modelShown;
      const result: ProduceResult = {
        difficulty: supportedNow ? 'hard' : 'good',
        correct: true,
        communicative: true,
        ...(({ target_used, targets }) => ({ target_used, targets }))(targetEvidence(card, text, todays)),
        mode: supportedNow ? 'supported' : 'independent',
        response: text.trim(),
      };
      if (inPanel) onDone(result);
      else setMatched(result);
      return;
    }
    setChecked(true);
  };

  // Outside a conversation the main action sits in the player's bottom bar (one way forward).
  // Conversation turns keep theirs inline: the panel holds several turns and its own footer.
  const primary = (label: React.ReactNode, onClick: () => void, opts: { disabled?: boolean; tone?: 'success' } = {}) =>
    inlineActions ? (
      <Button size="lg" disabled={opts.disabled} onClick={onClick} variant={opts.tone === 'success' ? 'success' : 'default'}>{label}</Button>
    ) : (
      <PlayerAction onClick={onClick} disabled={opts.disabled} tone={opts.tone}>{label}</PlayerAction>
    );

  return (
    <div className="text-start">
      {situation && <p dir="auto" className="mb-1 text-muted-foreground text-start">{situation}</p>}
      {retrying && !checked && (
        <p className="mb-2 rounded-xl border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-foreground">{t('produce.notQuite')}</p>
      )}
      {inPanel ? (
        <p className="font-bold leading-snug text-base">
          {t('produce.yourTurn')} <bdi dir="auto">{prompt}</bdi>
        </p>
      ) : (
        <p dir="auto" className="text-xl font-bold leading-snug text-start">{prompt}</p>
      )}

      {matched ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-muted-foreground">{via === 'speech' ? t('produce.youSaid') : t('produce.youWrote')} <bdi {...lang} className="font-medium text-foreground/80">“{matched.response}”</bdi></p>
          <Feedback tone="correct" message={t('produce.matchOk')}>
            {matched.target_used === false && (
              <p className="mt-1 text-sm text-warning-ink">{t.rich('produce.noExpression', { model: models[0] ?? '', m: (ch) => <bdi {...lang}>“{ch}”</bdi> })}</p>
            )}
            {matched.mode === 'supported' && <p className="mt-1 text-sm text-muted-foreground">{t('produce.usedHelp')}</p>}
          </Feedback>
          {inPanel ? null : primary(t('produce.continue'), () => onDone(matched), { tone: 'success' })}
        </div>
      ) : (<>
      {via === 'speech' && !checked ? (
        <div className="mt-4 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => (speech.listening ? speech.stop() : speech.start((text) => check(text)))}
            aria-label={speech.listening ? t('produce.stopRecording') : t('produce.tapToSpeak')}
            className={`relative grid h-16 w-16 place-items-center rounded-full text-white shadow-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              speech.listening ? 'bg-destructive shadow-destructive/30 focus-visible:ring-destructive/50' : 'bg-primary shadow-primary/30 hover:bg-primary/90 focus-visible:ring-primary/50'
            }`}
          >
            {speech.listening && <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40 motion-reduce:hidden" aria-hidden />}
            {speech.listening ? <Square className="h-6 w-6" aria-hidden /> : <Mic className="h-7 w-7" aria-hidden />}
          </button>
          <p className="text-sm font-medium text-muted-foreground" role="status">{speech.listening ? t('produce.listening') : t('produce.tapToSpeak')}</p>
          {speech.transcript && <p {...lang} className="text-foreground/80">“{speech.transcript}”</p>}
          {speech.error && <p className="text-center text-sm text-warning-ink">{t('produce.speechError')}</p>}
          <button type="button" onClick={() => setVia('typing')} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            <Keyboard className="h-4 w-4" aria-hidden /> {t('produce.typeInstead')}
          </button>
        </div>
      ) : (
        <>
          <textarea
            value={value}
            disabled={checked}
            rows={2}
            {...lang}
            placeholder={t('produce.placeholder')}
            aria-label={t('produce.yourAnswer')}
            className="mt-3 w-full rounded-2xl border-2 border-input bg-card px-4 py-3 text-base text-start focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 disabled:opacity-80"
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !checked) {
                e.preventDefault();
                check();
              }
            }}
          />
          {speech.supported && !checked && (
            <button type="button" onClick={() => setVia('speech')} className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              <Mic className="h-4 w-4" aria-hidden /> {t('produce.speakInstead')}
            </button>
          )}
        </>
      )}

      {(hintShown || modelShown) && !checked && (
        <div className="mt-2 space-y-1 text-sm">
          {hintShown && hint && <p className="text-muted-foreground">{t('produce.hintLabel')} <bdi dir="auto" className="font-medium text-foreground">{hint}</bdi></p>}
          {modelShown && <p className="text-muted-foreground">{t('produce.modelLabel')} <bdi {...lang} className="font-medium text-foreground">{models[0]}</bdi></p>}
        </div>
      )}

      {!checked ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {via === 'typing' && primary(<><Check className="h-4 w-4" aria-hidden /> {inPanel ? t('produce.send') : t('produce.check')}</>, () => check(), { disabled: !value.trim() })}
          {hint && !hintShown && !supporting && (
            <Button size={inlineActions ? 'lg' : 'default'} variant="outline" onClick={() => setHintShown(true)}>
              <Lightbulb className="h-4 w-4" aria-hidden /> {t('produce.hint')}
            </Button>
          )}
          {!modelShown && (
            <Button size={inlineActions ? 'lg' : 'default'} variant="outline" onClick={() => setModelShown(true)}>
              <Eye className="h-4 w-4" aria-hidden /> {t('produce.showModel')}
            </Button>
          )}
          {inPanel && (optional || supporting) && (
            <Button size="lg" variant="ghost" onClick={() => onDone({ difficulty: 'hard', correct: null, mode: 'skipped', response: '' })}>
              <SkipForward className="h-4 w-4 rtl:-scale-x-100" aria-hidden /> {t('produce.skip')}
            </Button>
          )}
          {!supporting && (
            <p className="w-full text-xs text-muted-foreground">{t('produce.modelsHidden')}</p>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3" role="status">
          <p className="font-medium text-foreground/80">{t('produce.compare')}</p>
          <ul className="space-y-1">
            {models.slice(0, 2).map((m) => (
              <li key={m} {...lang} className="rounded-xl bg-muted/60 px-3 py-2 font-medium text-start">{m}</li>
            ))}
          </ul>
          {c.explanation && <p dir="auto" className="whitespace-pre-line text-sm text-muted-foreground text-start">{c.explanation}</p>}
          {evidence && evidence.missing.length > 0 && (
            <p className="text-sm text-warning-ink">
              {t.rich('produce.missing', {
                missing: format.list(evidence.missing, { type: 'disjunction' }),
                model: models[0] ?? '',
                m: (ch) => <bdi {...lang}>“{ch}”</bdi>,
              })}
            </p>
          )}
          {supported && <p className="text-sm text-muted-foreground">{t('produce.usedHelp')}</p>}

          {stuck ? (
            <div className="space-y-3">
              <Feedback tone="retry" message={t('produce.stuck')}>
                <p className="mt-1 text-sm">
                  {t.rich('produce.youCouldSay', { model: models[0] ?? '', m: (ch) => <bdi {...lang} className="font-semibold">“{ch}”</bdi> })}
                </p>
              </Feedback>
              {inlineActions ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Button size="lg" variant="outline" onClick={tryAgain}>{t('produce.tryAgain')}</Button>
                  <Button size="lg" onClick={() => finish(false)}>{inPanel ? t('produce.continueConversation') : t('produce.continue')}</Button>
                </div>
              ) : (
                <>
                  <Button variant="outline" onClick={tryAgain}>{t('produce.tryAgain')}</Button>
                  {primary(t('produce.continue'), () => finish(false))}
                </>
              )}
            </div>
          ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {t('produce.sameJob')} <span className="text-muted-foreground/80">{t('produce.selfCheck')}</span>
            </p>
            {/* The honest self-check: "Not yet" shows a model and asks again; it never moves on. */}
            <SelfCheck inPanel={inlineActions} notYetLabel={t('produce.notYet')} yesLabel={t('produce.yesWorks')} onNotYet={notYet} onYes={() => finish(true)} />
          </div>
          )}
        </div>
      )}
      </>)}
    </div>
  );
};

const SelfCheck: React.FC<{ inPanel?: boolean; notYetLabel: string; yesLabel: string; onNotYet: () => void; onYes: () => void }> = ({
  inPanel, notYetLabel, yesLabel, onNotYet, onYes,
}) => {
  const buttons = (
    <div className="grid w-full grid-cols-2 gap-3">
      <Button size={inPanel ? 'lg' : 'xl'} variant="outline" className="border-warning/40 text-warning-ink hover:bg-warning/10" onClick={onNotYet}>
        {notYetLabel}
      </Button>
      <Button size={inPanel ? 'lg' : 'xl'} variant="success" onClick={onYes}>
        {yesLabel}
      </Button>
    </div>
  );
  return inPanel ? buttons : <PlayerFooter>{buttons}</PlayerFooter>;
};
