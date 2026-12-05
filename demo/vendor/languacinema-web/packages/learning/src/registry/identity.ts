// Task identity (ARCHITECTURE.md §6): (user, content.kind, content.id, activity, variant), where the
// variant is kept only when it is an identity variant. Direction comes from the activity, meaning
// from the content id; prompt language and answer method are never part of identity.
import type { ContentKind } from '../contracts';
import { requireActivity } from './activities';

export interface IdentityInput {
  userId: string;
  content: { kind: ContentKind; id: string };
  activity: string;
  variant?: string | null;
}

export interface TaskIdentity {
  user_id: string;
  content: { kind: ContentKind; id: string };
  activity: string;
  variant: string;
}

/** Is `variant` an identity variant of `activityKey`? Unknown variants throw: nothing is guessed. */
export function isIdentityVariant(activityKey: string, variant: string): boolean {
  const a = requireActivity(activityKey);
  const declared = a.variants.find((v) => v.key === variant);
  if (declared) return declared.identity;
  const pattern = a.variantPatterns?.find((p) => p.pattern.test(variant));
  if (pattern) return pattern.identity;
  throw new Error(`Activity ${activityKey} has no variant "${variant}"`);
}

/**
 * The identity of the task an item would become; throws for activities that are never scheduled.
 * - An identity variant is kept (recognize.read, pronounce.repeat, arrange.words, form_drill.gender).
 * - A presentation variant collapses to `default` (guided_response.write, cloze.audio) — one task per item.
 * - An activity whose variants are all skills (recognize, pronounce) needs one of them.
 * - A variant that is neither an identity variant nor `default` of an activity that has identity
 *   variants (arrange.turns, arrange.events) is lesson-bound and never a task.
 */
export function taskIdentity(input: IdentityInput): TaskIdentity {
  const a = requireActivity(input.activity);
  if (!a.scheduling.eligible) throw new Error(`Activity ${a.key} is never scheduled`);
  if (!a.contentKinds.includes(input.content.kind)) throw new Error(`Activity ${a.key} doesn't take ${input.content.kind} content`);
  const hasIdentityVariants = a.variants.some((v) => v.identity) || (a.variantPatterns ?? []).some((p) => p.identity);
  let variant = 'default';
  if (input.variant && input.variant !== 'default') {
    if (isIdentityVariant(a.key, input.variant)) variant = input.variant;
    else if (hasIdentityVariants) throw new Error(`Variant ${input.variant} of ${a.key} is lesson-bound and never a task`);
  } else if (hasIdentityVariants) {
    throw new Error(`Activity ${a.key} needs an identity variant`);
  }
  return { user_id: input.userId, content: { kind: input.content.kind, id: input.content.id }, activity: a.key, variant };
}

/** A stable string form of the identity, for maps and logs. */
export function identityKey(t: TaskIdentity): string {
  return [t.user_id, t.content.kind, t.content.id, t.activity, t.variant].join('|');
}
