import type { ZodType } from 'zod';
import type { AnswerMethod, ContentKind, Context, Evidence } from '../contracts';
import type { EvaluationKey } from '../evaluation/types';

export type ActivityKind = 'presentation' | 'practice';
export type Area = 'vocabulary' | 'grammar' | 'pronunciation' | 'listening' | 'construction' | 'comprehension' | 'production' | 'context' | 'custom' | 'presentation';

/** Something an instance needs; unmet → the item is unavailable(reason), never substituted (O4). */
export type Requirement =
  | 'meaning'
  | 'target_text'
  | 'target_audio'
  | 'clip'
  | 'speech_capability'
  | 'options'
  | 'tiles'
  | 'gap'
  | 'accepted_answers'
  | 'model_answer'
  | 'content_available';

export interface VariantDefinition {
  key: string;
  /** Identity variants are separate skills with their own progress (§6). Presentation variants aren't. */
  identity: boolean;
  requires?: readonly Requirement[];
}

export interface PromotionRule {
  /** Where promotion comes from (§9.4). */
  source: 'teach_item' | 'staged_production' | 'lesson_production' | 'saved_line';
  rule: string;
  version: number;
}

export type Scheduling = { eligible: false } | { eligible: true; promotable: readonly PromotionRule[] };

/**
 * One activity (ARCHITECTURE.md §4.1). `build` (instance building) is server code and arrives in E2;
 * E1 defines everything the server, clients and admin need to agree on.
 */
export interface ActivityDefinition {
  key: string;
  version: number;
  area: Area;
  kind: ActivityKind;
  /** Empty for deferred activities (A8): registered but never built. */
  contexts: readonly Context[];
  contentKinds: readonly ContentKind[];
  contentSchema: ZodType;
  variants: readonly VariantDefinition[];
  /** Identity variants written as patterns (`form_drill` conjugation:<tense>.<person>). */
  variantPatterns?: readonly { pattern: RegExp; identity: boolean }[];
  answerMethods: readonly AnswerMethod[];
  evaluation: Partial<Record<AnswerMethod, EvaluationKey>>;
  evidence: Evidence;
  scheduling: Scheduling;
  requirements: readonly Requirement[];
  /**
   * core: built and issued in this release (in its contexts). later: registered with its planned contexts, not
   * built in this release, so never issued (form_drill). deferred: registered without any context (A8).
   */
  status: 'core' | 'later' | 'deferred';
  /** i18n key for the activity's display name. */
  labelKey: string;
}
