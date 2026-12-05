// Checkpoint scoring (engineering decisions D3–D5, D12) as a pure, dependency-free module.
//
// Single source in @languacinema/learning; server, web and mobile re-export it.

/** How a required conversation turn was eventually achieved (the support ladder, D10). */
export type TurnOutcome =
  | 'first_try' // matched on the first attempt
  | 'after_retry' // matched after "try again" with no hint (repeat)
  | 'after_hint' // matched after a hint that did not show the answer
  | 'after_model' // matched after a hint that showed the model answer
  | 'skipped'; // never matched

export interface TurnReport {
  move: string;
  required: boolean;
  outcome: TurnOutcome;
}

export interface CheckpointScoringSpec {
  components: { id: string; screens?: string[]; scenario_id?: string; weight: number }[];
  pass: { can_do_min: number; other_items_min_percent: number; critical_screens: string[] };
}

export type MasteryState = 'mastered' | 'passed' | 'not_yet';
export type CanDoScore = 0 | 1 | 2 | 3;

export interface CheckpointResult {
  state: MasteryState;
  canDo: CanDoScore;
  /** 0–100: share of scored non-conversation items answered correctly (the D3 gate; unweighted). */
  otherItemsPercent: number;
  /** Critical screens answered wrong or not answered. */
  criticalMissed: string[];
  components: { id: string; weight: number; percent: number }[];
  /** 0–100, weighted by component. Reported only; it does not decide the result. */
  overallScore: number;
  /** The required turn that most needs work, or null when every required turn was first try. */
  weakestTurn: TurnReport | null;
}

const SEVERITY: Record<TurnOutcome, number> = { first_try: 0, after_retry: 1, after_hint: 2, after_model: 3, skipped: 4 };

/**
 * Can-Do rubric: 3 = every required turn on the first try; 2 = retries or hints that did not show
 * the answer (support up to keywords); 1 = needed the model answer; 0 = a required turn never matched.
 */
export function canDoScore(turns: TurnReport[]): CanDoScore {
  const required = turns.filter((t) => t.required);
  if (!required.length) return 0;
  const worst = Math.max(...required.map((t) => SEVERITY[t.outcome]));
  if (worst === 0) return 3;
  if (worst <= SEVERITY.after_hint) return 2;
  if (worst === SEVERITY.after_model) return 1;
  return 0;
}

export function weakestTurn(turns: TurnReport[]): TurnReport | null {
  let weakest: TurnReport | null = null;
  for (const turn of turns) {
    if (turn.required && turn.outcome !== 'first_try' && (!weakest || SEVERITY[turn.outcome] > SEVERITY[weakest.outcome])) weakest = turn;
  }
  return weakest;
}

/**
 * `items`: scored screen id → answered correctly on its single attempt (missing = not answered).
 * `turns`: the conversation's turn report, or null if the conversation was not completed.
 */
export function scoreCheckpoint(spec: CheckpointScoringSpec, items: Record<string, boolean>, turns: TurnReport[] | null): CheckpointResult {
  const canDo = turns ? canDoScore(turns) : 0;
  const percentCorrect = (ids: string[]): number => (ids.length ? Math.round((ids.filter((id) => items[id] === true).length / ids.length) * 100) : 100);

  const itemScreens = spec.components.flatMap((c) => c.screens ?? []);
  const otherItemsPercent = percentCorrect(itemScreens);
  const criticalMissed = spec.pass.critical_screens.filter((id) => items[id] !== true);
  const components = spec.components.map((c) => ({
    id: c.id,
    weight: c.weight,
    percent: c.scenario_id ? Math.round((canDo / 3) * 100) : percentCorrect(c.screens ?? []),
  }));
  const totalWeight = components.reduce((sum, c) => sum + c.weight, 0);
  const overallScore = totalWeight ? Math.round(components.reduce((sum, c) => sum + c.weight * c.percent, 0) / totalWeight) : 0;

  const passed = canDo >= spec.pass.can_do_min && otherItemsPercent >= spec.pass.other_items_min_percent && criticalMissed.length === 0;
  return {
    state: passed ? (canDo === 3 ? 'mastered' : 'passed') : 'not_yet',
    canDo,
    otherItemsPercent,
    criticalMissed,
    components,
    overallScore,
    weakestTurn: weakestTurn(turns ?? []),
  };
}

/**
 * Combines a "try that part again" report with the original (D12: the latest evidence replaces
 * the failed attempt). The retry covers the turns from its first move onward.
 */
export function mergeRetryTurns(original: TurnReport[], retry: TurnReport[]): TurnReport[] {
  const first = retry[0];
  const start = first ? original.findIndex((t) => t.move === first.move) : -1;
  return start < 0 ? retry : [...original.slice(0, start), ...retry];
}
