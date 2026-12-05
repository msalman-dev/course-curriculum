// Answer submission and feedback: the server's outcome decides what the learner sees. A wrong answer with a
// retry left offers "Try again" (it never moves on by itself); a correct one offers "Continue"; every server
// outcome is reported (its reward joins the session), and Continue is the only way forward.
import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderIntl } from '@/test/intl';
import { learningApi } from '@/lib/learning/api';
import type { ActivityInstance, ActivityOutcome } from '@/lib/learning/types';
import { ActivityView } from './ActivityView';

const instance = {
  instance_id: 'ins_component1', activity: 'choice_question', variant: 'text', definition_version: 1,
  context: { kind: 'lesson', orchestrator_ref: 'lesson:x:s1', item_ref: { kind: 'item', id: 'x' } },
  stimulus: [{ kind: 'text', text: 'Which one is a greeting?', lang: 'en' }],
  interaction: { primitive: 'ChoiceList', config: { options: [{ id: 'o1', text: 'Hello' }, { id: 'o2', text: 'Table' }] } },
  answer: { methods: ['choice'], preferred: 'choice', max_chars: 0 },
  support: {}, policy: { attempts: 'until_correct' }, feedback_mode: 'server_only',
  issued_at: new Date().toISOString(), expires_at: new Date(Date.now() + 3600_000).toISOString(),
} as unknown as ActivityInstance;

const outcome = (id: string, result: string, over: Partial<ActivityOutcome> = {}) => ({
  attempt_id: id, result, correctness_source: 'key', feedback: { message_keys: [`learning.result.${result}`] }, evidence: 'recognition',
  evaluator: { strategy: 'option', version: '1' }, attempt_no: 1, attempts_left: null, first_try: id === 'a1', can_retry: result !== 'correct',
  content_changed_since_issue: false, reward: { xp: result === 'correct' ? 2 : 0, streak_extended: false, goal_reached_now: false }, ...over,
}) as unknown as ActivityOutcome;

describe('ActivityView', () => {
  it('wrong → feedback and Try again (no auto-advance); right → Continue; each outcome is reported once', async () => {
    const submit = vi.spyOn(learningApi, 'submitAttempt')
      .mockResolvedValueOnce(outcome('a1', 'incorrect'))
      .mockResolvedValueOnce(outcome('a2', 'correct'));
    const onAttempt = vi.fn();
    const onFinished = vi.fn();
    renderIntl(<ActivityView instance={instance} lang="en" onAttempt={onAttempt} onFinished={onFinished} />);

    expect(screen.getByRole('button', { name: 'Check' }).hasAttribute('disabled')).toBe(true);
    fireEvent.click(screen.getByText('Table'));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Check' })); });
    await waitFor(() => expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy());
    expect(onAttempt).toHaveBeenCalledTimes(1);
    expect(onFinished).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Continue' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    fireEvent.click(screen.getByText('Hello'));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Check' })); });
    await waitFor(() => expect(screen.getByRole('button', { name: 'Continue' })).toBeTruthy());
    expect(onAttempt).toHaveBeenCalledTimes(2);
    expect(onAttempt.mock.calls.map((c) => (c[0] as ActivityOutcome).reward?.xp)).toEqual([0, 2]);
    expect(onFinished).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onFinished).toHaveBeenCalledTimes(1);
    expect((onFinished.mock.calls[0]![0] as ActivityOutcome).result).toBe('correct');
    // The client sent the learner's choices, never a verdict of its own for a server_only instance.
    expect(submit.mock.calls.map((c) => c[0].value)).toEqual([{ option_id: 'o2' }, { option_id: 'o1' }]);
    expect(submit.mock.calls.every((c) => c[0].client_verdict === undefined)).toBe(true);
  });

  it('a failed submission shows an error and keeps the answer (nothing is lost, nothing moves on)', async () => {
    const { LearningApiError } = await import('@/lib/learning/api');
    vi.spyOn(learningApi, 'submitAttempt').mockRejectedValue(new LearningApiError(422, 'instance_closed', 'This item is closed.'));
    const onFinished = vi.fn();
    renderIntl(<ActivityView instance={instance} lang="en" onFinished={onFinished} />);
    fireEvent.click(screen.getByText('Hello'));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Check' })); });
    await waitFor(() => expect(screen.getAllByRole('alert').some((a) => /\S/.test(a.textContent ?? ''))).toBe(true));
    expect(onFinished).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Check' })).toBeTruthy();
  });
});

describe('ActivityView: the dialogue after the answer', () => {
  it('a conversation\'s closing line is shown once the last turn is answered, not before', async () => {
    const convo = {
      ...instance, instance_id: 'ins_component2', activity: 'conversation', variant: 'practice',
      stimulus: [{ kind: 'dialogue', turns: [{ speaker: 'alex', text: 'Nice to meet you.' }] }],
      interaction: { primitive: 'ConversationRunner', config: { turn: 0, turns: 1, closing: [{ speaker: 'alex', text: 'See you later, Noor!' }] } },
      answer: { methods: ['typed'], preferred: 'typed', max_chars: 200 },
    } as unknown as ActivityInstance;
    vi.spyOn(learningApi, 'submitAttempt').mockResolvedValueOnce(outcome('a1', 'correct'));
    renderIntl(<ActivityView instance={convo} lang="en" onFinished={() => {}} />);
    expect(screen.queryByText('See you later, Noor!')).toBeNull();
    const box = screen.queryByRole('textbox') ?? (fireEvent.click(screen.getByRole('button', { name: /type instead/i })), screen.getByRole('textbox'));
    fireEvent.change(box, { target: { value: 'Bye.' } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Check' })); });
    await waitFor(() => expect(screen.getByText('See you later, Noor!')).toBeTruthy());
  });
});
