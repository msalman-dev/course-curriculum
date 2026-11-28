// Types for lessonScript.mjs (plain JavaScript so Node scripts can use it without a build step).
export declare function renderScreen(screen: unknown, n: number, names?: Record<string, string>, lesson?: unknown): string;
export declare function renderLesson(lesson: unknown, characters?: { id: string; name?: string }[]): string;
