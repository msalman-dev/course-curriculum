'use client';

// What an activity shows before the learner answers (ActivityInstance.stimulus). Learning content is in the
// lesson's language (contentProps); rich blocks are sanitized HTML; audio plays through the page's one player.
import React from 'react';
import { useTranslations } from 'next-intl';
import type { StimulusBlock } from '@languacinema/learning/contracts';
import { PlayerButton } from '@/components/words/AudioButton';
import type { LearningAudio } from '@/components/words/useLearningAudio';
import { RichText } from '@/components/course-player/ui';
import { mediaUrl } from '@/lib/config';
import { contentProps } from '@/lib/languages';
import { sanitizeRich } from '@/lib/richText';
import { cn } from '@/lib/utils';
import { ClipView } from './ClipView';

export const RichHtml: React.FC<{ html: string; lang: string | null; className?: string }> = ({ html, lang, className }) => (
  <div
    {...contentProps(lang)}
    className={cn('prose-learning text-base leading-relaxed text-foreground [&_b]:font-semibold [&_strong]:font-semibold [&_em]:italic [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:ps-5', className)}
    // Sanitized on the client too: notes are authored HTML, never trusted as-is.
    dangerouslySetInnerHTML={{ __html: sanitizeRich(html) }}
  />
);

function Highlighted({ text, spans }: { text: string; spans: Array<[number, number]> }) {
  const parts: React.ReactNode[] = [];
  let at = 0;
  [...spans].sort((a, b) => a[0] - b[0]).forEach(([s, e], i) => {
    if (s > at) parts.push(text.slice(at, s));
    parts.push(<mark key={i} className="rounded bg-reward/20 px-0.5 text-foreground">{text.slice(s, e)}</mark>);
    at = e;
  });
  parts.push(text.slice(at));
  return <>{parts}</>;
}

export const StimulusBlocks: React.FC<{
  blocks: StimulusBlock[];
  lang: string | null;
  player: LearningAudio;
  /** Hide the text of a clip's lines until the learner has listened once (listen first). */
  hideLineText?: boolean;
  className?: string;
}> = ({ blocks, lang, player, hideLineText, className }) => {
  const t = useTranslations('learn.player');
  return (
    <div className={cn('space-y-4', className)}>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case 'text':
            // A block with `lang` is learning content; one without is the activity's prompt or situation.
            return b.lang ? (
              <p key={i} {...contentProps(b.lang)} className="text-xl font-semibold leading-snug text-foreground"><RichText text={b.text} /></p>
            ) : (
              <p key={i} dir="auto" className={cn('leading-relaxed', i === 0 ? 'text-lg font-semibold text-foreground' : 'text-muted-foreground')}><RichText text={b.text} /></p>
            );
          case 'rich':
            return <RichHtml key={i} html={b.html} lang={lang} />;
          case 'highlight':
            return <p key={i} {...contentProps(lang)} className="text-xl font-semibold leading-snug"><Highlighted text={b.text} spans={b.spans} /></p>;
          case 'image':
            // eslint-disable-next-line @next/next/no-img-element -- media from the API's uploads
            return <img key={i} src={mediaUrl(b.url)} alt={b.alt} className="max-h-64 w-full rounded-2xl object-cover" />;
          case 'audio':
            return (
              <div key={i} className="flex items-center gap-3">
                <PlayerButton player={player} playKey={`audio-${i}-${b.url}`} load={async () => mediaUrl(b.url)} size="lg" label={t('listen')} />
                {b.slow_url && <PlayerButton player={player} playKey={`slow-${i}-${b.url}`} load={async () => mediaUrl(b.slow_url)} rate={0.85} label={t('listenSlowly')} />}
                {b.transcript && !hideLineText && <span {...contentProps(lang)} className="text-muted-foreground">{b.transcript}</span>}
              </div>
            );
          case 'dialogue':
            return (
              <ol key={i} className="space-y-2">
                {b.turns.map((turn, j) => (
                  <li key={j} className="flex items-start gap-2 rounded-2xl bg-muted/50 px-3 py-2">
                    {turn.audio_url && <PlayerButton player={player} playKey={`turn-${i}-${j}`} load={async () => mediaUrl(turn.audio_url)} size="sm" label={t('listen')} />}
                    <span className="min-w-0">
                      <span dir="auto" className="block text-xs font-semibold text-muted-foreground">{turn.speaker}</span>
                      <span {...contentProps(lang)} className="block text-foreground"><RichText text={turn.text} /></span>
                    </span>
                  </li>
                ))}
              </ol>
            );
          case 'clip':
            return <ClipView key={i} clip={b} lang={lang} hideText={hideLineText} />;
          default:
            return null;
        }
      })}
    </div>
  );
};
