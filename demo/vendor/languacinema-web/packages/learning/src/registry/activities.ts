// The activity registry (ARCHITECTURE.md §4.2, appendix A.3). One definition per activity, used
// by the server, web, mobile and admin.
import type { ActivityDefinition, VariantDefinition } from './types';
import * as s from './schemas';

const pv = (...keys: string[]): VariantDefinition[] => keys.map((key) => ({ key, identity: false }));
const iv = (...keys: string[]): VariantDefinition[] => keys.map((key) => ({ key, identity: true }));
const presentation = (key: string, variants: VariantDefinition[], contexts: ActivityDefinition['contexts'], contentKinds: ActivityDefinition['contentKinds']): ActivityDefinition => ({
  key, version: 1, area: 'presentation', kind: 'presentation', contexts, contentKinds, contentSchema: s.ITEM_CONTENT_SCHEMAS[key]!,
  variants, answerMethods: [], evaluation: {}, evidence: 'none', scheduling: { eligible: false }, requirements: ['content_available'],
  status: 'core', labelKey: `activities.${key}`,
});

export const ACTIVITIES: readonly ActivityDefinition[] = [
  // ---------------------------------------------------------------- presentation (never scheduled, A2)
  presentation('cover', pv('lesson', 'checkpoint'), ['lesson'], ['item']),
  presentation('scene', pv('default'), ['lesson'], ['item']),
  presentation('teach_item', pv('single', 'set', 'pronunciation_model'), ['lesson', 'staged'], ['item']),
  presentation('notice', pv('note', 'contrast'), ['lesson', 'staged', 'free_media'], ['item', 'note']),
  presentation('model_dialogue', pv('default'), ['lesson'], ['item']),
  presentation('conversation_brief', pv('default'), ['lesson'], ['item']),
  presentation('media_explore', pv('explore', 'listen_first', 'read_along'), ['lesson', 'staged', 'free_media'], ['item', 'cue']),

  // ---------------------------------------------------------------- practice
  {
    key: 'recall', version: 1, area: 'vocabulary', kind: 'practice', contexts: ['review', 'staged', 'game'],
    contentKinds: ['word', 'sentence', 'cue'], contentSchema: s.lexicalContentSchema, variants: pv('default'),
    answerMethods: ['typed', 'spoken', 'letters', 'self'], evaluation: { typed: 'text_pattern', spoken: 'speech', letters: 'tile_order', self: 'self_check' },
    evidence: 'production', requirements: ['meaning', 'target_text'],
    scheduling: { eligible: true, promotable: [{ source: 'teach_item', rule: 'lesson_completed', version: 1 }, { source: 'saved_line', rule: 'line_saved', version: 1 }] },
    status: 'core', labelKey: 'activities.recall',
  },
  {
    key: 'recognize', version: 1, area: 'vocabulary', kind: 'practice', contexts: ['review', 'game'], contentKinds: ['word', 'sentence', 'cue'],
    contentSchema: s.lexicalContentSchema, variants: [{ key: 'read', identity: true }, { key: 'hear', identity: true, requires: ['target_audio'] }],
    answerMethods: ['self', 'choice', 'binary', 'pairs'], evaluation: { self: 'self_check', choice: 'option', binary: 'binary', pairs: 'pair' },
    evidence: 'recognition', requirements: ['meaning', 'target_text'], scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.recognize',
  },
  {
    key: 'dictation', version: 1, area: 'listening', kind: 'practice', contexts: ['review', 'lesson', 'staged', 'free_media', 'game'], contentKinds: ['word', 'sentence', 'cue', 'item'],
    contentSchema: s.dictationContentSchema, variants: pv('default', 'word', 'line'), answerMethods: ['typed', 'spoken'], evaluation: { typed: 'text_pattern', spoken: 'speech' },
    evidence: 'production', requirements: ['target_audio', 'target_text'], scheduling: { eligible: true, promotable: [{ source: 'saved_line', rule: 'line_saved', version: 1 }] },
    status: 'core', labelKey: 'activities.dictation',
  },
  {
    key: 'pronounce', version: 1, area: 'pronunciation', kind: 'practice', contexts: ['review', 'lesson'], contentKinds: ['word', 'sentence', 'cue', 'item'],
    contentSchema: s.pronounceContentSchema, variants: [{ key: 'read_aloud', identity: true }, { key: 'repeat', identity: true, requires: ['target_audio'] }],
    answerMethods: ['spoken', 'self'], evaluation: { spoken: 'speech', self: 'self_check' }, evidence: 'production', requirements: ['target_text'],
    scheduling: { eligible: true, promotable: [{ source: 'teach_item', rule: 'pronunciation_recorded', version: 1 }] }, status: 'core', labelKey: 'activities.pronounce',
  },
  {
    key: 'shadow', version: 1, area: 'pronunciation', kind: 'practice', contexts: ['free_media', 'staged'], contentKinds: ['cue', 'item'],
    contentSchema: s.shadowContentSchema, variants: pv('line', 'clip'), answerMethods: [], evaluation: {}, evidence: 'none', requirements: ['clip'],
    scheduling: { eligible: false }, status: 'core', labelKey: 'activities.shadow',
  },
  {
    key: 'choice_question', version: 1, area: 'comprehension', kind: 'practice', contexts: ['lesson', 'staged', 'review', 'game'], contentKinds: ['item'],
    contentSchema: s.choiceQuestionContentSchema, variants: pv('text', 'audio_stimulus', 'reading', 'true_false', 'natural_response'),
    answerMethods: ['choice'], evaluation: { choice: 'option' }, evidence: 'recognition', requirements: ['options'],
    scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.choice_question',
  },
  {
    key: 'cloze', version: 1, area: 'grammar', kind: 'practice', contexts: ['staged', 'lesson', 'game', 'review'], contentKinds: ['item'],
    contentSchema: s.clozeContentSchema, variants: [...pv('text', 'scene'), { key: 'audio', identity: false, requires: ['target_audio'] }],
    answerMethods: ['typed', 'choice'], evaluation: { typed: 'text_pattern', choice: 'option' }, evidence: 'recognition', requirements: ['gap', 'accepted_answers'],
    scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.cloze',
  },
  {
    key: 'arrange', version: 1, area: 'construction', kind: 'practice', contexts: ['lesson', 'staged', 'review', 'game'], contentKinds: ['sentence', 'item'],
    contentSchema: s.arrangeContentSchema, variants: [{ key: 'words', identity: true }, { key: 'turns', identity: false }, { key: 'events', identity: false }],
    answerMethods: ['tiles'], evaluation: { tiles: 'tile_order' }, evidence: 'production', requirements: ['tiles'],
    scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.arrange',
  },
  {
    key: 'transform', version: 1, area: 'grammar', kind: 'practice', contexts: ['game', 'review', 'lesson'], contentKinds: ['item'],
    contentSchema: s.transformContentSchema, variants: pv('grammar', 'format'), answerMethods: ['typed', 'tiles'], evaluation: { typed: 'text_pattern', tiles: 'tile_order' },
    evidence: 'production', requirements: ['accepted_answers'], scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.transform',
  },
  {
    key: 'error_spot', version: 1, area: 'grammar', kind: 'practice', contexts: ['game', 'review', 'lesson'], contentKinds: ['item'],
    contentSchema: s.errorSpotContentSchema, variants: pv('find', 'find_and_fix'), answerMethods: ['token', 'typed'], evaluation: { token: 'token', typed: 'text_pattern' },
    evidence: 'recognition', requirements: ['tiles'], scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.error_spot',
  },
  {
    key: 'guided_response', version: 1, area: 'production', kind: 'practice', contexts: ['lesson', 'staged', 'review'], contentKinds: ['item'],
    contentSchema: s.guidedResponseContentSchema, variants: pv('speak', 'write', 'reply'), answerMethods: ['typed', 'spoken', 'self'],
    evaluation: { typed: 'text_pattern', spoken: 'speech', self: 'self_check' }, evidence: 'production', requirements: ['model_answer'],
    scheduling: { eligible: true, promotable: [{ source: 'staged_production', rule: 'completed_successfully', version: 1 }, { source: 'lesson_production', rule: 'review_flag', version: 1 }] },
    status: 'core', labelKey: 'activities.guided_response',
  },
  {
    key: 'conversation', version: 1, area: 'production', kind: 'practice', contexts: ['lesson', 'staged'], contentKinds: ['item'],
    contentSchema: s.conversationContentSchema, variants: pv('practice', 'assessment'), answerMethods: ['typed', 'spoken'], evaluation: { typed: 'text_pattern', spoken: 'speech' },
    evidence: 'production', requirements: ['content_available'], scheduling: { eligible: false }, status: 'core', labelKey: 'activities.conversation',
  },
  {
    key: 'custom_qa', version: 1, area: 'custom', kind: 'practice', contexts: ['review'], contentKinds: ['custom_item'], contentSchema: s.customQaContentSchema,
    variants: pv('default'), answerMethods: ['typed', 'self'], evaluation: { typed: 'text_pattern', self: 'self_check' }, evidence: 'production',
    requirements: ['target_text'], scheduling: { eligible: true, promotable: [] }, status: 'core', labelKey: 'activities.custom_qa',
  },
  {
    key: 'write_example', version: 1, area: 'production', kind: 'practice', contexts: [], contentKinds: ['word'], contentSchema: s.writeExampleContentSchema,
    variants: pv('default'), answerMethods: ['typed'], evaluation: { typed: 'human_review' }, evidence: 'production', requirements: ['target_text'],
    scheduling: { eligible: false }, status: 'core', labelKey: 'activities.write_example',
  },
  {
    key: 'form_drill', version: 1, area: 'grammar', kind: 'practice', contexts: ['review', 'game', 'lesson'], contentKinds: ['word'], contentSchema: s.formDrillContentSchema,
    variants: iv('gender', 'plural'), variantPatterns: [{ pattern: /^conjugation:[a-z_]+\.[a-z0-9_]+$/, identity: true }, { pattern: /^case:[a-z]+$/, identity: true }],
    answerMethods: ['typed', 'choice'], evaluation: { typed: 'text_pattern', choice: 'option' }, evidence: 'production', requirements: ['target_text'],
    scheduling: { eligible: true, promotable: [] }, status: 'later', labelKey: 'activities.form_drill',
  },

  // ---------------------------------------------------------------- deferred (A8): registered, never built
  ...(['minimal_pair', 'categorize', 'match'] as const).map((key): ActivityDefinition => ({
    key, version: 1, area: 'comprehension', kind: 'practice', contexts: [], contentKinds: [], contentSchema: s.deferredContentSchema,
    variants: pv('default'), answerMethods: [], evaluation: {}, evidence: 'none', requirements: [], scheduling: { eligible: false },
    status: 'deferred', labelKey: `activities.${key}`,
  })),
];

const BY_KEY = new Map(ACTIVITIES.map((a) => [a.key, a]));

export function activity(key: string): ActivityDefinition | undefined {
  return BY_KEY.get(key);
}

export function requireActivity(key: string): ActivityDefinition {
  const a = BY_KEY.get(key);
  if (!a) throw new Error(`Unknown activity: ${key}`);
  return a;
}
