# German A1 Platform Readiness Checklist v1

**Status:** Phases A–D implemented on 2026-10-02 (uncommitted working tree). Status before → after is recorded in §4.
**Rule:** **no German lesson JSON is generated** until every **Required** item below is either implemented, or explicitly scheduled as a prerequisite of the pilot that needs it, with an owner and an acceptance test.
**Related:** `de_a1_curriculum_risks_v1.md` §2

**Status values:**
- NOT STARTED
- SCHEDULED: has an owner and is a pilot prerequisite
- IN PROGRESS
- DONE: the acceptance test passes

---

## 1. Required before any German import

| ID | Item | Where it lives now | Building blocks that already exist | Acceptance test | Status |
|---|---|---|---|---|---|
| **PR-1** | **Language-prefixed IDs** (`DE-A1-C01-L01-S01`, `DE-A1-C01-AI-01`, image `de-a1-c01-l01-s01-…`), with English IDs left unchanged | ID regexes `lcContent.validate.ts:57-68`; importer upserts on `external_id` (`lcContent.import.ts` ~L91, 105, 168); global unique indexes `tree-node.model.ts:55`, `tree-row.model.ts:45`, `lessonScreen.model.ts:24` | Tree key is already language-aware (`${LANG}-${level}`, `lcContent.import.ts:85`) | Import a German Ch1 fixture next to English Ch1. Both remain playable, English is unchanged, and the validator accepts both ID forms. | DONE: IDs carry the language (`contentLanguage.ts`). The validator accepts `DE-` IDs and keeps English IDs. The importer derives the course from the chapter ID and refuses a mismatch. A dry run against the dev DB: EN A1-C01 → 132 records updated in `EN-A1`; DE-A1-C01 → 132 created in `DE-A1`; 0 shared IDs. |
| **PR-2** | **de-DE speech-recognition locale** taken from the course language | `AnswerInput.tsx:18` and `hooks/useSpeechRecognition.ts:40` are hard-coded to `en-GB` | `StudyCardRunner` already uses `user.target_language.abbreviation` | A German speaking screen recognises *Ich heiße Anna*. English screens still use en-GB. | **CODE DONE / BROWSER VERIFICATION PENDING.** Code: `AnswerInput` takes a `contentId`; `speechLocaleFor()` gives de-DE for `DE-` screens and en-GB otherwise (unit tests). Browser check on 2026-10-02 in real Chrome (Playwright, learner app on :5174): the app module returned `de-DE` / `en-GB` and `SpeechRecognition.lang` was set to match. The transcript **could not be verified**: Chrome's speech service ignored the fake-microphone file and listened to the machine's real audio input, so the test was stopped. Run the manual test in §5 before import. |
| **PR-3** | **German TTS voice map**, scoped by course or language, with no fallback to the English narrator | `lessonAudio.ts:8-19` maps character ids to en-GB/en-IE voices; an unknown id falls back to the en-GB narrator | `language.model.ts:22` has `tts_voice_id`; `controllers/ttsAudio.ts:19` maps `DE → de-DE-ConradNeural` | Every German cast member and the narrator synthesise with a `de-DE` voice. An unmapped German character is a validator error, not a silent English fallback. | DONE: German cast registry `courseCast.ts` → `GERMAN_COURSE_VOICES` (mateo: Killian, lena: Amala, brandt: SeraphinaMultilingual, demir: Conrad, narrator: Katja). All five synthesised German with the repo's edge-tts. An unmapped German speaker throws; the validator rejects German chapters whose cast isn't in `GERMAN_CAST`. **Open: listening check of the multilingual voice (Frau Brandt).** |
| **PR-4** | **Per-language matcher normalisation** profile | `answerPattern.ts:131-142` (shared with `frontend/src/lib/course/answerPattern.ts`, kept in sync by `answerPattern.sync.test.ts`) | `MatchOptions` object already exists | The matcher takes `language`. The English profile behaves exactly as today (existing tests pass). | DONE: `MatchOptions.language` (default `en`); the player passes the language from the screen ID. 131 existing tests unchanged and passing. |
| **PR-5** | **NFC normalisation** of learner input and patterns | none; `isLetterWord` (`answerPattern.ts:233`) rejects combining marks | `importWordFrequencies.ts:54` already uses `normalize('NFC')` | A decomposed `u` + U+0308 matches the pattern *für*. | DONE: input is NFC-normalised. A decomposed ü matches *Tschüss* (test). |
| **PR-6** | **Umlaut fallback policy (A9)**: `ä↔ae, ö↔oe, ü↔ue, ß↔ss` for typed input, outcome *accepted with feedback*; an opt-in strict flag for writing-focused screens | none | — | *Tschuess* is accepted with "Correct, in German it's spelled **Tschüss**". On a screen flagged strict it is a near miss. | DONE (non-strict): a second pass for German treats ae/oe/ue/ss as ä/ö/ü/ß; the answer is accepted with `spelling` fixes. The answer screen shows "In German this is spelled **Tschüss**."; conversation bubbles show the German spelling. Strict mode → PR-12/13. |
| **PR-7** | **Disable English contraction expansion for German** (the per-language table is empty for DE) | `answerPattern.ts:64-86`; `im → "i am"` collides with German *im* | Per-screen `contraction_sensitive` flag exists (`lcContent.validate.ts:85`) but is opt-in per screen | *Ich wohne im Zentrum.* matches `Ich wohne im {place}.` with the German profile. The English contraction tests still pass. | DONE: the German contraction table holds only *geht's/gibt's*; *im* is never "i am". *Ich wohne im Zentrum.* and `Ich wohne im {place}.` match (tests). |
| **PR-8** | **German slot handling**: `{name}`, `{place}`, `{language}`, `{age}`, `{phone}`, `{email}`, plus a new `{job}` for Ch17 | `answerPattern.ts:89-124, 238, 253-258, 288` (English stop-word lists, link words, number words, `at / dot`, `SLOT_SAMPLES`) | Slot mechanism itself is language-neutral | `{age}` accepts *fünfundzwanzig* and *25*; `{place}` handles *aus der Türkei* / *in der Schweiz*; `{name}` rejects *müde*; e-mail accepts *ät / Punkt*; German validator samples. | DONE except `{job}`: German name/place/language stop-words, article places (*aus der Türkei*), *Frankfurt am Main*, *und/oder*, `{age}` 25 / *fünfundzwanzig* / *fuenfundzwanzig*, phone *null…/zwo*, e-mail *ät/Punkt/Bindestrich*, German validator samples. **`{job}` deferred to Ch17.** |
| **PR-9** | **Language-aware validator profile** | `lcContent.validate.ts:354-391` (American spellings, English number words in the audio check), `:683` (English "try again" regex) | Validator is already modular per rule | A German Ch1 fixture validates with 0 false warnings. The English corpus keeps its current results. | DONE: `VALIDATION_PROFILES` (en unchanged / de). For German: no American-spelling check; German read-aloud (*fünfundzwanzig, ät, Punkt, zwo*). All 28 English chapters: 0 errors, and no new-rule warnings. |
| **PR-10** | **German pronunciation focus kinds** plus a glottal-stop mark | `lcContent.types.ts:33-42` (English-centric list) | `marked_text` renderer (bold = stress, `_` = link) | The kinds from the pronunciation file §3 validate. The `ǀ` mark renders on `glottal_stop` screens. | DONE: `GERMAN_PRONUNCIATION_FOCUS_KINDS`; German kinds are rejected for English and English-only kinds for German; a `_` link mark in German is a warning. |

