'use client';

import { createContext, useContext } from 'react';

/** Answers right on the first try in a row, in the lesson being played (drives the combo sound and badge). */
export const LessonStreakContext = createContext(0);
export const useLessonStreak = () => useContext(LessonStreakContext);
