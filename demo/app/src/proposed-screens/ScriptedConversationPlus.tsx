// PREVIEW FORK of LanguaCinema web/src/components/course-player/screens/ScriptedConversation.tsx.
// Proposed behaviour, marked "PREVIEW":
//   1. Per-turn phrase help: a learner turn may carry `phrases` (proposed field); they show as
//      hideable chips in the "Your turn" box for that turn only. Chips are hints, not buttons that answer.
//   2. onLearnerReply: tells the host each time the learner replies (e.g. to collapse the setup).
//   3. Honest mode note: if every reply was typed, the end says speaking wasn't checked.
//   4. Speaker reveal (LX-03, A1-C01 Batch B): a character can be shown as "New visitor" until the
//      authored line that introduces them starts displaying (labels and accessible names alike);
//      `onRevealChange` tells the host which speakers are named so far. A retry that starts after
//      the introduction shows the name from the start.
//   5. Narrator lines are a scene divider (an optional label such as "Later"), not a chat bubble,
//      with their own audio button.
//   6. Per-turn instruction (owner decision 29 Nov 2026): a learner turn's optional `instruction`
//      (with optional support text) is shown in the "Your turn" box for that turn only. It says the
//      task, never the answer; it is not a hint and doesn't count as support. `move` stays internal.
//   7. Short-answer guard (tools/short_answer_guard.ts).
//   8. Information Board hooks (A1-C02 Batch C, owner approval 30 Nov 2026): `onTurnStart` when a learner
//      turn begins; `onLine` when a character line displays, with `afterSkip` true when the learner
//      turn just before it was skipped (its reveal is then "with help", never a matched answer).
//      Only reports events; matching, support and reports are unchanged.
import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { classifyAnswer, matchPattern, modelAnswers, withSpelling, type Slots } from '@/lib/course/answerPattern';
import { runtimeLanguageOf } from '@/lib/course/contentLanguage';
import type { TurnOutcome, TurnReport } from '@/lib/course/checkpointScoring';
import { cn } from '@/lib/utils';
import type { LcAudio, LcCharacterTurn, LcLearnerTurn, LcScriptedTurn, LearnerDetails } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { useLessonAudio } from '@/components/course-player/lessonAudioContext';
import { useSpeakerName } from '@/components/course-player/castNames';
import { displayLearnerLanguage, displayLearnerName, displayLearnerPlace } from '@/components/course-player/format';
import { Feedback, PhraseChips, RichText } from '@/components/course-player/ui';
import { AnswerInput, type AnswerVia } from '@/components/course-player/screens/AnswerInput';
import type { SceneDivider, SpeakerReveal } from './types';
import { shortAnswerGuard } from '../../../../tools/short_answer_guard';

// Scripted conversation runtime (D16), shared by guided exchanges, conversation practice and the
// checkpoint conversation. Character lines play in order; each learner turn is matched against its
// patterns (branches first, then accepted, then near misses). Details the learner gives ({name},
// {place}, {language}, {age}, {phone}, {email}) are said back in later {learner_…} lines.
//
// Support ladder (D10) after a miss:
//   practice   — every miss shows the authored hint; "Skip this line" after 2 misses.
//   assessment — the first miss only says "Not quite. Try again." (lesson.conversation.tryAgain); the authored hint comes on the
//                second; "Skip this line" after 3. Each required turn's support is reported for
//                Can-Do scoring (see lib/course/checkpointScoring.ts).
const PAUSE_BETWEEN_LINES_MS = 350;

type Entry =
  | { kind: 'character'; speaker: string; text: string; audio: LcAudio; at: number; masked?: boolean }
  | { kind: 'learner'; text: string; skipped: boolean };

type Support = 'none' | 'retry' | 'hint' | 'model';
const SUPPORT_OUTCOME: Record<Support, TurnOutcome> = { none: 'first_try', retry: 'after_retry', hint: 'after_hint', model: 'after_model' };
const SUPPORT_ORDER: Support[] = ['none', 'retry', 'hint', 'model'];
const moreSupport = (a: Support, b: Support): Support => (SUPPORT_ORDER.indexOf(a) >= SUPPORT_ORDER.indexOf(b) ? a : b);

const isLearnerTurn = (turn: LcScriptedTurn): turn is LcLearnerTurn => 'learner' in turn;

