'use client';

// Presentation activities (interaction primitive `Presentation`) and the self-paced primitives (`ClipPlayer`,
// `RecordCompare`, `Reveal`). They show content; the learner moves on (a `viewed` attempt) or rates themself.
import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Lightbulb, Mic, Square } from 'lucide-react';
import type { StimulusBlock } from '@languacinema/learning/contracts';
import { Button } from '@/components/ui/Button';
import { PlayerButton } from '@/components/words/AudioButton';
import type { LearningAudio } from '@/components/words/useLearningAudio';
import { LessonImage, RichText } from '@/components/course-player/ui';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { cn } from '@/lib/utils';
import type { LcImage } from '@/types/course';
import type { ActivityInstance } from '@/lib/learning/types';
import { ClipView, type Clip } from './ClipView';
import { RichHtml, StimulusBlocks } from './Stimulus';

type Cfg = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- per-activity config, validated on the server
const NOTE_KINDS = ['explanation', 'grammar', 'pattern', 'usage', 'culture', 'pronunciation', 'vocabulary', 'tip'] as const;
const noteKind = (k: unknown): (typeof NOTE_KINDS)[number] => ((NOTE_KINDS as readonly unknown[]).includes(k) ? (k as (typeof NOTE_KINDS)[number]) : 'explanation');
type AudioBlock = { kind: 'audio'; url: string; slow_url?: string } | null | undefined;

const texts = (blocks: StimulusBlock[]) => blocks.filter((b): b is Extract<StimulusBlock, { kind: 'text' }> => b.kind === 'text');

function Audio({ audio, player, k, size = 'default', label }: { audio: AudioBlock; player: LearningAudio; k: string; size?: 'sm' | 'default' | 'lg'; label?: string }) {
  if (!audio?.url) return null;
  return <PlayerButton player={player} playKey={k} load={async () => mediaUrl(audio.url)} size={size} {...(label ? { label } : {})} />;
}

/** Marked text ("I **usually** take…"), in the content language. */
const Marked: React.FC<{ text: string; lang: string | null; className?: string }> = ({ text, lang, className }) => (
  <p {...contentProps(lang)} className={className}><RichText text={text} /></p>
);

const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => <h2 dir="auto" className="text-2xl font-bold tracking-tight text-foreground">{children}</h2>;
const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => <p dir="auto" className="text-xs font-semibold uppercase tracking-wide text-primary">{children}</p>;

