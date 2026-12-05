// Resume (navigation after a reload): the server's outcomes decide where a lesson continues.
import { describe, expect, it } from 'vitest';
import { currentStagedStep, resumeIndex } from './lessonFlow';

describe('resumeIndex', () => {
  it('resumes at the first unfinished step', () => {
    expect(resumeIndex([{ key: 'a', outcome: { done: true } }, { key: 'b', outcome: null }, { key: 'c', outcome: { done: true } }])).toBe(1);
  });
  it('starts at the beginning of a new lesson, and of a finished one', () => {
    expect(resumeIndex([{ key: 'a' }, { key: 'b' }])).toBe(0);
    expect(resumeIndex([{ key: 'a', outcome: { done: true } }])).toBe(0);
    expect(resumeIndex([])).toBe(0);
  });
});

describe('currentStagedStep', () => {
  const steps = [
    { key: 'done', outcome: { done: true }, instances: [1], unavailable: null },
    { key: 'empty', outcome: null, instances: [], unavailable: null },
    { key: 'missing', outcome: null, instances: [], unavailable: 'clip' },
    { key: 'next', outcome: null, instances: [1], unavailable: null },
  ];
  it('shows an unavailable step (never skips it silently)', () => {
    expect(currentStagedStep(steps, [])?.key).toBe('missing');
  });
  it('moves on only once the learner skipped it', () => {
    expect(currentStagedStep(steps, ['missing'])?.key).toBe('next');
    expect(currentStagedStep(steps, ['missing', 'next'])).toBeUndefined();
  });
});