/** The first model answer inside a hint: "Use **I'm from...**: **I'm from Egypt.**" → "I'm from Egypt.". */
const modelAnswer = (hint: string): string | null => modelAnswers(hint)[0] ?? null;

/** Fills any {learner_…} placeholder, or drops one (with a leading comma) while its value isn't known. */
const fillLearnerDetails = (text: string, learner: LearnerDetails): string =>
  text.replace(/(,?\s*)\{learner_(name|place|language|age|phone|email)\}/g, (_, lead: string, key: keyof LearnerDetails) => {
    const value = learner[key];
    return value ? `${lead}${value}` : '';
  });

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const ScriptedConversationPlus: React.FC<{
  inputId: string;
  /** Id of the conversation screen; its language prefix selects speech locale and matching rules. */
  contentId: string;
  turns: LcScriptedTurn[];
  allowTyping: boolean;
  successMessage: string;
  assessment?: boolean;
  /** Start at this turn index (a "try that part again" retry). */
  startAt?: number;
  /** Details from an earlier attempt, for {learner_name} / {learner_place} / {learner_language} lines in a retry. */
  initialLearner?: LearnerDetails;
  /** Called when the conversation ends, with one report per learner turn played. */
  onReport?: (turns: TurnReport[], learner: LearnerDetails) => void;
  onResolved: (firstTryCorrect: boolean) => void;
  /** PREVIEW: called after each learner reply that moves the conversation on. */
  onLearnerReply?: (via: AnswerVia) => void;
  /** PREVIEW (LX-03): names shown only once each character's introduction line displays. */
  reveal?: SpeakerReveal[];
  /** PREVIEW: the speakers named so far (for a header that lists partners). */
  onRevealChange?: (named: string[]) => void;
  /** PREVIEW: labels for narrator scene dividers, by turn index. */
  dividers?: SceneDivider[];
  /** PREVIEW (Information Board): a learner turn begins. */
  onTurnStart?: (turn: LcLearnerTurn) => void;
  /** PREVIEW (Information Board): a character line displays; afterSkip = the learner turn just before was skipped. */
  onLine?: (turn: LcCharacterTurn, afterSkip: boolean) => void;
  /** PREVIEW (L12 review): no visible "Your turn" label (screen readers still hear it). */
  compact?: boolean;
}> = ({ inputId, contentId, turns, allowTyping, successMessage, assessment = false, startAt = 0, initialLearner, onReport, onResolved, onLearnerReply, reveal = [], onRevealChange, dividers = [], onTurnStart, onLine, compact = false }) => {
  const t = useTranslations('lesson');
  const tp = useTranslations('lessonPreview');
  // PREVIEW: per-turn phrase help (hideable) and the way each reply was given.
  const [showPhrases, setShowPhrases] = useState(true);
  const vias = useRef<AnswerVia[]>([]);
  const { play, autoplay } = useLessonAudio();
  const speakerName = useSpeakerName();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [currentTurn, setCurrentTurn] = useState<LcLearnerTurn | null>(null);
  const [hint, setHint] = useState<{ message: string; answer: string; via: AnswerVia } | null>(null);
  const [misses, setMisses] = useState(0);
  const [done, setDone] = useState(false);
  // An opt-in listening reply is concealed until the following learner turn resolves.
  const pendingAudio = useRef<{ turn: LcCharacterTurn; at: number; audio: LcAudio } | null>(null);
  const [audioReady, setAudioReady] = useState(false);
  const [audioStatus, setAudioStatus] = useState<'idle' | 'playing' | 'failed' | 'heard'>('idle');
  const playHidden = async (pending: NonNullable<typeof pendingAudio.current>, slow = false) => {
    setAudioStatus('playing');
    const ok = await play(pending.audio, slow);
    if (!alive.current || pendingAudio.current !== pending) return;
    setAudioStatus(ok ? 'heard' : 'failed');
    if (ok) setAudioReady(true);
  };

  const queue = useRef<LcScriptedTurn[]>(turns); // grows when a branch inserts turns
  const position = useRef(startAt);
  const learner = useRef<LearnerDetails>(initialLearner ?? {});
  const support = useRef<Support>('none'); // support given on the current learner turn
  const reports = useRef<TurnReport[]>([]);
  const firstTryAll = useRef(true);
  const started = useRef(false);
  const alive = useRef(true);
  const bottom = useRef<HTMLDivElement | null>(null);
  const lastSkipped = useRef(false); // PREVIEW: was the learner turn before the next character line skipped?
  const missesBeforeSkip = assessment ? 3 : 2;

  // Keep the newest line and the answer box in view as the conversation grows past the screen.
  useEffect(() => {
    if (entries.length) bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [entries.length, currentTurn, hint, done]);

  /** Plays character turns from `start` until the next learner turn or the end. */
  const runFrom = async (start: number) => {
    for (let i = start; alive.current; i++) {
      position.current = i;
      const turn = queue.current[i];
      if (!turn) {
        setDone(true);
        onReport?.(reports.current, learner.current);
        onResolved(firstTryAll.current);
        return;
      }
      if (isLearnerTurn(turn)) {
        setCurrentTurn(turn);
        onTurnStart?.(turn);
        return;
      }
      const text = fillLearnerDetails(turn.text, learner.current);
      // Lines with the learner's name or place have no fixed audio; the server voices them with the value filled in.
      const audio = turn.audio ?? { text, speaker: turn.speaker };
      const at = turns.indexOf(turn);
      const masked = !assessment && (turn as LcCharacterTurn & { audio_only?: boolean }).audio_only === true;
      setEntries((e) => [...e, { kind: 'character', speaker: turn.speaker, text, audio, at, masked }]);
      if (masked) {
        const pending = { turn, at, audio };
        pendingAudio.current = pending;
        setAudioReady(false);
        setAudioStatus('idle');
        if (autoplay) void playHidden(pending);
        // Present the response control immediately; submission requires completed playback.
        continue;
      }
      onLine?.(turn, lastSkipped.current);
      await play(audio);
      await wait(PAUSE_BETWEEN_LINES_MS);
    }
  };

  useEffect(() => {
    alive.current = true;
    if (!started.current) {
      started.current = true;
      void runFrom(startAt);
    }
    return () => {
      alive.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const moveOn = (learnerText: string, outcome: TurnOutcome, inserts: LcCharacterTurn[]) => {
    const i = position.current;
    if (currentTurn) reports.current.push({ move: currentTurn.learner.move ?? '', required: currentTurn.learner.required, outcome });
    if (inserts.length) queue.current = [...queue.current.slice(0, i + 1), ...inserts, ...queue.current.slice(i + 1)];
    lastSkipped.current = outcome === 'skipped';
    const pending = pendingAudio.current;
    if (pending) {
      pendingAudio.current = null;
      setEntries((e) => e.map((entry) => entry.kind === 'character' && entry.at === pending.at ? { ...entry, masked: false } : entry));
      onLine?.(pending.turn, lastSkipped.current);
      setAudioReady(false);
      setAudioStatus('idle');
    }
    setEntries((e) => [...e, { kind: 'learner', text: learnerText, skipped: outcome === 'skipped' }]);
    setCurrentTurn(null);
    setHint(null);
    setMisses(0);
    support.current = 'none';
    void runFrom(i + 1);
  };

  const submit = (raw: string, via: AnswerVia) => {
    const answer = raw.trim();
    if (!answer || !currentTurn || (pendingAudio.current && !audioReady)) return;
    const spec = currentTurn.learner;
    const options = { contractionSensitive: spec.contraction_sensitive === true, language: runtimeLanguageOf(contentId) };

    let slots: Slots | null = null;
    let inserts: LcCharacterTurn[] = [];
    for (const branch of spec.branches ?? []) {
      slots = matchPattern(branch.if_matches, answer, options);
      if (slots) {
        inserts = branch.insert_turns;
        break;
      }
    }
    // PREVIEW (owner decision 29 Nov 2026): a bare "Yes, I'm." is rejected before the matcher expands it.
    const guard = slots ? null : shortAnswerGuard(answer);
    const outcome = slots ? null : guard ? ({ result: 'near_miss', index: -1, feedback: tp('shortAnswerFull', { full: guard.full }), slots: {} } as const) : classifyAnswer(answer, spec, options);
    if (outcome?.result === 'accepted') slots = outcome.slots;

    if (slots) {
      // Ages, phone numbers and emails are said back exactly as captured; names, places and
      // languages get the capitals English writes them with.
      const spoken: LearnerDetails = { ...slots };
      if (slots.name) spoken.name = displayLearnerName(slots.name);
      if (slots.place) spoken.place = displayLearnerPlace(slots.place);
      if (slots.language) spoken.language = displayLearnerLanguage(slots.language);
      learner.current = { ...learner.current, ...spoken };
      vias.current.push(via);
      onLearnerReply?.(via);
      // Words accepted through the ae/oe/ue/ss fallback are shown in their German spelling.
      moveOn(withSpelling(answer, outcome?.result === 'accepted' ? outcome.spelling : undefined), SUPPORT_OUTCOME[support.current], inserts);
      return;
    }

    firstTryAll.current = false;
    const missNumber = misses + 1;
    if (assessment && missNumber === 1) {
      support.current = moreSupport(support.current, 'retry');
      setHint({ message: t('conversation.tryAgain'), answer, via });
    } else {
      const message = outcome?.result === 'near_miss' ? outcome.feedback : spec.feedback_no_match;
      support.current = moreSupport(support.current, modelAnswer(message) ? 'model' : 'hint');
      setHint({ message, answer, via });
    }
    setMisses(missNumber);
  };

  // PREVIEW (LX-03): which hidden speakers have been introduced so far.
  const revealedAt = (rule: SpeakerReveal) => startAt > rule.at || entries.some((e) => e.kind === 'character' && e.at >= rule.at);
  const shownName = (speaker: string): string => {
    const rule = reveal.find((r) => r.speaker === speaker);
    return rule && !revealedAt(rule) ? rule.before : speakerName(speaker);
  };
  const named = reveal.filter(revealedAt).map((r) => r.speaker).join('|');
  useEffect(() => {
    onRevealChange?.(named ? named.split('|') : []);
  }, [named, onRevealChange]);

  const skip = () => {
    if (!currentTurn) return;
    firstTryAll.current = false;
    moveOn(modelAnswer(currentTurn.learner.feedback_no_match) ?? '…', 'skipped', []);
  };

  return (
    <div className="space-y-5">
      <ol className="space-y-3" aria-live="polite">
        {entries.map((entry, i) =>
          entry.kind === 'character' && entry.speaker === 'narrator' ? (
            // PREVIEW: a scene change, not a character speaking.
            <li key={i} data-scene-divider="" className="space-y-1.5 py-2 text-center">
              <div className="flex items-center gap-3" aria-hidden={!dividers.find((d) => d.at === entry.at)}>
                <span className="h-px flex-1 bg-border" />
                {dividers.find((d) => d.at === entry.at) && (
                  <span data-divider-label="" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <RichText text={dividers.find((d) => d.at === entry.at)!.label} />
                  </span>
                )}
                <span className="h-px flex-1 bg-border" />
              </div>
              <div className="flex items-center justify-center gap-2">
                <AudioButton audio={entry.audio} size="sm" label={entry.text} />
                <p data-content="" className="text-base italic text-muted-foreground">{entry.text}</p>
              </div>
            </li>
          ) : entry.kind === 'character' && entry.masked ? (
            <li key={i} data-audio-only="" className="rounded-2xl border border-border bg-card p-3 space-y-2">
              <p data-speaker-label="" className="text-xs font-semibold text-muted-foreground">{shownName(entry.speaker)}</p>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-white" disabled={audioStatus === 'playing'} onClick={() => { if (pendingAudio.current) void playHidden(pendingAudio.current); }}>{tp('hiddenListen')}</button>
                <button type="button" className="rounded-xl border px-3 py-2 text-sm" disabled={audioStatus === 'playing'} onClick={() => { if (pendingAudio.current) void playHidden(pendingAudio.current, true); }}>{tp('hiddenSlow')}</button>
                <span role="status" className="text-sm text-muted-foreground">{tp(audioStatus === 'playing' ? 'hiddenPlaying' : audioStatus === 'failed' ? 'hiddenUnavailable' : audioStatus === 'heard' ? 'hiddenHeard' : 'hiddenPrompt')}</span>
              </div>
              {currentTurn && <button type="button" className="text-sm underline text-muted-foreground" onClick={() => { firstTryAll.current = false; moveOn('…', 'skipped', []); }}>{tp('hiddenHelp')}</button>}
            </li>
          ) : entry.kind === 'character' ? (
            <li key={i} className="flex items-end gap-2">
              <AudioButton audio={entry.audio} size="sm" label={`${shownName(entry.speaker)}: ${entry.text}`} />
              <div className="max-w-[80%] rounded-2xl rounded-es-md border border-border bg-card px-4 py-2.5 shadow-sm">
                <p data-content="" data-speaker-label="" className="text-xs font-semibold text-muted-foreground">{shownName(entry.speaker)}</p>
                <p data-content="" className="text-lg text-foreground">{entry.text}</p>
              </div>
            </li>
          ) : (
            <li key={i} className="flex justify-end">
              <p
                dir="auto"
                className={cn(
                  'max-w-[80%] rounded-2xl rounded-ee-md px-4 py-2.5 text-lg',
                  entry.skipped ? 'border border-dashed border-primary/35 bg-primary/5 text-primary' : 'bg-primary text-white'
                )}
              >
                <span className="sr-only">{t('conversation.you')} </span>
                {entry.text}
              </p>
            </li>
          )
        )}
      </ol>

      {currentTurn && (
        <div className="space-y-3 rounded-3xl border border-border/80 bg-card p-4 shadow-sm">
          <p className={compact ? 'sr-only' : 'text-sm font-semibold text-muted-foreground'}>{t('conversation.yourTurn')}</p>
          {/* PREVIEW (owner decision 29 Nov 2026): this turn's task, if authored; never the answer. */}
          {(currentTurn.learner as { instruction?: string }).instruction && (
            <p dir="auto" data-turn-instruction="" className="text-base font-semibold text-foreground">
              <RichText text={(currentTurn.learner as { instruction?: string }).instruction ?? ''} />
            </p>
          )}
          {/* PREVIEW: phrase help for this turn only. */}
          {(currentTurn.learner as { phrases?: string[] }).phrases?.length ? (
            <div className="space-y-2">
              {showPhrases && <PhraseChips phrases={(currentTurn.learner as { phrases?: string[] }).phrases} />}
              <button type="button" onClick={() => setShowPhrases((v) => !v)} className="text-sm font-medium text-primary hover:underline">
                {showPhrases ? tp('hidePhrases') : tp('showPhrases')}
              </button>
            </div>
          ) : null}
          {(!pendingAudio.current || audioReady) && <AnswerInput key={`${entries.length}-${misses}`} inputId={inputId} contentId={contentId} allowSpeech={(currentTurn.learner as { transcribe?: boolean }).transcribe !== true} allowTyping={allowTyping} onSubmit={submit} />}
          {hint && (
            <>
              <p className="text-sm text-muted-foreground">
                {hint.via === 'speech' ? t('answer.youSaid') : t('answer.youWrote')}{' '}
                <bdi dir="auto" className="font-medium text-foreground/80">“{hint.answer}”</bdi>
              </p>
              <Feedback tone="retry" message={hint.message}>
                {misses >= missesBeforeSkip && (
                  <button type="button" onClick={skip} className="mt-2 block text-sm font-semibold text-warning-ink underline underline-offset-2">
                    {t('conversation.skipLine')}
                  </button>
                )}
              </Feedback>
            </>
          )}
        </div>
      )}

      {done && (turns.some((t) => !isLearnerTurn(t) && (t as LcCharacterTurn & { audio_only?: boolean }).audio_only) && reports.current.some((r) => r.outcome === 'skipped')
        ? <p role="status" className="rounded-2xl border border-border bg-card p-3 text-sm text-muted-foreground">{tp('hiddenAssistedEnd')}</p>
        : <Feedback tone="correct" message={successMessage} />)}
      {done && vias.current.length > 0 && vias.current.every((v) => v === 'typing') && <p dir="auto" className="text-sm text-muted-foreground">{tp('typedConversation')}</p>}
      {/* Scroll anchor. Its bottom margin keeps the newest line clear of the sticky CTA bar:
          bar height (5.5rem) + spacing (2.5rem) + the device's bottom safe area. */}
      <div ref={bottom} style={{ scrollMarginBottom: 'calc(8rem + env(safe-area-inset-bottom, 0px))' }} aria-hidden />
    </div>
  );
};
