// PREVIEW FORK of NoticeView in LanguaCinema web/src/components/course-player/screens/TeachingScreens.tsx.
// Proposed optional field, marked "PREVIEW": `examples[].label`, a short tag above an example that
// says what it is for (e.g. "When?", "Beginning"). PREVIEW behaviour: a highlight made only of
// punctuation (an apostrophe, a full stop) is shown in a tinted box, since colour alone doesn't
// make one character visible. A label in Arabic script is a meaning, not a tag (LX audit, L05-S14,
// L07-S06): it is shown under the example at reading size, right to left. Everything else is the
// app's NoticeView.
// Owner review of L12 (30 Nov 2026): `layout: "conversation"`: the examples spoken by characters (an
// audio speaker that isn't the narrator) are a short exchange of chat bubbles with small avatars and
// names, each with its own audio; then the explanation; then the narrator's examples, set apart.
import React from 'react';
import { useSpeakerName } from '@/components/course-player/castNames';
import { SpeakerAvatar } from './SpeakerAvatar';
import { cn } from '@/lib/utils';
import type { NoticeScreen } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { highlightSpans } from '@/components/course-player/format';
import { RichText, ScreenTitle } from '@/components/course-player/ui';
import { ChoiceBlock } from '@/components/course-player/screens/ChoiceBlock';
import { PreviewImage, imageAsset } from './PreviewImage';
import { ArrowDown } from 'lucide-react';
import { FactTiles, type Fact } from './Facts';
import { plainOf } from './localize';

/** The example with its highlights; punctuation-only highlights get a box. */
const MarkedExample: React.FC<{ text: string; highlight?: string[] }> = ({ text, highlight }) => (
  <>
    {highlightSpans(text, highlight)
      .split(/(\*\*[^*]+\*\*)/g)
      .map((part, i) => {
        if (!(part.startsWith('**') && part.endsWith('**'))) return <React.Fragment key={i}>{part}</React.Fragment>;
        const mark = part.slice(2, -2);
        return /^[^\p{L}\p{N}]+$/u.test(mark) ? (
          <strong key={i} className="mx-0.5 inline-block rounded-md bg-info/15 px-1.5 font-extrabold text-info ring-1 ring-info/40">
            {mark}
          </strong>
        ) : (
          <strong key={i} className="font-semibold text-info">
            {mark}
          </strong>
        );
      })}
  </>
);

const ARABIC = /[\u0600-\u06FF]/;

export type NoticePlusScreen = Omit<NoticeScreen, 'examples'> & {
  examples: (NoticeScreen['examples'][number] & { label?: string | null })[];
  /** A1-C02 review: "pairs" shows the examples two by two with an arrow (long → short name).
   *  L12 review: "conversation" shows the characters' examples as chat bubbles, then the explanation. */
  layout?: 'list' | 'pairs' | 'conversation';
  /** A1-C02 review: labelled facts above the explanation; "door" draws each as a labelled door. */
  facts?: Fact[];
  fact_style?: 'tile' | 'door';
};

/** One example: audio, optional tag above, the marked sentence, optional Arabic meaning under it. */
const Example: React.FC<{ example: NoticePlusScreen['examples'][number] }> = ({ example }) => (
  <div data-content="" data-notice-example="" className="flex min-w-0 items-center gap-3">
    <AudioButton audio={example.audio} size="sm" label={example.text} />
    <div className="min-w-0">
      {/* PREVIEW: what this example is for (a tag), or its meaning (Arabic, under it). */}
      {example.label && !ARABIC.test(example.label) && <p dir="auto" className="text-xs font-semibold uppercase tracking-wide text-info">{example.label}</p>}
      <p className="break-words text-2xl font-semibold text-foreground">
        <MarkedExample text={example.text} highlight={example.highlight} />
      </p>
      {example.label && ARABIC.test(example.label) && (
        <p lang="ar" dir="rtl" data-example-meaning="" className="text-start text-base text-muted-foreground">
          {example.label}
        </p>
      )}
    </div>
  </div>
);

/** A labelled door (A1-C02-L03-S27): the label is UI text, never baked into a picture. */
const Door: React.FC<{ fact: Fact }> = ({ fact }) => (
  <div data-door={fact.value} role="img" aria-label={`${plainOf(fact.label)} ${fact.value}`} className="relative mx-auto flex h-36 w-28 flex-col items-center justify-start rounded-t-2xl border-4 border-slate-500/70 bg-slate-200/70 pt-3 dark:bg-slate-700/60">
    <span aria-hidden className="rounded-md bg-card px-2 py-1 text-center shadow-sm">
      <span className="block text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground">
        <RichText text={fact.label} />
      </span>
      <span data-content="" className="block text-2xl font-extrabold text-foreground">{fact.value}</span>
    </span>
    <span aria-hidden className="absolute end-3 top-1/2 h-2.5 w-2.5 rounded-full bg-slate-500" />
    {fact.meaning && (
      <span aria-hidden lang="ar" dir="rtl" className="absolute -bottom-7 text-sm text-muted-foreground">
        {fact.meaning}
      </span>
    )}
  </div>
);

