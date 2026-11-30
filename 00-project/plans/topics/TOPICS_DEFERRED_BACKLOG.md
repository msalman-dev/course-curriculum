# Deferred main-app feature — Generalised Topics / Topic Explorer

Status: TODO LATER. No implementation in the current content/preview phase.

## Purpose
Separate essential communicative curriculum vocabulary from optional topic breadth. Allow learners to discover additional words, phrases and activities without blocking the course. Start with Countries & Nationalities, then support food, family, jobs, home, travel and other domains.

## Scope to investigate at main-app integration
- Inspect the actual existing game Topic model, vocabulary records and associations before designing a migration. Prefer a shared Topic entity rather than duplicating topic taxonomy across modules. Do not assume the existing schema or prescribe a migration without inspecting it.
- Generalise reusable links between topics and lexical items, lessons, and games; allow many-to-many membership, stable keys, localisation, ordered groups, topic image/description and optional level tags. Stories/movies/review may use the same taxonomy later.
- Add an independent Explore Topics entry point with search/browse, word groups, audio, images, meanings, examples and optional save/practice. Reuse vocabulary storage and game practice where feasible; avoid duplicating lexical items merely because they belong to multiple topics.
- Offer related-topic recommendations after a lesson, without forcing a visit or completion. Returning to the lesson/course should preserve progress. A learner can continue immediately.
- Track optional practice separately from required curriculum completion and checkpoint outcomes. Optional topic items must not be prerequisites for required lessons; any necessary new word must be taught in the course itself. A topic can contain both core and extension items; requiredness is a curriculum relationship, not an intrinsic property of a word or topic.
- Start with the 11 original country–nationality pairs in TOPIC_SEED.csv, then expand to a complete reviewed country/nationality bank as a separate content task. Handle country aliases/articles, linguistic variants, explicit personal nationality versus geographic origin, and localisation. The supplied seed is not a comprehensive list of countries.
- Consider migration compatibility with existing games, saved words, progress, existing IDs and admin editing; define APIs, accessibility, cache/offline strategy and tests only after inspecting the main app.

## Acceptance criteria for the future feature
A shared topic is usable by vocabulary exploration, games and related lesson recommendations; words can appear in multiple topics without duplicate learning records; optional activities never gate a core lesson or checkpoint; core/optional designation follows curriculum context; existing games and saved/progress records remain compatible. No AI service is required.

## Current phase
Append this proposal to the repository's actual deferred TODO/backlog Markdown (locate the authoritative file; link from project records if useful). Do not create a competing backlog. Keep TOPIC_SEED.csv and TOPIC_LINKS_DESIGN.json as design-only metadata in the content repository. Do not add unvalidated topic fields to lesson JSON, build Topic Explorer, change the main app/database/import pipeline, or make course completion depend on future implementation.
