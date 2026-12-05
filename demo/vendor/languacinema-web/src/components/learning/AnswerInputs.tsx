'use client';

// The answer primitives of ActivityInstance.interaction (ARCHITECTURE.md §8.3). Each one reports a draft answer
// (method + value with the instance's stable ids) to ActivityView, which owns the screen's one action.
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Mic, Square, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { RichText } from '@/components/course-player/ui';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { contentProps, speechLocale } from '@/lib/languages';
import { cn } from '@/lib/utils';
import type { Answer } from '@/lib/learning/useAttempt';
import type { ActivityInstance } from '@/lib/learning/types';

type Cfg = Record<string, unknown>;
export interface InputProps {
  instance: ActivityInstance;
  lang: string | null;
  disabled: boolean;
  /** The last verdict on this instance, to colour the learner's choice. */
  verdict: 'correct' | 'wrong' | null;
  onDraft: (answer: Answer | null) => void;
}
const cfg = (i: ActivityInstance) => (i.interaction.config ?? {}) as Cfg;
const items = (v: unknown) => (Array.isArray(v) ? (v as Array<{ id: string; text: string }>) : []);

const Choice: React.FC<{ id: string; selected: boolean; verdict: InputProps['verdict']; disabled: boolean; onClick: () => void; children: React.ReactNode; lang: string | null }> = ({ id, selected, verdict, disabled, onClick, children, lang }) => (
  <button
    type="button"
    data-option={id}
    onClick={onClick}
    disabled={disabled}
    aria-pressed={selected}
    className={cn(
      'flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-start text-base transition-colors disabled:cursor-default',
      !selected && 'border-border bg-card hover:border-primary/40',
      selected && !verdict && 'border-primary bg-primary/5',
      selected && verdict === 'correct' && 'border-success bg-success/10',
      selected && verdict === 'wrong' && 'border-warning bg-warning/10'
    )}
  >
    <span {...contentProps(lang)} className="min-w-0 flex-1 text-foreground"><RichText text={String(children)} /></span>
    {selected && verdict === 'correct' && <Check className="h-5 w-5 text-success" aria-hidden />}
    {selected && verdict === 'wrong' && <X className="h-5 w-5 text-warning-ink" aria-hidden />}
  </button>
);

export const ChoiceListInput: React.FC<InputProps> = ({ instance, lang, disabled, verdict, onDraft }) => {
  const c = cfg(instance);
  const [picked, setPicked] = useState<string | null>(null);
  const contextLines = (c.context_lines as string[] | undefined) ?? [];
  return (
    <div className="space-y-3">
      {contextLines.length > 0 && (
        <ul className="space-y-1 rounded-2xl bg-muted/50 px-4 py-3">
          {contextLines.map((l, i) => <li key={i} {...contentProps(lang)} className="text-foreground">{l}</li>)}
        </ul>
      )}
      <div className="space-y-2" role="group">
        {items(c.options).map((o) => (
          <Choice key={o.id} id={o.id} lang={lang} selected={picked === o.id} verdict={picked === o.id ? verdict : null} disabled={disabled} onClick={() => { setPicked(o.id); onDraft({ method: 'choice', value: { option_id: o.id } }); }}>
            {o.text}
          </Choice>
        ))}
      </div>
    </div>
  );
};

