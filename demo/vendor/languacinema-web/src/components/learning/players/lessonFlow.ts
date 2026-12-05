// Where a lesson resumes and which step comes next (pure; shared by the players and their tests).

interface StepLike { key: string; outcome?: { done?: boolean } | null }

/** Resume: the first step the learner hasn't finished (the server's outcomes), or the start. */
export function resumeIndex(steps: readonly StepLike[]): number {
  return Math.max(0, steps.findIndex((s) => !s.outcome?.done));
}

/** The step to show in a staged lesson: the first one not done, playable or explicitly unavailable, not skipped. */
export function currentStagedStep<S extends StepLike & { instances: readonly unknown[]; unavailable?: string | null }>(steps: readonly S[], skipped: readonly string[]): S | undefined {
  return steps.find((s) => !s.outcome?.done && (s.instances.length > 0 || !!s.unavailable) && !skipped.includes(s.key));
}
