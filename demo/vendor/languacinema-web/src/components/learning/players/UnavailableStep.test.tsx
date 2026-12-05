// An unavailable step is announced (never skipped silently), says when it blocks the lesson, and the end of a
// blocked lesson offers one way forward instead of a Finish the server would refuse.
import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderIntl } from '@/test/intl';
import { BlockedEnd, blockedSteps, reasonOf, UnavailableStep } from './UnavailableStep';

describe('blockedSteps', () => {
  const steps = [
    { key: 'a', role: 'required', outcome: { done: true } },
    { key: 'b', role: 'required', outcome: null },
    { key: 'c', role: 'optional', outcome: null },
    { key: 'd', role: 'required', outcome: null },
  ];
  it('only skipped required steps that aren\'t done block the lesson', () => {
    expect(blockedSteps(steps, ['a', 'b', 'c'])).toEqual(['b']);
    expect(blockedSteps(steps, ['c'])).toEqual([]);
    expect(blockedSteps(steps, [])).toEqual([]);
  });
  it('an unknown reason is shown as "other", never as a raw code', () => {
    expect(reasonOf('clip')).toBe('clip');
    expect(reasonOf('something_new')).toBe('other');
    expect(reasonOf(null)).toBe('other');
  });
});

describe('UnavailableStep', () => {
  it('announces the step and its reason; skipping is an explicit action', () => {
    const onSkip = vi.fn();
    renderIntl(<UnavailableStep reason="target_audio" required={false} onSkip={onSkip} />);
    const alert = screen.getByRole('alert');
    expect(alert.getAttribute('data-step-unavailable')).toBe('target_audio');
    expect(alert.textContent).toContain("This step can't be shown right now.");
    expect(alert.textContent).toContain('Its recording is missing.');
    expect(alert.textContent).not.toContain("can't be finished");
    fireEvent.click(screen.getByRole('button', { name: 'Skip this step' }));
    expect(onSkip).toHaveBeenCalledTimes(1);
  });

  it('a required step says the lesson can\'t be finished until it is available', () => {
    renderIntl(<UnavailableStep reason="clip" required onSkip={() => {}} />);
    expect(screen.getByRole('alert').textContent).toContain("the lesson can't be finished until it's available");
  });

  it('is translated (Arabic)', () => {
    renderIntl(<UnavailableStep reason="clip" required onSkip={() => {}} />, 'ar');
    const text = screen.getByRole('alert').textContent ?? '';
    expect(text).toMatch(/[؀-ۿ]/);
    expect(text).not.toContain('Skip this step');
  });
});

describe('BlockedEnd', () => {
  it('explains why the lesson can\'t be finished and offers exactly one way forward', () => {
    const onBack = vi.fn();
    renderIntl(<BlockedEnd count={2} onBack={onBack} />);
    expect(screen.getByText(/2 required steps aren't available yet/)).toBeTruthy();
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(1);
    fireEvent.click(buttons[0]!);
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
