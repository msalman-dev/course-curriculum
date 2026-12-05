import { describe, expect, it } from 'vitest';
import { afterLines } from './afterLines';

const inst = (primitive: string, config: Record<string, unknown>) => ({ interaction: { primitive, config } }) as never;

describe('afterLines', () => {
  it('a conversation\'s closing lines, with their audio', () => {
    expect(afterLines(inst('ConversationRunner', { closing: [{ speaker: 'alex', text: 'See you later!', audio_url: '/a.mp3' }] }))).toEqual([{ speaker: 'alex', text: 'See you later!', audio_url: '/a.mp3' }]);
    expect(afterLines(inst('ConversationRunner', {}))).toEqual([]);
  });
  it('a guided response\'s follow-up line', () => {
    expect(afterLines(inst('TextAnswer', { followup: { speaker: 'Mia', text: 'Great, see you there.', audio: { kind: 'audio', url: '/f.mp3' } } }))).toEqual([{ speaker: 'Mia', text: 'Great, see you there.', audio_url: '/f.mp3' }]);
    expect(afterLines(inst('TextAnswer', { followup: null }))).toEqual([]);
  });
});
