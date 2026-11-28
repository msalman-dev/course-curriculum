// PREVIEW forks of two teaching screens in LanguaCinema web/src/components/course-player/screens/TeachingScreens.tsx,
// with proposed optional fields (everything else is the app's view):
//   language_card  target.highlight / example.highlight: parts to mark, e.g. the replaceable country
//                  in "I'm from Brazil." (same idea as dialogue lines' highlight)
//   phrase_set     lead_first: the first phrase is the one to learn; the others are shown smaller,
//                  as alternatives ("Also correct")
import React from 'react';
import { useTranslations } from 'next-intl';
import type { LanguageCardScreen, PhraseSetScreen } from '@/types/course';
import { AudioButton } from '@/components/course-player/LessonAudio';
import { highlightSpans } from '@/components/course-player/format';
import { Card, Eyebrow, LessonImage, RichText, ScreenTitle } from '@/components/course-player/ui';

type Highlighted = { text: string; highlight?: string[] };
export type LanguageCardPlusScreen = LanguageCardScreen & { target: LanguageCardScreen['target'] & { highlight?: string[] }; example: (NonNullable<LanguageCardScreen['example']> & { highlight?: string[] }) | null };
export type PhraseSetPlusScreen = PhraseSetScreen & { lead_first?: boolean };

/** Text with its highlighted parts marked (a dashed underline and colour, so not by colour alone). */
export const Marked: React.FC<Highlighted> = ({ text, highlight }) =>
  highlight?.length ? <RichText text={highlightSpans(text, highlight)} className="[&_strong]:text-primary [&_strong]:underline [&_strong]:decoration-dashed [&_strong]:underline-offset-4" /> : <>{text}</>;

export const LanguageCardPlus: React.FC<{ screen: LanguageCardPlusScreen }> = ({ screen }) => (
  <div className="space-y-5">
    {screen.label && <Eyebrow>{screen.label}</Eyebrow>}
    <Card className="flex flex-col items-center gap-4 py-8 text-center">
      <LessonImage image={screen.image} className="mb-2" />
      <p data-content="" className="text-5xl font-extrabold tracking-tight text-foreground">
        <Marked text={screen.target.text} highlight={screen.target.highlight} />
      </p>
      <AudioButton audio={screen.target.audio} size="lg" showSlow label={screen.target.text} />
      <p dir="auto" className="max-w-sm text-lg text-muted-foreground">
        <RichText text={screen.meaning} />
      </p>
    </Card>
    {screen.example && (
      <div data-content="" className="flex items-center gap-3 rounded-2xl bg-warning/5 px-4 py-3">
        <AudioButton audio={screen.example.audio} size="sm" label={screen.example.text} />
        <p className="text-lg text-warning-ink">
          <Marked text={screen.example.text} highlight={screen.example.highlight} />
        </p>
      </div>
    )}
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
  return (
    <div className="space-y-5">
      <ScreenTitle>{screen.title}</ScreenTitle>
      <LessonImage image={screen.image} />
      {lead && (
        <Card data-content="" className="flex items-center gap-4 border-primary/40 py-6">
          <AudioButton audio={lead.audio} size="lg" showSlow label={lead.text} />
          <p className="text-3xl font-extrabold text-foreground">{lead.text}</p>
        </Card>
      )}
      {rest.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground">{tp('alsoCorrect')}</p>
          {rest.map((phrase, i) => (
            <div key={i} data-content="" className="flex items-center gap-3 rounded-2xl bg-muted/50 px-3 py-2">
              <AudioButton audio={phrase.audio} size="sm" label={phrase.text} />
              <p className="text-lg text-foreground/80">{phrase.text}</p>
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
