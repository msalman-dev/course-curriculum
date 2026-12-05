// Scheduling configuration (§9.1–9.2), version 1. Constants only: ts-fsrs itself is a server
// dependency, pinned in E2. A change is a new version and a new scheduler id, never an edit in place.

export const SCHEDULER_LIBRARY = { name: 'ts-fsrs', version: '5.4.2', model: 'FSRS-6' } as const;

export interface SchedulingDefaults {
  version: number;
  request_retention: number;
  maximum_interval: number;
  enable_fuzz: boolean;
  enable_short_term: boolean;
  learning_steps: readonly string[];
  relearning_steps: readonly string[];
  /** Hours after local midnight when a learner's study day starts. */
  day_boundary_hour: number;
}

export const SCHEDULING_DEFAULTS_V1: SchedulingDefaults = Object.freeze({
  version: 1,
  request_retention: 0.9,
  maximum_interval: 1095,
  enable_fuzz: true,
  enable_short_term: true,
  learning_steps: Object.freeze(['1m', '10m']),
  relearning_steps: Object.freeze(['10m']),
  day_boundary_hour: 4,
});

export interface WorkloadDefaults {
  version: number;
  new_per_day: number;
  reviews_per_day: number;
  auto_promotion: boolean;
  promotion_per_lesson: number;
}

export const WORKLOAD_DEFAULTS_V1: WorkloadDefaults = Object.freeze({
  version: 1,
  new_per_day: 15,
  reviews_per_day: 200,
  auto_promotion: true,
  promotion_per_lesson: 8,
});

/** Canonical JSON of the parameters; the server hashes it into the scheduler id (§9.1). */
export function canonicalSchedulingParameters(d: SchedulingDefaults = SCHEDULING_DEFAULTS_V1): string {
  const keys = Object.keys(d).sort() as Array<keyof SchedulingDefaults>;
  return JSON.stringify(keys.map((k) => [k, d[k]]));
}
