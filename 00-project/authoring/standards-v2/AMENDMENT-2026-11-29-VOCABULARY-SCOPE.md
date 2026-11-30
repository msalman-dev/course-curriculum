# Amendment (owner, 29 Nov 2026): vocabulary scope

This amends `CONTENT_AUTHORING_GUIDELINES_V2.md`, which stays unedited (hashes in `SHA256SUMS`). Where they differ, this amendment wins.

**Principle:** essential communicative vocabulary belongs in the structured course; broader topic vocabulary belongs in an optional Topic Explorer (a future app feature, `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`).

## Rules for every lesson

1. **Select vocabulary for the communicative goal.**
   - A word is core only when learners need it for the lesson's outcome or for a later required lesson or checkpoint.
   - Never add words just to exhaust a source book's or dataset's word list. The sources show coverage; they are not compulsory lists (guidelines §1 already says not to merge every source's vocabulary).
2. **Classify every lexical item in the brief as one of four kinds:**

   | Kind | Meaning | How it is taught and assessed |
   |---|---|---|
   | **Core vocabulary** | Taught and owned by a lesson | Recognition, cued recall and use in context (possibly across lessons); may be sampled in checkpoints |
   | **Supporting language** | Explicitly presented variants and helpers ("I am from…", "the United Kingdom") | Accepted and modelled, not separately recalled |
   | **Recognition language** | Understood in context: names, places, a word in a text or audio | Given meaning or support where needed; never required in production |
   | **Optional topic vocabulary** | Breadth for the Topic Explorer | Not required |

3. **Optional topic words are never prerequisites.**
   - No required lesson, checkpoint item or answer may depend on them.
   - When one appears in a required lesson, give its meaning, or swap it for a taught word.
   - Any word a required task needs is taught in the course itself.
4. **Reuse earlier vocabulary naturally.** New situations should recycle taught words: changed contexts, mixed banks, less support. Don't introduce new ones to fill a scene.
5. **Design each lesson around its own objective, not a fixed screen structure.**
   - The reference lessons show quality, not a sequence or a count.
   - A lesson may introduce no new words (C02-L04 and L09 now don't).
6. **No topic fields in lesson JSON.** Topic membership and "related topic" links are future metadata, kept in `00-project/plans/topics/`. The course is complete without them.

## First application: A1 Chapter 2

The scope amendment is `CHAPTER_02_POLICY_OVERLAY.json` and `REVISED_LEXICAL_POLICY.csv`, in `00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/source/`.
- **Lessons:** the 13 lesson ids and positions stay.
- **Vocabulary:** 26 core lexical targets and 8 optional topic words.
- **Optional topic words:** Mexico, Spain, Turkey, Mexican, Spanish, Turkish, British, American.
- **Kept as core:** the six countries and nationalities, the UK and the US.
- **Historical specifications** (Stage 6C.4, Architecture v1.1, the Batch A and B designs) are kept as they were. The overlay supersedes only their lexical counts and owners.
- **Later Chapter 2 lessons and the checkpoint** must sample the revised core and never require the eight optional words.
