/**
 * Which pages each environment shows.
 *
 *   ready  shown everywhere
 *   beta   shown in development and staging, hidden in production
 *   dev    shown in development only
 *   off    shown nowhere unless switched on with NEXT_PUBLIC_FEATURES (e.g. "+learn")
 *
 * NEXT_PUBLIC_APP_ENV picks the environment (default: development). NEXT_PUBLIC_FEATURES
 * overrides single features, e.g. "+blog,-games". A disabled feature's routes return 404
 * (src/proxy.ts) and its links disappear from navigation (isFeatureEnabled / isPathEnabled).
 */
export type FeatureStatus = 'ready' | 'beta' | 'dev' | 'off';
export type AppEnv = 'development' | 'staging' | 'production';

interface Feature {
  status: FeatureStatus;
  /** Path prefixes (without locale) that belong to the feature. */
  routes: string[];
}

export const FEATURES = {
  course: { status: 'ready', routes: ['/stories', '/lesson'] },
  movies: { status: 'ready', routes: ['/movies', '/parts'] },
  youtube: { status: 'ready', routes: ['/youtube'] },
  novels: { status: 'ready', routes: ['/novels'] },
  vocabulary: { status: 'ready', routes: ['/vocabulary', '/sentences'] },
  decks: { status: 'ready', routes: ['/decks', '/shared-decks'] },
  games: { status: 'ready', routes: ['/games'] },
  // The learning-engine experience (E5). It needs an API with LEARNING_ENGINE=on (scripts/dev-v2.sh
  // switches it on), so it stays off everywhere else.
  learn: { status: 'off', routes: ['/learn'] },
  // Marketing pages that are still placeholders.
  pricing: { status: 'beta', routes: ['/pricing'] },
  blog: { status: 'beta', routes: ['/blog'] },
  careers: { status: 'beta', routes: ['/careers'] },
  community: { status: 'beta', routes: ['/community'] },
  help: { status: 'beta', routes: ['/help'] },
  // The form doesn't send anything yet.
  contact: { status: 'dev', routes: ['/contact'] },
  // The server has no password-reset endpoint yet.
  passwordReset: { status: 'dev', routes: ['/reset-password'] },
  // Learners sending recordings of words and sentences (no pages of its own). The entry points
  // also need the server's PRONUNCIATION_CONTRIBUTIONS (GET /contributions/pronunciations/terms),
  // and the contributor terms still await legal review.
  pronunciationContributions: { status: 'dev', routes: [] },
} satisfies Record<string, Feature>;

export type FeatureKey = keyof typeof FEATURES;

const appEnv = (process.env.NEXT_PUBLIC_APP_ENV ?? 'development') as AppEnv;

const overrides = new Map<string, boolean>(
  (process.env.NEXT_PUBLIC_FEATURES ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^[+-]\w+$/.test(s))
    .map((s) => [s.slice(1), s[0] === '+'])
);

const visibleIn: Record<AppEnv, FeatureStatus[]> = {
  development: ['ready', 'beta', 'dev'],
  staging: ['ready', 'beta'],
  production: ['ready'],
};

export function isFeatureEnabled(key: FeatureKey): boolean {
  return overrides.get(key) ?? visibleIn[appEnv].includes(FEATURES[key].status);
}

/** The feature a path belongs to, if any. `path` has no locale prefix. */
export function featureForPath(path: string): FeatureKey | undefined {
  return (Object.keys(FEATURES) as FeatureKey[]).find((key) =>
    FEATURES[key].routes.some((r) => path === r || path.startsWith(r + '/'))
  );
}

/** False when the path belongs to a disabled feature. Paths outside any feature are enabled. */
export function isPathEnabled(path: string): boolean {
  const key = featureForPath(path);
  return key ? isFeatureEnabled(key) : true;
}
