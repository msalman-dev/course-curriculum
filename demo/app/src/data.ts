// Course snapshot written by demo/build_preview.mjs (src/generated is rebuilt on every build).
import course from './generated/course-data.json';
import validationData from './generated/validation.json';
import clips from './generated/audio-clips.json';
import appMessages from './generated/app-messages.json';
import previewEn from './messages/en.json';
import previewAr from './messages/ar.json';

export interface OutlineInfo {
  can_do?: string;
  language_support?: string;
  language_focus?: string;
  kind?: string;
}

export interface LessonEntry {
  id: string;
  title: string;
  outcome: string;
  kind: 'lesson' | 'checkpoint';
  minutes: number | null;
  screens: number;
  full: boolean;
  source: string | null;
  outline: OutlineInfo | null;
}

export interface ChapterEntry {
  id: string;
  level: string;
  number: number;
  title: string;
  outcome: string;
  characters: { id: string; name: string }[];
  completion: unknown;
  rebuilt: boolean;
  source: string | null;
  lessons: LessonEntry[];
}

export interface Issue {
  level: 'error' | 'warning';
  file: string;
  path: string;
  message: string;
}

export interface LessonValidation {
  issues: Issue[];
  raw_count: number;
  proposed: { id: string; type: string }[];
  proposed_issues: Issue[];
}

interface CourseData {
  generated: string;
  fingerprint: string;
  counts: Record<string, number>;
  chapters: ChapterEntry[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  lessons: Record<string, any>;
}

export const COURSE = course as unknown as CourseData;
export const VALIDATION = validationData as unknown as {
  checked: boolean;
  lessons: Record<string, LessonValidation>;
  chapters: Record<string, { issues: Issue[] }>;
};
export const AUDIO_CLIPS = clips as Record<string, string>;

const merge = (a: Record<string, unknown>, b: Record<string, unknown>) => ({ ...a, ...b });
export const MESSAGES: Record<'en' | 'ar', Record<string, unknown>> = {
  en: merge((appMessages as Record<string, Record<string, unknown>>).en ?? {}, previewEn),
  ar: merge((appMessages as Record<string, Record<string, unknown>>).ar ?? {}, previewAr),
};

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const chapterById = new Map(COURSE.chapters.map((c) => [c.id, c]));
export const chapterOfLesson = new Map(COURSE.chapters.flatMap((c) => c.lessons.map((l) => [l.id, c] as const)));
