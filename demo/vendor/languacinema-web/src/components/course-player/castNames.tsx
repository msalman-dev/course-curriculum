'use client';

import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { speakerName as idAsName } from './format';

// Display names of the chapter's cast ("frau_kaya" → "Frau Kaya", "juergen" → "Jürgen"), taken
// from the chapter file's characters[].name. Character ids stay ASCII; the name carries umlauts
// and spaces. Without a chapter cast (or for an id not in it) the id is capitalised as before.

const CastNames = createContext<Record<string, string>>({});

export const CastNamesProvider: React.FC<{ characters?: { id: string; name?: string }[] | null; children: React.ReactNode }> = ({
  characters,
  children,
}) => {
  const names = useMemo(
    () => Object.fromEntries((characters ?? []).filter((c) => c.name).map((c) => [c.id, c.name as string])),
    [characters]
  );
  return <CastNames.Provider value={names}>{children}</CastNames.Provider>;
};

/** Returns a function giving a character's display name. */
export function useSpeakerName(): (speaker: string) => string {
  const names = useContext(CastNames);
  return useCallback((speaker: string) => names[speaker] ?? idAsName(speaker), [names]);
}
