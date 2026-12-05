// Staged movie lessons: what each step shows, what it requires, and where a
// learner resumes. Dependency-free; single source in @languacinema/learning,
// re-exported by server, web and mobile.

export interface LessonCardMeta {
  focus?: boolean;
  panel?: string;
  after_success_of?: string;
  optional?: boolean;
  [k: string]: unknown;
}

export interface LessonCard {
  _id: string;
  key?: string | null;
  stage?: string | null;
  role?: string | null;
  retry_for?: string | null;
  evidence?: string | null;
  item_model: string;
  meta?: LessonCardMeta | null;
  progress?: { last_correct?: boolean | null; last_mode?: string | null; last_reviewed_at?: string | Date | null } | null;
}

/** What the learner has done with a card. `correct: false` is a miss and reveals its retry. */
export interface Outcome {
  done: boolean;
  correct: boolean | null;
  mode?: string | null;
}
export type Outcomes = Record<string, Outcome>;

export type Block<C extends LessonCard = LessonCard> =
  | { kind: 'media'; card: C }
  | { kind: 'focus'; cards: C[] }
  | { kind: 'insight'; card: C }
  | { kind: 'task'; card: C; optional: boolean }
  | { kind: 'panel'; panel: string; cards: C[] };

const keyOf = (c: LessonCard) => c.key || c._id;

/** Saved progress → outcomes. Any recorded attempt (even a skip) means the card was dealt with. */
export function outcomesFromProgress(cards: LessonCard[]): Outcomes {
  const out: Outcomes = {};
  for (const c of cards) {
    if (c.progress?.last_reviewed_at) {
      out[keyOf(c)] = { done: true, correct: c.progress.last_correct ?? null, mode: c.progress.last_mode ?? null };
    }
  }
  return out;
}

const isRequired = (c: LessonCard) => c.role === 'required' || c.role === 'retry';

/** Cards of one step that are in play now: retries only after a miss, follow-ups only after success. */
export function activeCards<C extends LessonCard>(cards: C[], stage: string, outcomes: Outcomes): C[] {
  return cards.filter((c) => {
    if (c.stage !== stage || c.role === 'note' || c.role === 'review') return false;
    if (c.role === 'retry') return !!c.retry_for && outcomes[c.retry_for]?.correct === false;
    const after = c.meta?.after_success_of;
    if (after) return outcomes[after]?.correct === true;
    return true;
  });
}

/** Group a step's cards into what the player renders: clips, focus tabs, notes, tasks, conversations. */
export function groupBlocks<C extends LessonCard>(cards: C[]): Block<C>[] {
  const blocks: Block<C>[] = [];
  const panels = new Map<string, Block<C> & { kind: 'panel' }>();
  for (const c of cards) {
    const panel = c.meta?.panel;
    if (panel) {
      const existing = panels.get(panel);
      if (existing) existing.cards.push(c);
      else {
        const block = { kind: 'panel' as const, panel, cards: [c] };
        panels.set(panel, block);
        blocks.push(block);
      }
      continue;
    }
    if (c.role === 'media') blocks.push({ kind: 'media', card: c });
    else if (c.item_model === 'Insight' && c.meta?.focus) {
      const last = blocks[blocks.length - 1];
      if (last?.kind === 'focus') last.cards.push(c);
      else blocks.push({ kind: 'focus', cards: [c] });
    } else if (c.item_model === 'Insight') blocks.push({ kind: 'insight', card: c });
    else blocks.push({ kind: 'task', card: c, optional: !isRequired(c) });
  }
  return blocks;
}

const blockCards = <C extends LessonCard>(b: Block<C>): C[] => ('cards' in b ? b.cards : [b.card]);

/** Does this block still hold required work? */
export function blockPending(block: Block, outcomes: Outcomes): boolean {
  return blockCards(block).some((c) => isRequired(c) && !outcomes[keyOf(c)]?.done);
}

