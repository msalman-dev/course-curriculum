'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Languages } from 'lucide-react';
import { speechUrl } from '@/lib/pronunciation';
import { contentProps } from '@/lib/languages';
import { EmptyState } from '@/components/ui/EmptyState';
import { type Word, type Tense, type ConjugationForms } from '@/types';
import { AudioButton } from './AudioButton';

// Grammatical person keys in display order
const PERSON_KEYS = [
  'first_singular',
  'second_singular',
  'third_singular',
  'first_plural',
  'second_plural',
  'third_plural',
] as const;

type PersonKey = (typeof PERSON_KEYS)[number];

// Pronouns per language, written in that language. A language without an entry still works:
// its rows are labelled in the interface language ("1st person singular").
const PRONOUN_LABELS: Record<string, Record<PersonKey, string>> = {
  de: {
    first_singular: 'ich',
    second_singular: 'du',
    third_singular: 'er, sie (f.), es',
    first_plural: 'wir',
    second_plural: 'ihr',
    third_plural: 'sie (pl.), Sie (form.)',
  },
  en: {
    first_singular: 'I',
    second_singular: 'you',
    third_singular: 'he, she, it',
    first_plural: 'we',
    second_plural: 'you (pl.)',
    third_plural: 'they',
  },
  es: {
    first_singular: 'yo',
    second_singular: 'tú',
    third_singular: 'él, ella, usted',
    first_plural: 'nosotros',
    second_plural: 'vosotros',
    third_plural: 'ellos, ellas, ustedes',
  },
  fr: {
    first_singular: 'je',
    second_singular: 'tu',
    third_singular: 'il, elle',
    first_plural: 'nous',
    second_plural: 'vous',
    third_plural: 'ils, elles',
  },
};

// Pronouns in the learning language, or null when we have none.
function getPronounLabels(languageAbbreviation?: string): Record<PersonKey, string> | null {
  const code = (languageAbbreviation ?? '').toLowerCase().split(/[-_]/)[0] ?? '';
  return PRONOUN_LABELS[code] ?? null;
}

interface ResolvedConjugation {
  tense: Tense;
  forms: ConjugationForms;
}

// Conjugations whose tense reference is populated, sorted by tense position
export function getDisplayableConjugations(word: Word | null): ResolvedConjugation[] {
  if (!word?.conjugations) return [];
  return word.conjugations
    .filter(
      (conjugation): conjugation is { tense_id: Tense; forms: ConjugationForms } =>
        typeof conjugation.tense_id === 'object' && conjugation.tense_id !== null
    )
    .map((conjugation) => ({ tense: conjugation.tense_id, forms: conjugation.forms }))
    .sort((a, b) => (a.tense.position ?? 999) - (b.tense.position ?? 999));
}

interface ConjugationTablesProps {
  word: Word;
  languageAbbreviation?: string;
}

export const ConjugationTables: React.FC<ConjugationTablesProps> = ({
  word,
  languageAbbreviation,
}) => {
  const t = useTranslations('vocabulary.conjugation');
  const conjugations = getDisplayableConjugations(word);
  const pronounLabels = getPronounLabels(languageAbbreviation);

  // TTS playback state — one audio element, keyed by "tenseId:person"
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlCacheRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const playForm = async (key: string, text: string) => {
    // Clicking the form that's currently playing stops it
    if (playingKey === key && audioRef.current) {
      audioRef.current.pause();
      setPlayingKey(null);
      return;
    }

    audioRef.current?.pause();
    setPlayingKey(null);

    let url = audioUrlCacheRef.current.get(text);
    if (!url) {
      setLoadingKey(key);
      try {
        const spoken = await speechUrl(text, languageAbbreviation);
        if (spoken) {
          url = spoken;
          audioUrlCacheRef.current.set(text, url);
        }
      } catch {
        /* no audio for this form */
      } finally {
        setLoadingKey(null);
      }
    }
    if (!url) return;

    const audio = new Audio(url);
    audioRef.current = audio;
    audio.onended = () => setPlayingKey(null);
    audio.onerror = () => setPlayingKey(null);
    try {
      await audio.play();
      setPlayingKey(key);
    } catch {
      setPlayingKey(null);
    }
  };

  if (conjugations.length === 0) {
    return <EmptyState compact icon={<Languages />} title={t('none')} />;
  }

  const content = contentProps(languageAbbreviation);

  return (
    <div className="space-y-6">
      <h2 {...content} className="text-center text-2xl font-bold">
        {word.target_text}
      </h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {conjugations.map(({ tense, forms }) => (
          <div key={tense._id} className="overflow-hidden rounded-2xl border bg-card">
            <div className="bg-muted px-4 py-2">
              <h3 dir="auto" className="text-start text-sm font-semibold">
                {tense.name}
              </h3>
            </div>
            {/* With native pronouns the whole table is in the learning language; with generic
                labels the rows follow the interface and only the forms are content. */}
            <table {...(pronounLabels ? content : {})} className="w-full text-sm">
              <tbody>
                {PERSON_KEYS.map((person) => {
                  const formText = forms[person];
                  const key = `${tense._id}:${person}`;
                  return (
                    <tr key={person} className="border-t first:border-t-0">
                      <th scope="row" className="w-1/2 px-4 py-2 text-start font-normal text-muted-foreground">
                        {pronounLabels ? pronounLabels[person] : t(`person.${person}`)}
                      </th>
                      <td className="px-4 py-2 font-medium">
                        <div className="flex items-center justify-between gap-2">
                          <span {...content}>{formText || '—'}</span>
                          {formText && (
                            <AudioButton
                              size="sm"
                              playing={playingKey === key}
                              loading={loadingKey === key}
                              onClick={() => playForm(key, formText)}
                              label={t('listen', { form: formText })}
                            />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};
