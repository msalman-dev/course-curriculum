'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { type Language } from '@/types';
import { api } from '@/lib/api';
import { useAuth } from './AuthContext';
import { canLearn, type TranslationContext } from '@/lib/languageAvailability';
import { rememberEnglish, rememberLearning } from '@/lib/translationFallback';

/**
 * Language preferences shared by both authenticated users and anonymous (guest)
 * visitors. Public pages (sentences, words, youtube) read the "effective" target
 * and source language from here instead of reading `user.target_language_id`
 * directly, so they work without an account.
 *
 * - Authenticated: values come from `user`; setters persist to the account.
 * - Guest: values are stored in localStorage and default to the first live
 *   course (target) and English, or another "I speak" language (source).
 */

const GUEST_TARGET_KEY = 'guest_target_language_id';
// Set only when a guest picks a native language; never assumed. (The older
// 'guest_source_language_id' key held an automatic default, so it's not read.)
const GUEST_SOURCE_KEY = 'guest_chosen_source_language_id';

interface LanguagePreferencesContextType {
  languages: Language[];
  targetLanguageId: string | undefined;
  sourceLanguageId: string | undefined;
  currentTarget: Language | null;
  currentSource: Language | null;
  setTargetLanguageId: (id: string) => Promise<void>;
  setSourceLanguageId: (id: string) => Promise<void>;
  /** For `pickTranslation`: the learner's language, English as the only fallback, and the course language. */
  translationContext: TranslationContext;
}

const LanguagePreferencesContext = createContext<LanguagePreferencesContextType | undefined>(undefined);

export const useLanguagePrefs = () => {
  const context = useContext(LanguagePreferencesContext);
  if (!context) {
    throw new Error('useLanguagePrefs must be used within a LanguagePreferencesProvider');
  }
  return context;
};

interface ProviderProps {
  children: ReactNode;
}

export const LanguagePreferencesProvider: React.FC<ProviderProps> = ({ children }) => {
  const { user, isAuthenticated, refreshUser } = useAuth();

  const [languages, setLanguages] = useState<Language[]>([]);
  // Read after mount: localStorage doesn't exist during server rendering.
  const [guestTarget, setGuestTarget] = useState<string | undefined>(undefined);
  const [guestSource, setGuestSource] = useState<string | undefined>(undefined);
  const [guestLoaded, setGuestLoaded] = useState(false);
  useEffect(() => {
    setGuestTarget(localStorage.getItem(GUEST_TARGET_KEY) || undefined);
    setGuestSource(localStorage.getItem(GUEST_SOURCE_KEY) || undefined);
    setGuestLoaded(true);
  }, []);

  // Fetch the public list of languages once.
  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await api.getLanguages();
        if (response.success && response.data) {
          rememberEnglish(response.data);
          setLanguages(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch languages:', error);
      }
    };
    fetchLanguages();
  }, []);

  // Seed the guest's course once languages are available. Their native language stays unknown.
  useEffect(() => {
    if (languages.length === 0 || !guestLoaded) return;
    if (!guestTarget) {
      const defaultTarget = languages.find((l) => canLearn(l, false))?._id;
      if (defaultTarget) {
        setGuestTarget(defaultTarget);
        localStorage.setItem(GUEST_TARGET_KEY, defaultTarget);
      }
    }
  }, [languages, guestLoaded, guestTarget]);

  const targetLanguageId = isAuthenticated ? user?.target_language_id : guestTarget;
  const sourceLanguageId = isAuthenticated ? user?.source_language_id : guestSource;

  // Translation fallbacks need the course language (see translationFallback).
  useEffect(() => rememberLearning(targetLanguageId), [targetLanguageId]);

  const setTargetLanguageId = useCallback(
    async (id: string) => {
      if (isAuthenticated) {
        await api.updateCurrentUser({ target_language_id: id });
        await refreshUser();
      } else {
        setGuestTarget(id);
        localStorage.setItem(GUEST_TARGET_KEY, id);
      }
    },
    [isAuthenticated, refreshUser]
  );

  const setSourceLanguageId = useCallback(
    async (id: string) => {
      if (isAuthenticated) {
        await api.updateCurrentUser({ source_language_id: id });
        await refreshUser();
      } else {
        setGuestSource(id);
        localStorage.setItem(GUEST_SOURCE_KEY, id);
      }
    },
    [isAuthenticated, refreshUser]
  );

  const currentTarget = languages.find((l) => l._id === targetLanguageId) || null;
  const currentSource = languages.find((l) => l._id === sourceLanguageId) || null;

  const englishId = languages.find((l) => l.abbreviation?.toUpperCase() === 'EN')?._id ?? null;
  const translationContext = React.useMemo<TranslationContext>(
    () => ({ nativeId: sourceLanguageId, englishId, contentLanguageId: targetLanguageId }),
    [sourceLanguageId, englishId, targetLanguageId]
  );

  const value: LanguagePreferencesContextType = {
    languages,
    targetLanguageId,
    sourceLanguageId,
    currentTarget,
    currentSource,
    setTargetLanguageId,
    setSourceLanguageId,
    translationContext,
  };

  return (
    <LanguagePreferencesContext.Provider value={value}>
      {children}
    </LanguagePreferencesContext.Provider>
  );
};