/** The "conversation" layout: the characters' lines as bubbles (first speaker on the start side). */
const Conversation: React.FC<{ screen: NoticePlusScreen }> = ({ screen }) => {
  const name = useSpeakerName();
  const spoken = screen.examples.filter((e) => e.audio.speaker !== 'narrator');
  const more = screen.examples.filter((e) => e.audio.speaker === 'narrator');
  const first = spoken[0]?.audio.speaker;
  return (
    <div className="space-y-4" data-notice-layout="conversation">
      <ol className="space-y-2.5" data-notice-conversation="">
        {spoken.map((e, i) => {
          const end = e.audio.speaker !== first;
          return (
            <li key={i} data-notice-line={e.audio.speaker} className={cn('flex items-end gap-2', end && 'flex-row-reverse')}>
              <SpeakerAvatar speaker={e.audio.speaker} className="h-8 w-8 text-xs" />
              <div className={cn('min-w-0 max-w-[80%] rounded-2xl border px-3.5 py-2 shadow-sm', end ? 'rounded-ee-md border-primary/30 bg-primary/5' : 'rounded-es-md border-border bg-card')}>
                <p className="text-xs font-semibold text-muted-foreground">{name(e.audio.speaker)}</p>
                <div className="flex items-center gap-2">
                  <p data-content="" className="text-xl font-semibold text-foreground">
                    <MarkedExample text={e.text} highlight={e.highlight} />
                  </p>
                  <AudioButton audio={e.audio} size="sm" label={`${name(e.audio.speaker)}: ${e.text}`} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="rounded-2xl border border-info/20 bg-info/5 px-4 py-3">
        <p dir="auto" className="text-base text-foreground/80">
          <RichText text={screen.explanation} />
        </p>
      </div>
      {more.length > 0 && (
        <div data-notice-more="" className="space-y-2 border-t border-border/70 pt-3">
          {more.map((e, i) => (
            <Example key={i} example={e} />
          ))}
        </div>
      )}
    </div>
  );
};

export const NoticePlus: React.FC<{ screen: NoticePlusScreen; onResolved: (firstTryCorrect: boolean) => void }> = ({ screen, onResolved }) => {
  if (screen.layout === 'conversation')
    return (
      <div className="space-y-5">
        <ScreenTitle>{screen.title}</ScreenTitle>
        <Conversation screen={screen} />
        {screen.check && <ChoiceBlock prompt={screen.check.prompt} stimulus={screen.check.stimulus} options={screen.check.options} onResolved={onResolved} />}
      </div>
    );
  const pairs = screen.layout === 'pairs';
  const rows: NoticePlusScreen['examples'][] = [];
  if (pairs) for (let i = 0; i < screen.examples.length; i += 2) rows.push(screen.examples.slice(i, i + 2));
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      {/* PREVIEW (A1-C02): the notice's picture, only when the preview has its file (the app's view shows none). */}
      {screen.image && imageAsset(screen.image.id) && <PreviewImage image={screen.image} />}
      {/* PREVIEW (A1-C02 review): labelled facts, e.g. two room doors, as UI text. */}
      {screen.facts?.length ? (
        screen.fact_style === 'door' ? (
          <div data-doors="" className="flex justify-center gap-8 pb-7">
            {screen.facts.map((f, i) => (
              <Door key={i} fact={f} />
            ))}
          </div>
        ) : (
          <FactTiles facts={screen.facts} />
        )
      ) : null}
      <div className="rounded-3xl border border-info/20 bg-info/5 p-5">
        <p dir="auto" className="text-lg text-foreground/80">
          <RichText text={screen.explanation} />
        </p>
        {pairs ? (
          // PREVIEW (A1-C02 review): examples two by two, the second after an arrow (long → short, statement → question).
          <div className="mt-4 space-y-3" data-notice-pairs="">
            {rows.map((row, i) => (
              <div key={i} data-notice-pair={i} className="space-y-1.5 rounded-2xl bg-card/70 p-3">
                <Example example={row[0]} />
                {row[1] && (
                  <>
                    <ArrowDown aria-hidden className="ms-2 h-4 w-4 text-info" />
                    <Example example={row[1]} />
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {screen.examples.map((example, i) => (
              <Example key={i} example={example} />
            ))}
          </div>
        )}
      </div>
      {screen.check && <ChoiceBlock prompt={screen.check.prompt} stimulus={screen.check.stimulus} options={screen.check.options} onResolved={onResolved} />}
    </div>
  );
};
