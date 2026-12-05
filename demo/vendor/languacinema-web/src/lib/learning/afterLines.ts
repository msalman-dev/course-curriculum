// The character lines that follow the learner's answer: a conversation's closing lines (after its last learner
// turn) or a guided response's follow-up. They belong to the dialogue, so they are shown once the answer is
// finished, never before (they could model the answer).
import type { ActivityInstance } from './types';

export interface DialogueTurn { speaker: string; text: string; audio_url?: string }

export function afterLines(instance: Pick<ActivityInstance, 'interaction'>): DialogueTurn[] {
  const c = (instance.interaction.config ?? {}) as { closing?: DialogueTurn[]; followup?: { speaker: string; text: string; audio?: { kind?: string; url?: string } | null } | null };
  if (instance.interaction.primitive === 'ConversationRunner') return (c.closing ?? []).filter((t) => t && t.text);
  if (c.followup?.text) return [{ speaker: c.followup.speaker, text: c.followup.text, ...(c.followup.audio?.kind === 'audio' && c.followup.audio.url ? { audio_url: c.followup.audio.url } : {}) }];
  return [];
}
