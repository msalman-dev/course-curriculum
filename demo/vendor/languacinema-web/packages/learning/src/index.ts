// @languacinema/learning — the learning engine's shared code (ARCHITECTURE.md §4, §5, §8, §9, §12).
// Bundled apps import subpaths (`@languacinema/learning/answer-pattern`) so they only pull what
// they use; the server imports this index.
export * from './shared/answerPattern';
export * from './shared/contentLanguage';
export * from './shared/checkpointScoring';
// stagedLesson has its own normalizeAnswer (different from answerPattern's): namespaced here, and
// importable directly as `@languacinema/learning/staged-lesson`.
export * as stagedLesson from './shared/stagedLesson';
export * from './shared/languageAvailability';
export * from './contracts';
export * from './registry';
export * from './content';
export * from './evaluation';
export * from './languages';
export * from './scheduling/config';
