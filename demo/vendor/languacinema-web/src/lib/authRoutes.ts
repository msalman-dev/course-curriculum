/** Pages that need a signed-in learner. Paths have no locale prefix. */
const PROTECTED: RegExp[] = [
  /^\/(dashboard|onboarding|stories|settings|profile|shared-decks)(\/|$)/,
  /^\/decks(\/|$)/,
  /^\/movies(\/|$)/,
  /^\/lesson(\/|$)/,
  /^\/games(\/|$)/,
  /^\/novels\/[^/]+\/chapters\/[^/]+\/study\/[^/]+/,
];

/** Pages only for signed-out visitors. */
const GUEST_ONLY = /^\/(login|signup|reset-password)(\/|$)/;

export const isProtectedPath = (path: string) => PROTECTED.some((re) => re.test(path));
export const isGuestOnlyPath = (path: string) => GUEST_ONLY.test(path);
