// Per-browser conveniences only (notes, finished lessons, chosen level and language). Storage can
// be blocked (private windows, file:// in some browsers), so every access is guarded.
const KEY = 'languacinema-preview-v1';

interface Stored {
  notes: Record<string, string>;
  finished: Record<string, boolean>;
  level?: string;
  locale?: 'en' | 'ar';
  /** Support language for lesson guidance (proposed localizations); null = English only. */
  support?: 'ar' | null;
}

let memory: Stored = { notes: {}, finished: {} };
let available = true;

try {
  const raw = window.localStorage.getItem(KEY);
  if (raw) memory = { notes: {}, finished: {}, ...JSON.parse(raw) };
} catch {
  available = false;
}

const persist = () => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(memory));
    available = true;
  } catch {
    available = false;
  }
};

export const store = {
  get: (): Stored => memory,
  available: () => available,
  update(change: (s: Stored) => void) {
    change(memory);
    persist();
  },
};