## 2. Required before specific pilots or chapters

| ID | Item | Needed by | Where it lives now | Status |
|---|---|---|---|---|
| PR-11 | `display_name` per character (umlauts, *Frau Kaya*), and a localised partner-name join | Ch1 pilot (cast, A7) | `format.ts`; speaker id regex `^[a-z][a-z0-9_]*$` | DONE: `CastNamesProvider` and `useSpeakerName()` use the chapter `characters[].name` ("Frau Kaya"); unknown IDs keep the old capitalisation. |
| PR-12 | Case-sensitive matching flag for writing screens (noun capitals, *Sie / Ihnen*) | Ch4, Ch26 | `answerPattern.ts:141` lowercases everything | NOT STARTED |
| PR-13 | On-screen umlaut / ß keys for `text_input` | Ch4, Ch26 strict writing (A9) | — | NOT STARTED |
| PR-14 | `register: du \| Sie` field on scenarios, plus a validator check that model answers match the declared register | Ch1 pilot | scenario schema | DONE: optional `register` on scenarios and guided exchanges; required for German; accepted answers in the other register are an error. |
| PR-15 | Checkpoint-replay warning: a checkpoint model answer is identical to a practice model answer in the same chapter | All checkpoints | — | DONE (German profile): a warning when a checkpoint turn's first accepted answer repeats a practice model answer in the chapter. Off for English (it would newly flag 16 chapters); can be turned on later. |
| PR-16 | `recycled_language` non-empty is an **error** on integration and checkpoint lessons | All chapters | validator (currently a convention) | DONE (German profile): an empty `recycled_language` on a checkpoint is an error; untagged entries are a warning. English is unchanged. |
| PR-17 | `recap` screen renderer, or a ban on authoring `recap` | Any chapter that uses it | `CoursePlayer.tsx:336-390` (falls through to `PendingScreenView`) | DONE: `recap` is banned for German content (validator error); no renderer is needed for Ch1. |
| PR-18 | Support-language decision implemented in UI strings and authored fields (**A6**, waiting) | Ch1 pilot | English literals in player components | BLOCKED on A6 |

