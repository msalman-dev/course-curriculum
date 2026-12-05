import { api } from '@/lib/api';
import { pickSourceLang, type StudyCardItem } from '@/components/study/cards/types';

/**
 * Attach the anchor sentence (and its learner-language translation) to every
 * Exercise card that references one. The server resolver gives exercises an
 * `anchor` but not the full sentence doc, and reorder cards need its
 * `target_text` to build the word pool — so both study flows hydrate here.
 */
export async function hydrateExerciseItems<T extends StudyCardItem>(
  items: T[],
  sourceLanguageId?: string
): Promise<T[]> {
  return Promise.all(
    items.map(async (it) => {
      if (it.item_model !== 'Exercise' || !it.content?.sentence_id) return it;
      try {
        const [sRes, tRes] = await Promise.all([
          api.getSentenceById(it.content.sentence_id),
          api.getSentenceTranslations(it.content.sentence_id),
        ]);
        return {
          ...it,
          content: {
            ...it.content,
            sentence: sRes.success ? sRes.data : null,
            sentenceTranslation:
              tRes.success && tRes.data ? pickSourceLang(tRes.data as any[], sourceLanguageId) : null,
          },
        };
      } catch {
        return it;
      }
    })
  );
}
