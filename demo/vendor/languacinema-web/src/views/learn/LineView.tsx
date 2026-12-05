'use client';

import { LINE_ACTIVITIES, LinePlayer, type LineActivity } from '@/components/learning/players/LinePlayer';
import { useTargetLanguage } from './useLearnData';

/** /learn/media/:model/:id/practice?activity= — free practice on the source's lines. */
export function LineView({ model, id, activity }: { model: string; id: string; activity?: string }) {
  const { code } = useTargetLanguage();
  const chosen: LineActivity = (LINE_ACTIVITIES as readonly string[]).includes(activity ?? '') ? (activity as LineActivity) : 'dictation';
  return <LinePlayer model={model} id={id} activity={chosen} lang={code} backHref={`/learn/media/${model}/${id}`} />;
}