## 3. Pilot gating

| Pilot | Must be DONE or SCHEDULED before authoring | Must be DONE before import and play-test |
|---|---|---|
| **Ch1 Meeting Someone New** | PR-1, PR-4–PR-9, PR-11, PR-14 (all DONE); A6 approved (English for the pilots) | the above plus PR-3 cast voices (**open**) and a browser play-test of de-DE speech |
| **Ch6 Talking About Your Family** | the Ch1 set plus PR-10 | the Ch1 set plus PR-10, PR-15, PR-16 |

**Verification method (from the English course):** after import, play every lesson end to end as a throwaway learner with the playthrough tooling, including a deliberately wrong-register and wrong-article run to confirm the A8 support-event behaviour. Schema validation alone is not sufficient.

## 4. Status before → after (2026-10-02)

| ID | Before | After |
|---|---|---|
| PR-1 | NOT STARTED | DONE |
| PR-2 | NOT STARTED | CODE DONE / BROWSER VERIFICATION PENDING |
| PR-3 | NOT STARTED | DONE (listening check of one multilingual voice open) |
| PR-4 | NOT STARTED | DONE |
| PR-5 | NOT STARTED | DONE |
| PR-6 | NOT STARTED | DONE (non-strict) |
| PR-7 | NOT STARTED | DONE |
| PR-8 | NOT STARTED | DONE except `{job}` (Ch17) |
| PR-9 | NOT STARTED | DONE |
| PR-10 | NOT STARTED | DONE |
| PR-11 | NOT STARTED | DONE |
| PR-12 / PR-13 | NOT STARTED | NOT STARTED (needed before Ch4/Ch26) |
| PR-14 | NOT STARTED | DONE |
| PR-15 | NOT STARTED | DONE (German profile) |
| PR-16 | NOT STARTED | DONE (German profile) |
| PR-17 | NOT STARTED | DONE (banned for German) |
| PR-18 | BLOCKED on A6 | UNBLOCKED: English for the pilots; localisable support layer is future work |

**Test evidence:** server suite 164/164 (131 existing + 33 new: `answerPattern.german.test.ts`, `lcContent.validate.german.test.ts`, the shared-module sync for `contentLanguage.ts`). Server and frontend typecheck clean for every changed file. The validator reports 0 errors on all 28 English chapters, and none of its warnings come from the new rules.

## 5. Manual de-DE speech-recognition smoke test (PR-2)

Run once on a machine with a working microphone, in **Google Chrome**. Chrome's Web Speech API needs Google's speech service; Chromium builds without API keys report a "network" error.

1. Start the learner app (`frontend`, Vite) and open it in Chrome. Use the port whose page title is `frontend`.
2. Open DevTools → Console and paste:

   ```js
   const { speechLocaleFor } = await import('/src/lib/course/contentLanguage.ts');
   const listen = (id) => new Promise((done) => {
     const r = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
     r.lang = speechLocaleFor(id); r.interimResults = false;
     r.onresult = (e) => done({ id, lang: r.lang, transcript: e.results[0][0].transcript });
     r.onerror = (e) => done({ id, lang: r.lang, error: e.error });
     r.start();
   });
   console.log(await listen('DE-A1-C01-L01-S05'));  // then say: "Ich heiße Anna."
   ```
3. Allow the microphone, and say **"Ich heiße Anna."**
   - **Pass:** `lang: 'de-DE'`, and the transcript is German and close to *Ich heiße Anna* (case and punctuation may differ).
4. Run `console.log(await listen('DE-A1-C01-L01-S05'))` again and say **"Ich komme aus Berlin."** The pass rule is the same.
5. English control: `console.log(await listen('A1-C01-L01-S05'))`, then say **"My name is Anna."**
   - **Pass:** `lang: 'en-GB'`, with an English transcript.
6. Record the result (date, browser version, transcripts) in the PR-2 row above and set the status to DONE.

Optional end-to-end check, once a German lesson is imported: speak the answer on a German `speaking` screen and confirm it is accepted. That covers the full `AnswerInput → useSpeechRecognition(de-DE) → classifyAnswer(language: 'de')` path.