export const PresentationView: React.FC<{ instance: ActivityInstance; lang: string | null; player: LearningAudio }> = ({ instance, lang, player }) => {
  const t = useTranslations('learn.present');
  const c = (instance.interaction.config ?? {}) as Cfg;
  const s = instance.stimulus;
  const [first, ...rest] = texts(s);
  switch (instance.activity) {
    case 'cover':
      return (
        <div className="space-y-4">
          <LessonImage image={c.image as LcImage | null} />
          {c.eyebrow && <Eyebrow>{c.eyebrow}</Eyebrow>}
          {first && <Title>{first.text}</Title>}
          {rest.map((b, i) => <p key={i} dir="auto" className="text-muted-foreground"><RichText text={b.text} /></p>)}
          {Array.isArray(c.features) && c.features.length > 0 && (
            <ul className="space-y-1.5">
              {(c.features as string[]).map((f) => <li key={f} dir="auto" className="flex gap-2 text-foreground"><span className="text-primary" aria-hidden>•</span>{f}</li>)}
            </ul>
          )}
        </div>
      );
    case 'scene':
      return (
        <div className="space-y-4">
          {c.eyebrow && <Eyebrow>{c.eyebrow}</Eyebrow>}
          {first && <Title>{first.text}</Title>}
          <LessonImage image={c.image as LcImage | null} />
          {rest.map((b, i) => <p key={i} dir="auto" className="text-muted-foreground"><RichText text={b.text} /></p>)}
          {Array.isArray(c.lines) && c.lines.length > 0 && (
            <ol className="space-y-2">
              {(c.lines as Cfg[]).map((l) => (
                <li key={l.id} className="flex items-start gap-2 rounded-2xl bg-muted/50 px-3 py-2">
                  <Audio audio={l.audio} player={player} k={`scene-${l.id}`} size="sm" />
                  <span className="min-w-0">
                    <span dir="auto" className="block text-xs font-semibold text-muted-foreground">{l.speaker}</span>
                    <Marked text={l.text} lang={lang} className="text-foreground" />
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      );
    case 'teach_item': {
      if (instance.variant === 'pronunciation_model') {
        const audio = s.find((b) => b.kind === 'audio') as AudioBlock;
        return (
          <div className="space-y-4">
            {first && <Title>{first.text}</Title>}
            {c.instruction && <p dir="auto" className="text-muted-foreground">{c.instruction}</p>}
            <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-4">
              <Audio audio={audio} player={player} k="model" size="lg" label={t('listenModel')} />
              {c.focus?.marked_text && <Marked text={c.focus.marked_text} lang={lang} className="text-xl font-semibold text-foreground" />}
            </div>
            {c.tip && <Tip text={c.tip} />}
          </div>
        );
      }
      const entries = (c.entries ?? []) as Cfg[];
      return (
        <div className="space-y-4">
          {c.label && <Eyebrow>{c.label}</Eyebrow>}
          <LessonImage image={c.image as LcImage | null} />
          <ul className="space-y-3">
            {entries.map((e) => (
              <li key={e.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                <Audio audio={e.audio} player={player} k={`entry-${e.id}`} />
                <span className="min-w-0">
                  <Marked text={e.text} lang={lang} className="text-2xl font-bold text-foreground" />
                  {e.meaning && <span dir="auto" className="block text-muted-foreground">{e.meaning}</span>}
                </span>
              </li>
            ))}
          </ul>
          {c.explanation && <p dir="auto" className="text-foreground"><RichText text={c.explanation} /></p>}
          {c.example?.text && (
            <div className="flex items-center gap-2 rounded-2xl bg-muted/50 px-3 py-2">
              <Audio audio={c.example.audio} player={player} k="example" size="sm" />
              <Marked text={c.example.text} lang={lang} className="text-foreground" />
            </div>
          )}
          {c.note && <Tip text={c.note} />}
        </div>
      );
    }
    case 'notice':
      return instance.variant === 'note' && Array.isArray(c.blocks) ? <NoteView instance={instance} lang={lang} player={player} /> : <NoticeBody instance={instance} lang={lang} player={player} />;
    case 'model_dialogue':
      return (
        <div className="space-y-4">
          {c.title && <Title>{c.title}</Title>}
          {c.instruction && <p dir="auto" className="text-muted-foreground">{c.instruction}</p>}
          <LessonImage image={c.image as LcImage | null} />
          <StimulusBlocks blocks={s} lang={lang} player={player} />
        </div>
      );
    case 'conversation_brief':
      return (
        <div className="space-y-4">
          <StimulusBlocks blocks={s} lang={lang} player={player} />
          {Array.isArray(c.useful_language) && c.useful_language.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-muted-foreground">{t('usefulLanguage')}</p>
              <div className="flex flex-wrap gap-2">
                {(c.useful_language as string[]).map((p) => <span key={p} {...contentProps(lang)} className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">{p}</span>)}
              </div>
            </div>
          )}
        </div>
      );
    default:
      return <StimulusBlocks blocks={s} lang={lang} player={player} />;
  }
};

const Tip: React.FC<{ text: string }> = ({ text }) => (
  <p dir="auto" className="flex gap-2 rounded-2xl bg-info/10 px-4 py-3 text-foreground">
    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-info" aria-hidden />
    <span><RichText text={text} /></span>
  </p>
);

/** A notice's explanation and examples (also shown above its embedded check). */
export const NoticeBody: React.FC<{ instance: ActivityInstance; lang: string | null; player: LearningAudio }> = ({ instance, lang, player }) => {
  const c = (instance.interaction.config ?? {}) as Cfg;
  const blocks = instance.stimulus.filter((b) => b.kind !== 'audio' || !c.embedded_check);
  return (
    <div className="space-y-4">
      <StimulusBlocks blocks={blocks.filter((b) => b.kind === 'text' || b.kind === 'rich')} lang={lang} player={player} />
      {Array.isArray(c.examples) && c.examples.length > 0 && (
        <ul className="space-y-2">
          {(c.examples as Cfg[]).map((e) => (
            <li key={e.id} className="flex items-center gap-2 rounded-2xl bg-muted/50 px-3 py-2">
              <Audio audio={e.audio} player={player} k={`ex-${e.id}`} size="sm" />
              <span className="min-w-0">
                {e.label && <span dir="auto" className="block text-xs font-semibold text-muted-foreground">{e.label}</span>}
                <Marked text={e.text} lang={lang} className="text-foreground" />
              </span>
            </li>
          ))}
        </ul>
      )}
      {c.note && <Tip text={c.note} />}
    </div>
  );
};

/** A Note: title, HTML blocks (approved localization chosen by the server), and for a focus note its lines. */
export const NoteView: React.FC<{ instance: ActivityInstance; lang: string | null; player: LearningAudio; compact?: boolean }> = ({ instance, lang, player, compact }) => {
  const t = useTranslations('learn.note');
  const c = (instance.interaction.config ?? {}) as Cfg;
  const title = texts(instance.stimulus)[0]?.text;
  const clip = instance.stimulus.find((b) => b.kind === 'clip') as Clip | undefined;
  const written = typeof c.language === 'string' ? null : lang; // the server sends the language id; HTML carries dir="auto"
  return (
    <article className={cn('space-y-3', compact && 'rounded-2xl border border-border bg-card p-4')} aria-label={t('note')}>
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t(`kinds.${noteKind(c.kind)}`)}</p>
      {title && <h2 dir="auto" className={cn('font-bold tracking-tight text-foreground', compact ? 'text-lg' : 'text-2xl')}>{title}</h2>}
      {clip && <ClipView clip={clip} lang={lang} focus={(c.anchor_lines as string[]) ?? []} />}
      {((c.blocks ?? []) as Cfg[]).map((b) => (
        <section key={b.id} className={cn(b.kind === 'example' && 'rounded-2xl bg-muted/50 px-4 py-3', b.kind === 'tip' && 'rounded-2xl bg-info/10 px-4 py-3', b.kind === 'structure' && 'rounded-2xl border border-border px-4 py-3')}>
          {b.heading && <h3 dir="auto" className="mb-1 font-semibold text-foreground">{b.heading}</h3>}
          <RichHtml html={String(b.html ?? '')} lang={written} />
        </section>
      ))}
      {Array.isArray(c.media) && c.media.length > 0 && (c.media as string[]).map((u, i) => <Audio key={u} audio={{ kind: 'audio', url: u }} player={player} k={`note-media-${i}`} size="sm" />)}
    </article>
  );
};

/** Exploring the lines of a scene (media_explore); listen-first hides the text until the clip was played. */
export const ClipExplore: React.FC<{ instance: ActivityInstance; lang: string | null; player: LearningAudio; meanings?: Record<string, string | null> }> = ({ instance, lang, player, meanings }) => {
  const c = (instance.interaction.config ?? {}) as Cfg;
  const clip = instance.stimulus.find((b) => b.kind === 'clip') as Clip | undefined;
  const lineMeanings: Record<string, string | null> = { ...meanings };
  for (const l of (c.lines ?? []) as Cfg[]) if (l.meaning) lineMeanings[l.id] = l.meaning;
  return (
    <div className="space-y-3">
      {c.label && <p dir="auto" className="text-sm font-semibold text-muted-foreground">{c.label}</p>}
      {clip ? <ClipView clip={clip} lang={lang} hideText={c.subtitles === 'after_first_listen'} meanings={lineMeanings} /> : null}
      <StimulusBlocks blocks={instance.stimulus.filter((b) => b.kind !== 'clip')} lang={lang} player={player} />
    </div>
  );
};

/** Shadowing: hear the line, record yourself and compare (recording stays in the browser). */
export const RecordCompare: React.FC<{ instance: ActivityInstance; lang: string | null; player: LearningAudio }> = ({ instance, lang, player }) => {
  const t = useTranslations('learn.media');
  const c = (instance.interaction.config ?? {}) as Cfg;
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const supported = typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia;
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const toggle = async () => {
    if (recording) { recorder.current?.stop(); return; }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks: Blob[] = [];
    const r = new MediaRecorder(stream);
    r.ondataavailable = (e) => chunks.push(e.data);
    r.onstop = () => { stream.getTracks().forEach((tr) => tr.stop()); setUrl(URL.createObjectURL(new Blob(chunks))); setRecording(false); };
    recorder.current = r;
    r.start();
    setRecording(true);
  };
  return (
    <div className="space-y-4">
      <StimulusBlocks blocks={instance.stimulus} lang={lang} player={player} />
      {c.line && <Marked text={String(c.line)} lang={lang} className="text-lg font-semibold text-foreground" />}
      {supported ? (
        <div className="flex flex-wrap items-center gap-2">
          <Button variant={recording ? 'destructive' : 'secondary'} onClick={() => void toggle().catch(() => setRecording(false))} aria-pressed={recording}>
            {recording ? <Square className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
            {recording ? t('stopRecording') : t('recordYourself')}
          </Button>
          {url && <audio controls src={url} className="h-10" aria-label={t('yourRecording')} />}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{t('recordingUnavailable')}</p>
      )}
    </div>
  );
};
