// PREVIEW forks of two teaching screens in LanguaCinema web/src/components/course-player/screens/TeachingScreens.tsx,
// with proposed optional fields (everything else is the app's view):
//   language_card  target.highlight / example.highlight: parts to mark, e.g. the replaceable country
//                  in "I'm from Brazil." (same idea as dialogue lines' highlight)
//   phrase_set     lead_first: the first phrase is the one to learn; the others are shown smaller,
//                  as alternatives ("Also correct")
//   language_card  facts (LX Design Audit v1, L06-S04): labelled facts above the target ("Right
//                  name: Mia", "Wrong name: Nora"); each fact's `mark` is styled in the target and
//                  example, with a legend in words (see Facts.tsx)
import React from 'react';
import { useTranslations } from 'next-intl';
import type { LanguageCardScreen, PhraseSetScreen } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { highlightSpans } from '@/components/course-player/format';
import { Card, Eyebrow, LessonImage, RichText, ScreenTitle } from '@/components/course-player/ui';
import { FactTiles, MarkLegend, MarkedSentence, type Fact } from './Facts';

type Highlighted = { text: string; highlight?: string[] };
export type LanguageCardPlusScreen = LanguageCardScreen & {
  target: LanguageCardScreen['target'] & { highlight?: string[] };
  example: (NonNullable<LanguageCardScreen['example']> & { highlight?: string[] }) | null;
  facts?: Fact[];
  name_example?: { parts: string[]; marked: number[] };
};
export type PhraseSetPlusScreen = Omit<PhraseSetScreen, 'phrases'> & {
  lead_first?: boolean;
  /** A1-C01 Batch B (L07-S04): a phrase may carry its required meaning, shown under it. */
  phrases: (PhraseSetScreen['phrases'][number] & { meaning?: string | null })[];
};

/** A phrase's required meaning (Arabic), under it. */
const PhraseMeaning: React.FC<{ meaning?: string | null }> = ({ meaning }) =>
  meaning ? (
    <p lang="ar" dir="rtl" data-phrase-meaning="" className="text-start text-base text-muted-foreground">
      {meaning}
    </p>
  ) : null;

/** Text with its highlighted parts marked (a dashed underline and colour, so not by colour alone). */
export const Marked: React.FC<Highlighted> = ({ text, highlight }) =>
  highlight?.length ? <RichText text={highlightSpans(text, highlight)} className="[&_strong]:text-primary [&_strong]:underline [&_strong]:decoration-dashed [&_strong]:underline-offset-4" /> : <>{text}</>;

export const LanguageCardPlus: React.FC<{ screen: LanguageCardPlusScreen }> = ({ screen }) => (
  <div className="space-y-5">
    {screen.label && <Eyebrow>{screen.label}</Eyebrow>}
    {screen.facts?.length ? <FactTiles facts={screen.facts} /> : null}
    {screen.name_example && <Card className="flex flex-wrap justify-center gap-2 py-4" ><span className="sr-only">Example name</span>{screen.name_example.parts.map((part,i)=><span key={i} className={'text-2xl font-bold px-2 py-1 rounded-lg '+(screen.name_example!.marked.includes(i)?'bg-primary/15 text-primary underline decoration-2 underline-offset-4':'text-muted-foreground')}>{part}</span>)}</Card>}
    <Card className="flex flex-col items-center gap-4 py-8 text-center">
      <LessonImage image={screen.image} className="mb-2" />
      <p data-content="" className={screen.facts?.length ? 'text-4xl font-extrabold leading-snug tracking-tight text-foreground' : 'text-5xl font-extrabold tracking-tight text-foreground'}>
        {screen.facts?.length ? <MarkedSentence text={screen.target.text} facts={screen.facts} /> : <Marked text={screen.target.text} highlight={screen.target.highlight} />}
      </p>
      <AudioButton audio={screen.target.audio} size="lg" showSlow={!screen.name_example} label={screen.target.text} />
      <p dir="auto" className="max-w-sm text-lg text-muted-foreground">
        <RichText text={screen.meaning} />
      </p>
    </Card>
    {screen.example && (
      <div data-content="" className="flex items-center gap-3 rounded-2xl bg-warning/5 px-4 py-3">
        <AudioButton audio={screen.example.audio} size="sm" label={screen.example.text} />
        <p className="text-lg text-warning-ink">
          {screen.facts?.length ? <MarkedSentence text={screen.example.text} facts={screen.facts} /> : <Marked text={screen.example.text} highlight={screen.example.highlight} />}
        </p>
      </div>
    )}
    {screen.facts?.length ? <MarkLegend facts={screen.facts} /> : null}
    {screen.note && (
      <p dir="auto" className="text-muted-foreground">
        <RichText text={screen.note} />
      </p>
    )}
  </div>
);

export const PhraseSetPlus: React.FC<{ screen: PhraseSetPlusScreen }> = ({ screen }) => {
  const tp = useTranslations('lessonPreview');
  const [lead, ...rest] = screen.phrases;
  if (!screen.lead_first)
    // A1-C01 Batch B: equal phrases, each with its audio and any required meaning.
    return (
      <div className="space-y-5">
        <ScreenTitle>{screen.title}</ScreenTitle>
        <LessonImage image={screen.image} />
        <div className="space-y-3">
          {screen.phrases.map((phrase, i) => (
            <Card key={i} data-content="" className="flex items-center gap-4 py-4">
              <AudioButton audio={phrase.audio} size="md" showSlow label={phrase.text} />
              <div className="min-w-0">
                <p className="text-2xl font-extrabold text-foreground">{phrase.text}</p>
                <PhraseMeaning meaning={phrase.meaning} />
              </div>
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
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      <LessonImage image={screen.image} />
      {lead && (
        <Card data-content="" className="flex items-center gap-4 border-primary/40 py-6">
          <AudioButton audio={lead.audio} size="lg" showSlow label={lead.text} />
          <div className="min-w-0">
            <p className="text-3xl font-extrabold text-foreground">{lead.text}</p>
            <PhraseMeaning meaning={lead.meaning} />
          </div>
        </Card>
      )}
      {rest.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground">{tp('alsoCorrect')}</p>
          {rest.map((phrase, i) => (
            <div key={i} data-content="" className="flex items-center gap-3 rounded-2xl bg-muted/50 px-3 py-2">
              <AudioButton audio={phrase.audio} size="sm" label={phrase.text} />
              <div className="min-w-0">
                <p className="text-lg text-foreground/80">{phrase.text}</p>
                <PhraseMeaning meaning={phrase.meaning} />
              </div>
            </div>
          ))}
        </div>
      )}
      {screen.note && (
        <p dir="auto" className="text-muted-foreground">
          <RichText text={screen.note} />
        </p>
      )}
    </div>
  );
};