/**
 * The blocks to show: everything up to and including the first block with
 * unfinished required work. Later blocks appear once it is done.
 */
export function visibleBlocks<C extends LessonCard>(cards: C[], stage: string, outcomes: Outcomes): Block<C>[] {
  const blocks = groupBlocks(activeCards(cards, stage, outcomes));
  const firstPending = blocks.findIndex((b) => blockPending(b, outcomes));
  return firstPending === -1 ? blocks : blocks.slice(0, firstPending + 1);
}

/** Required work in a step (triggered retries included), for honest task progress. */
export function stageProgress(cards: LessonCard[], stage: string, outcomes: Outcomes): { done: number; total: number } {
  const required = activeCards(cards, stage, outcomes).filter(isRequired);
  return { done: required.filter((c) => outcomes[keyOf(c)]?.done).length, total: required.length };
}

export function stageComplete(cards: LessonCard[], stage: string, outcomes: Outcomes): boolean {
  const { done, total } = stageProgress(cards, stage, outcomes);
  return done === total;
}

/**
 * Where a learner resumes: a learner who hasn't begun starts at the first step (even a
 * watch-only step with nothing required); otherwise the first step with unfinished
 * required work, else the last step.
 */
export function resumeStage(stageKeys: string[], cards: LessonCard[], outcomes: Outcomes): string {
  if (!Object.values(outcomes).some((o) => o.done)) return stageKeys[0] || '';
  return stageKeys.find((s) => !stageComplete(cards, s, outcomes)) || stageKeys[stageKeys.length - 1] || '';
}

/**
 * The step as a sequence of screens, one thing at a time: each clip, each
 * teaching note, each question, and a whole conversation. Retries join the
 * sequence right after the task they follow once it is missed.
 */
export function stageScreens<C extends LessonCard>(cards: C[], stage: string, outcomes: Outcomes): Block<C>[] {
  return groupBlocks(activeCards(cards, stage, outcomes)).flatMap((b): Block<C>[] =>
    b.kind === 'focus' ? b.cards.map((c) => ({ kind: 'focus' as const, cards: [c] })) : [b]
  );
}

/**
 * Where to open a step: a step not yet started opens at its first screen (the
 * clip comes first); a started one at its first screen with unfinished required work.
 */
export function firstPendingScreen(screens: Block[], outcomes: Outcomes): number {
  const started = screens.some((b) => blockCards(b).some((c) => outcomes[keyOf(c)]?.done));
  if (!started) return 0;
  const i = screens.findIndex((b) => blockPending(b, outcomes));
  return i === -1 ? 0 : i;
}

/** Turns of a conversation panel shown so far: each turn appears once the one before it is dealt with. */
export function visibleTurns<C extends LessonCard>(turns: C[], outcomes: Outcomes): C[] {
  const shown: C[] = [];
  for (const t of turns) {
    shown.push(t);
    if (!outcomes[keyOf(t)]?.done) break;
  }
  return shown;
}

// ── Answer checks: a finite model list, never a semantic grade ──

export const normalizeAnswer = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[‘’ʼ]/g, "'")
    .replace(/[.,/#!?"“”$%^&*;:{}=\-_`~()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export function matchesModel(models: string[], response: string): boolean {
  const r = normalizeAnswer(response);
  return !!r && models.some((m) => normalizeAnswer(m) === r);
}

/** Did the response use the taught pattern? Reports form only — says nothing about meaning. */
export function targetUsed(pattern: string | undefined | null, response: string): boolean | null {
  if (!pattern) return null;
  try {
    return new RegExp(pattern, 'i').test(normalizeAnswer(response).replace(/ +/g, ' '));
  } catch {
    return null;
  }
}

/** A due card's review prompt: rotate through its new-context variants; the lesson prompt is the fallback. */
export function reviewVariant<V>(variants: V[] | undefined | null, reviewCount: number): V | null {
  if (!variants?.length) return null;
  return variants[Math.abs(reviewCount) % variants.length] ?? null;
}
