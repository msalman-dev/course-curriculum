/**
 * How the app feels for this learner: sound effects, haptics, motion, theme, text size and
 * audio autoplay. Device preferences, so they live in localStorage (one device can be
 * quiet while another isn't) and are applied to <html> before first paint by
 * `preferencesBootScript` to avoid a flash of the wrong theme.
 */
export type ThemePref = 'system' | 'light' | 'dark';
export type MotionPref = 'system' | 'reduced' | 'full';
export type TextSizePref = 'md' | 'lg' | 'xl';

export interface ExperiencePrefs {
  sound: boolean;
  /** 0–1 */
  volume: number;
  haptics: boolean;
  motion: MotionPref;
  theme: ThemePref;
  textSize: TextSizePref;
  /** Play a character's line as soon as its screen opens. */
  autoplayAudio: boolean;
}

export const DEFAULT_PREFS: ExperiencePrefs = {
  sound: true,
  volume: 0.7,
  haptics: true,
  motion: 'system',
  theme: 'system',
  textSize: 'md',
  autoplayAudio: true,
};

export const PREFS_KEY = 'lc.experience.v1';
/** Written by the old Settings page; only `soundEnabled` was ever meaningful. */
const LEGACY_KEY = 'learning_prefs';

const pick = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

export function readPrefs(): ExperiencePrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) ?? 'null') as { soundEnabled?: boolean } | null;
      return { ...DEFAULT_PREFS, sound: legacy?.soundEnabled ?? DEFAULT_PREFS.sound };
    }
    const p = JSON.parse(raw) as Partial<ExperiencePrefs>;
    return {
      sound: typeof p.sound === 'boolean' ? p.sound : DEFAULT_PREFS.sound,
      volume: typeof p.volume === 'number' ? Math.min(1, Math.max(0, p.volume)) : DEFAULT_PREFS.volume,
      haptics: typeof p.haptics === 'boolean' ? p.haptics : DEFAULT_PREFS.haptics,
      motion: pick(p.motion, ['system', 'reduced', 'full'] as const, DEFAULT_PREFS.motion),
      theme: pick(p.theme, ['system', 'light', 'dark'] as const, DEFAULT_PREFS.theme),
      textSize: pick(p.textSize, ['md', 'lg', 'xl'] as const, DEFAULT_PREFS.textSize),
      autoplayAudio: typeof p.autoplayAudio === 'boolean' ? p.autoplayAudio : DEFAULT_PREFS.autoplayAudio,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function writePrefs(prefs: ExperiencePrefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Private mode or storage full: the preference still applies for this visit.
  }
}

export const prefersDark = () => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;

export function applyPrefs(prefs: ExperiencePrefs) {
  const root = document.documentElement;
  const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && prefersDark());
  root.classList.toggle('dark', dark);
  root.dataset.motion = prefs.motion;
  root.dataset.textSize = prefs.textSize;
}

/** True when animations should be skipped (the learner's choice, else the OS setting). */
export function motionReduced(prefs: Pick<ExperiencePrefs, 'motion'>): boolean {
  if (prefs.motion === 'reduced') return true;
  if (prefs.motion === 'full') return false;
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Inline in <head>: applies theme, motion and text size before the first paint. */
export const preferencesBootScript = `(function(){try{var p=JSON.parse(localStorage.getItem('${PREFS_KEY}')||'{}');var r=document.documentElement;var d=p.theme==='dark'||((!p.theme||p.theme==='system')&&matchMedia('(prefers-color-scheme: dark)').matches);if(d)r.classList.add('dark');r.dataset.motion=p.motion||'system';r.dataset.textSize=p.textSize||'md';}catch(e){}})();`;