/** A frame with ___ gaps, filled from options, a word bank or typing (gaps are composed by the server). */
export const ClozeInput: React.FC<InputProps> = ({ instance, lang, disabled, verdict, onDraft }) => {
  const t = useTranslations('learn.answer');
  const c = cfg(instance);
  const frame = String(c.frame ?? '');
  const parts = frame.split(/_{3,}/);
  const gapCount = Math.max(1, parts.length - 1);
  const options = items(c.options);
  const choice = options.length > 0 && instance.answer.methods.includes('choice');
  const bank = (c.bank as string[] | undefined) ?? [];
  const [gaps, setGaps] = useState<string[]>(() => Array.from({ length: gapCount }, () => ''));
  const [picked, setPicked] = useState<string | null>(null);
  const setGap = (i: number, v: string) => {
    const next = gaps.map((g, j) => (j === i ? v : g));
    setGaps(next);
    onDraft(next.every((g) => g.trim()) ? { method: 'typed', value: { gaps: next.map((g) => g.trim()) } } : null);
  };
  const shown = choice ? [options.find((o) => o.id === picked)?.text ?? ''] : gaps;
  return (
    <div className="space-y-4">
      <p {...contentProps(lang)} className="text-xl font-semibold leading-loose text-foreground">
        {parts.map((p, i) => (
          <React.Fragment key={i}>
            <RichText text={p} />
            {i < parts.length - 1 && (choice ? (
              <span className={cn('mx-1 inline-block min-w-16 border-b-2 px-1 text-center', shown[0] ? 'border-primary text-primary' : 'border-muted-foreground/40')}>{shown[0] || ' '}</span>
            ) : (
              <Input
                aria-label={t('gap', { n: i + 1 })}
                value={gaps[i] ?? ''}
                disabled={disabled}
                onChange={(e) => setGap(i, e.target.value)}
                className={cn('mx-1 inline-block h-10 w-36 align-baseline', verdict === 'correct' && 'border-success', verdict === 'wrong' && 'border-warning')}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                {...contentProps(lang)}
              />
            ))}
          </React.Fragment>
        ))}
      </p>
      {choice && (
        <div className="grid grid-cols-2 gap-2">
          {options.map((o) => (
            <Choice key={o.id} id={o.id} lang={lang} selected={picked === o.id} verdict={picked === o.id ? verdict : null} disabled={disabled} onClick={() => { setPicked(o.id); onDraft({ method: 'choice', value: { option_id: o.id } }); }}>
              {o.text}
            </Choice>
          ))}
        </div>
      )}
      {!choice && bank.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label={t('wordBank')}>
          {bank.map((w) => (
            <Button key={w} variant="outline" size="sm" disabled={disabled} onClick={() => { const i = gaps.findIndex((g) => !g.trim()); setGap(i < 0 ? gapCount - 1 : i, w); }}>
              <span {...contentProps(lang)}>{w}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

/** Tap tiles (words, dialogue turns, events or letters) into order. */
export const TileBoardInput: React.FC<InputProps> = ({ instance, lang, disabled, verdict, onDraft }) => {
  const t = useTranslations('learn.answer');
  const c = cfg(instance);
  const tiles = items(c.tiles);
  const unit = String(c.unit ?? 'word');
  const method = instance.answer.methods.includes('letters') ? 'letters' : 'tiles';
  const [order, setOrder] = useState<string[]>([]);
  const stack = unit === 'turn' || unit === 'event';
  const update = (next: string[]) => {
    setOrder(next);
    onDraft(next.length === tiles.length ? { method, value: { order: next } } : null);
  };
  const text = (id: string) => tiles.find((x) => x.id === id)?.text ?? '';
  const tileClass = 'rounded-xl border-2 border-border bg-card px-3 py-2 text-base font-medium text-foreground shadow-sm transition-colors hover:border-primary/40 disabled:opacity-40';
  return (
    <div className="space-y-4">
      <div
        aria-label={t('yourAnswer')}
        data-tile-answer=""
        className={cn('flex min-h-16 flex-wrap gap-2 rounded-2xl border-2 border-dashed p-3', stack && 'flex-col', verdict === 'correct' ? 'border-success bg-success/5' : verdict === 'wrong' ? 'border-warning bg-warning/5' : 'border-border')}
      >
        {order.length === 0 && <span className="text-sm text-muted-foreground">{t('tapTiles')}</span>}
        {order.map((id) => (
          <button key={id} type="button" disabled={disabled} onClick={() => update(order.filter((x) => x !== id))} className={cn(tileClass, 'border-primary/40', stack && 'text-start')}>
            <span {...contentProps(lang)}>{text(id)}</span>
          </button>
        ))}
      </div>
      <div data-tile-pool="" className={cn('flex flex-wrap gap-2', stack && 'flex-col')}>
        {tiles.filter((x) => !order.includes(x.id)).map((x) => (
          <button key={x.id} type="button" data-tile={x.id} disabled={disabled} onClick={() => update([...order, x.id])} className={cn(tileClass, stack && 'text-start')}>
            <span {...contentProps(lang)}>{x.text}</span>
          </button>
        ))}
      </div>
      {order.length > 0 && !disabled && <Button variant="ghost" size="sm" onClick={() => update([])}>{t('clear')}</Button>}
    </div>
  );
};

/** Speech, with typing (and a self-report) where the instance allows them. */
export const SpeechInput: React.FC<InputProps & { allowTyping?: boolean }> = ({ instance, lang, disabled, onDraft, allowTyping = true }) => {
  const t = useTranslations('learn.answer');
  const locale = speechLocale(lang);
  const speech = useSpeechRecognition(locale);
  const canSpeak = instance.answer.methods.includes('spoken') && speech.supported;
  const canType = allowTyping && instance.answer.methods.includes('typed');
  const [mode, setMode] = useState<'speak' | 'type'>(canSpeak ? 'speak' : 'type');
  const [heard, setHeard] = useState('');
  const [typed, setTyped] = useState('');
  if (mode === 'type' && canType) {
    return (
      <div className="space-y-2">
        <Textarea
          aria-label={t('typeHere')}
          placeholder={t('typeHere')}
          value={typed}
          maxLength={instance.answer.max_chars || undefined}
          disabled={disabled}
          rows={2}
          onChange={(e) => { setTyped(e.target.value); onDraft(e.target.value.trim() ? { method: 'typed', value: { text: e.target.value.trim() } } : null); }}
          {...contentProps(lang)}
        />
        {canSpeak && <Button variant="ghost" size="sm" onClick={() => { setMode('speak'); onDraft(null); }}>{t('speakInstead')}</Button>}
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-3">
      {canSpeak ? (
        <Button
          variant={speech.listening ? 'destructive' : 'default'}
          size="lg"
          disabled={disabled}
          aria-pressed={speech.listening}
          onClick={() => {
            if (speech.listening) { speech.stop(); return; }
            speech.start((text) => { setHeard(text); onDraft(text ? { method: 'spoken', value: { transcript: text, locale, engine: 'web-speech' } } : null); });
          }}
        >
          {speech.listening ? <Square className="h-5 w-5" aria-hidden /> : <Mic className="h-5 w-5" aria-hidden />}
          {speech.listening ? t('stop') : heard ? t('speakAgain') : t('speak')}
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground">{t('speechUnavailable')}</p>
      )}
      <p role="status" aria-live="polite" {...contentProps(lang)} className="min-h-6 text-center text-lg text-foreground">{speech.listening ? speech.transcript || t('listening') : heard}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {canType && <Button variant="ghost" size="sm" onClick={() => { setMode('type'); onDraft(null); }}>{t('typeInstead')}</Button>}
        {instance.answer.methods.includes('self') && (
          <Button variant="ghost" size="sm" disabled={disabled} onClick={() => onDraft({ method: 'self', value: { self_rating: 3 } })}>{t('iSaidIt')}</Button>
        )}
      </div>
    </div>
  );
};

/** Typed answers (with letter tiles when the instance offers them, and speech where allowed). */
export const TextAnswerInput: React.FC<InputProps> = (props) => {
  const { instance, lang, disabled, verdict, onDraft } = props;
  const t = useTranslations('learn.answer');
  const c = cfg(instance);
  const letters = items(c.letters);
  const [useLetters, setUseLetters] = useState(false);
  const [text, setText] = useState('');
  if (useLetters && letters.length) return <TileBoardInput {...props} instance={{ ...instance, interaction: { primitive: 'TileBoard', config: { tiles: letters, unit: 'letter' } } }} />;
  const long = instance.answer.max_chars > 200;
  const field = {
    'aria-label': t('typeHere'),
    placeholder: t('typeHere'),
    value: text,
    maxLength: instance.answer.max_chars || undefined,
    disabled,
    autoComplete: 'off',
    autoCapitalize: 'off',
    spellCheck: false,
    className: cn(verdict === 'correct' && 'border-success', verdict === 'wrong' && 'border-warning'),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setText(e.target.value); onDraft(e.target.value.trim() ? { method: 'typed', value: { text: e.target.value.trim() } } : null); },
    ...contentProps(lang),
  };
  return (
    <div className="space-y-2">
      {long ? <Textarea {...field} rows={3} /> : <Input {...field} className={cn('h-12 text-lg', field.className)} />}
      <div className="flex flex-wrap gap-2">
        {letters.length > 0 && instance.answer.methods.includes('letters') && <Button variant="ghost" size="sm" onClick={() => { setUseLetters(true); onDraft(null); }}>{t('useLetters')}</Button>}
        {instance.answer.methods.includes('spoken') && <SpeechToggle {...props} />}
      </div>
    </div>
  );
};

const SpeechToggle: React.FC<InputProps> = (props) => {
  const t = useTranslations('learn.answer');
  const [open, setOpen] = useState(false);
  if (!open) return <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>{t('speakInstead')}</Button>;
  return <SpeechInput {...props} allowTyping={false} />;
};

/** Find the wrong word (and fix it, in find_and_fix). */
export const TokenPickerInput: React.FC<InputProps> = ({ instance, lang, disabled, verdict, onDraft }) => {
  const t = useTranslations('learn.answer');
  const tokens = items(cfg(instance).tokens);
  const fix = instance.variant === 'find_and_fix';
  const [picked, setPicked] = useState<string | null>(null);
  const [correction, setCorrection] = useState('');
  useEffect(() => {
    if (!picked) return onDraft(null);
    onDraft({ method: 'token', value: fix && correction.trim() ? { token_id: picked, correction: correction.trim() } : { token_id: picked } });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onDraft is a setter
  }, [picked, correction, fix]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{t('pickWrongWord')}</p>
      <div {...contentProps(lang)} className="flex flex-wrap gap-2">
        {tokens.map((tk) => (
          <button
            key={tk.id}
            type="button"
            data-token={tk.id}
            disabled={disabled}
            aria-pressed={picked === tk.id}
            onClick={() => setPicked(tk.id)}
            className={cn('rounded-xl border-2 px-3 py-2 text-lg', picked === tk.id ? (verdict === 'correct' ? 'border-success bg-success/10' : verdict === 'wrong' ? 'border-warning bg-warning/10' : 'border-primary bg-primary/5') : 'border-border bg-card hover:border-primary/40')}
          >
            {tk.text}
          </button>
        ))}
      </div>
      {fix && picked && <Input aria-label={t('correction')} placeholder={t('correction')} value={correction} disabled={disabled} onChange={(e) => setCorrection(e.target.value)} {...contentProps(lang)} />}
    </div>
  );
};

/** Match each item on the start side with one on the end side. */
export const PairMatcherInput: React.FC<InputProps> = ({ instance, lang, disabled, verdict, onDraft }) => {
  const t = useTranslations('learn.answer');
  const c = cfg(instance);
  const left = items(c.left);
  const right = items(c.right);
  const [pairs, setPairs] = useState<Array<[string, string]>>([]);
  const [from, setFrom] = useState<string | null>(null);
  const pairedLeft = new Set(pairs.map((p) => p[0]));
  const pairedRight = new Set(pairs.map((p) => p[1]));
  const pair = (r: string) => {
    if (!from) return;
    const next = [...pairs.filter((p) => p[0] !== from && p[1] !== r), [from, r] as [string, string]];
    setPairs(next);
    setFrom(null);
    onDraft(next.length === left.length ? { method: 'pairs', value: { pairs: next } } : null);
  };
  const index = useMemo(() => new Map(pairs.map((p, i) => [p[0], i] as const)), [pairs]);
  const indexRight = useMemo(() => new Map(pairs.map((p, i) => [p[1], i] as const)), [pairs]);
  const cell = (selected: boolean, paired: boolean) => cn('w-full rounded-xl border-2 px-3 py-2 text-start transition-colors', selected ? 'border-primary bg-primary/5' : paired ? (verdict === 'correct' ? 'border-success bg-success/5' : verdict === 'wrong' ? 'border-warning bg-warning/5' : 'border-primary/30 bg-muted/40') : 'border-border bg-card hover:border-primary/40');
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">{t('matchPairs')}</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          {left.map((l) => (
            <button key={l.id} type="button" data-pair-left={l.id} disabled={disabled} onClick={() => setFrom(l.id)} className={cell(from === l.id, pairedLeft.has(l.id))}>
              <span {...contentProps(lang)} className="text-foreground">{l.text}</span>
              {index.has(l.id) && <span className="ms-2 text-xs text-muted-foreground">{index.get(l.id)! + 1}</span>}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((r) => (
            <button key={r.id} type="button" data-pair-right={r.id} disabled={disabled || !from} onClick={() => pair(r.id)} className={cell(false, pairedRight.has(r.id))}>
              <span dir="auto" className="text-foreground">{r.text}</span>
              {indexRight.has(r.id) && <span className="ms-2 text-xs text-muted-foreground">{indexRight.get(r.id)! + 1}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/** True or false: does the second line match the first? */
export const BinaryJudgeInput: React.FC<InputProps> = ({ disabled, verdict, onDraft }) => {
  const t = useTranslations('learn.answer');
  const [picked, setPicked] = useState<'true' | 'false' | null>(null);
  const choose = (v: 'true' | 'false') => { setPicked(v); onDraft({ method: 'binary', value: { option_id: v } }); };
  const cls = (v: 'true' | 'false') => cn('h-16 flex-1 rounded-2xl border-2 text-lg font-semibold', picked === v ? (verdict === 'correct' ? 'border-success bg-success/10' : verdict === 'wrong' ? 'border-warning bg-warning/10' : 'border-primary bg-primary/5') : 'border-border bg-card');
  return (
    <div className="flex gap-3">
      <button type="button" data-binary="true" disabled={disabled} className={cls('true')} onClick={() => choose('true')}>{t('matches')}</button>
      <button type="button" data-binary="false" disabled={disabled} className={cls('false')} onClick={() => choose('false')}>{t('doesNotMatch')}</button>
    </div>
  );
};
