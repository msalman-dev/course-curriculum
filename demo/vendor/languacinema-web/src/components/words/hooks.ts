'use client';

import { useEffect, useState } from 'react';
import { useLanguagePrefs } from '@/contexts/LanguagePreferencesContext';

/** `value`, once it has stopped changing for `ms`. */
export function useDebouncedValue<T>(value: T, ms = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return debounced;
}

const idOf = (v: unknown): string | undefined =>
  v == null ? undefined : typeof v === 'object' ? String((v as { _id?: unknown })._id ?? '') || undefined : String(v);

/**
 * The ISO code of a language given its id (or a populated language), for `contentProps()` and
 * `speechLocale()`. Falls back to the language being learned.
 */
export function useLanguageCode(languageId?: unknown): string | undefined {
  const { languages, currentTarget } = useLanguagePrefs();
  const id = idOf(languageId);
  const lang = id ? languages.find((l) => l._id === id) : currentTarget;
  return (lang ?? currentTarget)?.abbreviation?.toLowerCase() || undefined;
}
