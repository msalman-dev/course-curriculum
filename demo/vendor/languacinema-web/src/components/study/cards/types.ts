import { pickForLearner } from '@/lib/translationFallback';

// Shape-agnostic study card: anything that points at a piece of resolved content
// and says how it should be studied. Both StoryLessonItem (tree nodes) and
// PartCard (parts) satisfy it, so the same renderer drives both flows.
export interface StudyCardItem {
  _id: string;
  item_model: string;
  card_type_slug?: string | null;
  content?: any; // resolved Word/Sentence/Cue/Exercise/Insight/CueAnnotation doc
}

export type Mode =
  | 'translate' | 'pronounce' | 'reorder' | 'comprehend' | 'cue' | 'mcq' | 'fillblank' | 'insight' | 'produce';

export const frontText = (it: StudyCardItem): string => {
  const c = it.content;
  return c?.target_text || c?.prompt || c?.title || c?.text || it.item_model;
};

export const pickSourceLang = (rows: any[], sourceLangId?: string): string | null =>
  pickForLearner(rows, (t) => t.target_language_id, sourceLangId)?.row.text || null;

// Curly apostrophes (phone keyboards) count as straight ones: I’m = I'm.
export const normalizeText = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .trim()
    .replace(/[.,/#!?"\u201c\u201d$%^&*;:{}=\-_`~()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const modeOf = (it: StudyCardItem): Mode => {
  const slug = it.card_type_slug || '';
  // Insight cards are read-only teaching notes (grammar / pattern / idiom / …).
  if (it.item_model === 'Insight' || slug === 'insight' || slug === 'grammar' || slug === 'pattern') return 'insight';
  // Cue cards teach a line in context via a real movie/YouTube clip.
  if (it.item_model === 'Cue' || slug.startsWith('cue')) return 'cue';
  // Open production: the learner writes, then compares with model answers.
  if (slug === 'free_response') return 'produce';
  // Comprehension ("reveal") cards teach the item: show it with its meaning + audio.
  if (slug.includes('comprehend')) return 'comprehend';
  // Question cards (authored inline, backed by an Exercise).
  if (slug === 'multiple_choice' || slug === 'true_false' || slug === 'listen_and_choose') return 'mcq';
  if (slug === 'fill_in_the_blank') return 'fillblank';
  if (slug === 'word_order') return 'reorder';
  if (slug.includes('pronounce')) return 'pronounce';
  if (slug === 'exercise' || it.item_model === 'Exercise') return 'reorder';
  return 'translate';
};

// target the learner must reproduce (for pronounce/reorder grading).
// Word-order questions carry the target sentence in `answer`.
export const targetTextOf = (it: StudyCardItem): string =>
  it.content?.sentence?.target_text || it.content?.target_text || it.content?.answer || '';

/** Fisher-Yates, returning a new array — options and word banks shuffle per card. */
export const shuffled = <T,>(input: T[]): T[] => {
  const all = [...input];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j]!, all[i]!];
  }
  return all;
};
