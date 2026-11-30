# Lesson and chapter format

The shape of a LanguaCinema lesson file, for anyone (or any AI) writing one. The app's own validator is the final technical check (`tools/validate_with_app.ts`). Every screen type and its fields are in [SCREEN_TYPES.md](SCREEN_TYPES.md).

- **Technical contract:** this file and SCREEN_TYPES.md.
- **Educational standard:** [standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md](standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md). Fill in the [lesson brief](standards-v2/LESSON_BRIEF_TEMPLATE.md) before writing JSON, and the [QA checklist](standards-v2/LESSON_QA_CHECKLIST.md) before acceptance.
- **Examples of quality:** the reference lessons v1.0, `00-project/reference-lessons/v1.0/A1-C01-L01.json` and `A1-C02-L01.json`. They are not a screen sequence or screen count to copy; choose each lesson's activities from its own outcome.

## Files

- One JSON file per lesson (`lc-lesson/0.2`) and one per chapter (`lc-chapter/0.2`), in `levels/<level>/02-pilots/chNN-<slug>/data/`.
- File names: `<level>_ch<N>_chapter.json`, `<level>_ch<N>_lesson_NN.json`. The import command picks the name.
- British spelling.

## Lesson

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C04-L08",
  "chapter_id": "B1-C04",
  "position": 8,
  "kind": "lesson",
  "title": "Short Learner-Facing Title",
  "learner_promise": "One sentence the learner sees: what they will be able to do.",
  "micro_objective": "The teaching objective (internal).",
  "estimated_minutes": 12,
  "support_range": ["S0", "S3"],
  "target_language": { "core": ["new language taught here"], "exposure": ["heard but not taught"] },
  "recycled_language": ["B1-C04-L01: Have you ever…?"],
  "completion": {
    "title": "Nice work!",
    "ability": "You can …",
    "recap": ["up to 5 short lines"],
    "next_preview": "Next: …",
    "cta": "Continue to Lesson 9"
  },
  "screens": [ "… see SCREEN_TYPES.md …" ]
}
```

| Field | Rule |
|---|---|
| `id` | `<chapter id>-LNN`, e.g. `B1-C04-L08`. Never reuse or renumber an existing id. |
| `position` | The lesson's place in the chapter (1, 2, …). |
| `kind` | `lesson`, or `checkpoint` (needs `scoring`, `results` and usually `ai_scenarios`). |
| `estimated_minutes` | 1–60. |
| `support_range` | `[low, high]` from `S0` … `S5`. |
| `target_language.core` | Empty only for checkpoints, or for lessons that list `recycled_language`. |
| `target_language.supporting` | Proposed, optional. Alternatives the lesson presents explicitly for recognition. |
| `recycled_language` | What the lesson reuses, with the lesson id it came from. |
| `completion.recap` | 1–5 lines. |
| `screens` | Ids `<lesson id>-S01`, `-S02`, …; a screen added later is `-S07A`. |

Checkpoint lessons also have:

- `ai_scenarios`: scripted conversations with `id` (`B1-C04-AI-01`), `mode` (`checkpoint`), `band`, `title`, `situation`, `learner_role`, `goal`, `characters`, `support_level`, `allowed_language`, `forbidden_topics`, `turns`, `off_script`, `success_criteria`, `can_do_rubric` (0–3) and `feedback_examples`.
- `scoring`: components with weights adding up to 100. The split used so far (retrieval 10, listening 20, language control 20, can-do conversation 50) is a provisional convention, not a required weighting. Also a `pass` rule: `can_do_min`, `other_items_min_percent` and `critical_screens`.
- `results`: `mastered`, `passed` and `not_yet`. `not_yet` has `retry_targets`, each triggered by a required `learner_move` or a `critical_screen`.

Scored items allow one try, so their wrong-answer feedback must not say "try again". The real example is `.../data/b1_ch4_lesson_07.json`.

## Chapter

```json
{
  "schema_version": "lc-chapter/0.2",
  "id": "B1-C04", "level": "B1", "position": 4,
  "title": "The Six-Week Challenge",
  "can_do": "What the learner can do after the chapter.",
  "learner_goal": "The same, said to the learner.",
  "lessons": ["B1-C04-L01", "B1-C04-L02"],
  "characters": [{ "id": "maya", "name": "Maya", "visual_brief": "…", "voice_brief": "…", "reference_image": null }],
  "completion": { "title": "…", "ability": "…", "checklist": ["…"], "next_preview": "…", "cta": "Continue", "secondary_cta": "Review Chapter 4" }
}
```

Speakers in a lesson must be in the chapter's `characters`, or be `narrator`. The app has voices for maya, leo, alex, mia, nora, eli, sam, jordan, tariq, priya, jules and amina; a new character needs a voice added in the app.

## What makes a good lesson here

The full educational standard is [CONTENT_AUTHORING_GUIDELINES_V2.md](standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md). In short, and not as a template, a lesson should:

- **Outcome:** have one observable communicative outcome and a short learner-facing promise.
- **Story:** have a short scene from the chapter's story that the learner cares about.
- **Teaching:** teach useful language in context, with one short explanation, examples and audio, *before* asking for it.
- **Practice:** vary the practice and make it mostly conversational. Feedback on every wrong option says why and shows the fix, and "wrong" options must really be wrong.
- **Personal use:** let the learner use the language about themselves, ungraded.
- **Retrieval:** bring back earlier language in new situations.
- **Assessment:** keep explicit tests for checkpoint lessons only.

Also:

- **Learner text:** never show system or reviewer words to learners ("pattern", "demo", "graded", "self/teacher review"). Never claim to grade pronunciation or free writing.
- **Originality:** don't copy from Busuu, Duolingo or any other course; write original stories and text.
- **Answer checking:** every typed or spoken answer (`pronunciation`, `text_input`, `speaking`, learner turns in `guided_exchange` and scenarios) has at least one meaningful `near_misses` entry. Choice, reorder and matching screens have none. Any bold model answer in feedback must itself be accepted. The matcher expands only I'm, you're, what's, it's, that's, he's, she's, we're, they're, don't, doesn't, isn't, aren't and can't. List every other contraction in both forms: `(My name's|My name is)`, `(I've|I have)`. Every new lesson comes with its own answer tests (accepted, near miss and no match).
- **Proposed types not yet tested at runtime:** `reply_choice`, `open_response`, `word_forms` and `dialogue.listen_first` render in the preview, but only the reference-lesson features have runtime checks. Check one in the preview for your use before relying on it. `open_response` is self-review, never automatic writing assessment.
- **Images:** a screen with a letter id (`S07A`) can't carry an image (the app's image ids allow only `sNN`). Give a new image-bearing screen a fresh numeric id.
- **Arabic: required or optional?** Anything needed to answer (word meanings, recall cues, Arabic options) is required content in the base fields. Only optional help goes in `localizations.ar.<field>`, which the learner can switch off. Never join English and Arabic with " · " (see SCREEN_TYPES.md).
- **Target language:** `target_language.core` is what the learner must produce; `supporting` (proposed) lists alternatives the lesson presents explicitly for recognition (e.g. *My name is …* next to *I'm …*); `exposure` is language only heard in passing.
- **Role-plays:** give the learner's assigned facts in a `role` card (`Country: Japan`), never the sentence to say. This works on `speaking`, `guided_exchange` and (owner approval 28 Nov 2026) `ai_conversation`; since the LX audit (proposed) also on `ai_setup`, which then shows a short setup (the scenario's `goal`, who you talk to, the card). A scenario's `goal` and `situation` may have optional support text in `ai_scenarios[].localizations.ar`.
- **`ai_conversation` is a scripted role-play, not AI:** authored turns, accepted answers and deterministic matching, with no AI service. Learner-facing titles say Role-play or Conversation practice. Real AI conversation is a possible future enhancement, not a current feature.
- **Unknown partners (LX-03 speaker reveal, proposed):** when the learner has to ask someone's name, add `speaker_reveal: [{"speaker": "leo", "before": "New visitor", "at": 2}]` to the guided exchange (or to the scenario of a role-play). The name must not appear anywhere the learner sees before line `at`: title, situation, goal, setup, earlier lines, or the feedback of earlier turns (write "Ask their name", not "Ask Leo"). The checker rejects a leak.
- **Scene changes in a role-play:** a narrator line is shown as a divider, not a speech bubble; label it with a scenario `dividers: [{"at": 13, "label": "Later", "localizations": {"ar": {"label": "لاحقًا"}}}]`.
- **Checkpoints:** every scored item takes one attempt, so its feedback must not invite a retry. In a scored role-play, near-miss feedback without a bold model counts as a hint (can-do 2); a bold model counts as "after model" (can-do 1); a skipped required turn scores 0. Keep `useful_language` empty in a checkpoint (the "What can I say?" help isn't counted as support). A retry after "not yet" is practice: the first-attempt result stands. Result titles say "Checkpoint passed" / "Not yet — practise and try a new checkpoint.", never "mastered" (owner, 29 Nov 2026); "Try a new checkpoint" starts a fresh attempt. Put the conversation before standalone items that would give away its answers, and keep reading and writing practice unscored, after the scored items.
- **Recall:** a short prompt ("Say it in English.") plus a `cue`. No "you can type instead" hint; the screen already offers typing.
- **Fewer page turns, same practice:** show 2–4 related new words together with a `set` group, and keep each recall screen separate (a `sequence` group can frame them). `matching` is recognition: add it, don't replace recall with it.
- **Writing tasks (owner decisions 30 Nov 2026):** use `open_response` with `allow_speech: false`. Give `support` as `keywords` (one idea per line, never sentence frames), a `checklist` of up to five self-review points with `localizations.ar.checklist` (same length) and `localizations.ar.feedback_done`, `watch_for: []` unless a tip is genuinely useful, and a `model` (narrator audio) that stays hidden until asked. Nothing is graded: the screen is recorded as "submitted", and the learner's exact text (first and latest draft) is kept for the session only.
- **Compact presentation (owner approval 30 Nov 2026):** a `notice` with `layout: "conversation"` shows two characters' examples as a short chat (then the explanation, then any narrator examples). A `guided_exchange` with `compact: true` drops the Your details / Your goal panel and the "Your turn" label when they only repeat the title and the question; for people's facts, use a `read_only` information board with one card per person (cards titled with the cast name get an avatar). Don't add per-turn instructions that only repeat the partner's question. Examples: A1-C02-L12-S21, S24.
- **One conversation, several questions (Shared Audio Comprehension; owner approval 30 Nov 2026):** put 2–5 `choice` questions in a `listening` group with the conversation as `group.source` on the first question (no `stimulus` on the questions, `transcript_after` false), then a `dialogue` with the same lines right after the group, so the words come once the questions are done. Don't quote the conversation in prompts, options or feedback. Use single-clip listening items for one utterance. See `SCREEN_TYPES.md` → Groups.
- **Several short encounters (LX Design Audit v1, proposed):** use `scene_sequence` when the learner needs to see two or more different moments one at a time (the same place in the morning, afternoon and evening; a wrong name card, then the corrected one). Each scene has a label and any required cue as text outside the picture, 1–6 lines with audio, and optionally a name card (`badge`) or `facts`. Visiting every scene unlocks Continue; it is never an answer. One coherent conversation stays a `dialogue` or `situation`.
- **What changes in a sentence (proposed):** use `pattern_explorer` when the learner needs to see which part changes: 2–4 fully written models chosen by fact cards (Friend: Leo / Friend: Mia), each with its own audio, plus optional contrast rows (Name only / Name + relationship). Never generate a model by replacing words; never show a model during later unsupported recall. Trying every model unlocks Continue; nothing is scored.
- **Profiles and perspective (A1-C02 Batch A, proposed):** `pattern_explorer` also takes models made of several authored `lines` (a question and its answer, each with its own speaker and audio), an optional card `name`, and `speaker`/`addressee` to show who says a sentence to whom (both names and an arrow; never inferred from a picture). A fact label can carry its required meaning (`{"label": "City", "meaning": "مدينة", "value": "Cairo"}`).
- **Per-turn instructions (proposed, owner decision 29 Nov 2026):** a learner turn in a guided exchange or scripted role-play may carry `"instruction": "Give your city and ask back."` and `"localizations": {"ar": {"instruction": "…"}}`. Only the current turn's instruction is shown. Say the task, never the words to use; it is not a hint. `move` is an internal label and is never shown.
- **Explorer layouts (proposed):** `pattern_explorer.layout` = `profile` (a person's facts, each with the lines that express it via `lines[].fact`), `visitor_card` (rows that reveal their question and answer) or `perspective` (two `participants` with fixed facts, the speaker marked, an arrow; put each full or contracted form in that model's `contrast`).
- **Information gaps (A1-C02 Batch C Information Board; approved by the owner, 30 Nov 2026):** when the learner must ask to find facts out, give the guided exchange an `information_board` (1–2 cards, unknown fields `value: null`, each label with its required Arabic `meaning`), put `reveal: [{card, field, value}]` on the partner reply that states each fact, and `active_card` on learner turns when there are two groups. Name nothing hidden before its reply (title, situation, goal, instructions, feedback, earlier lines). Use `mode: "read_only"` for a list of known facts to check. Practice only: never scored, never in a checkpoint. Example: A1-C02-L10-S08, L10-S21, L11-S17, L11-S18.
- **Group perspective (A1-C02 Batch B; approved by the owner, 29 Nov 2026):** the same `perspective` layout with 2–4 `participants` (facts optional), explicit `groups: [{id, members, facts?}]` (shared facts only), a list `addressee` and a `referent` (who the model is about). Use it for *we* / plural *you* / *they* / *he*–*she*: the person or group spoken about is shown apart from the speaker and the listeners, so membership is never inferred from a picture or a name. Each model is still fully authored (lines with their own audio).
- **Role card heading (A1-C02 Batch B, proposed):** `role.title` (e.g. "Practice card", `localizations.ar.title` بطاقة تدريبية) replaces "Your role" for assigned fictional facts or a card about other people; `role` may also sit on `text_input` for fact-based controlled writing.
- **Short answers and open slots:** the app's matcher expands I'm and you're, so on its own *Yes, I'm.* would pass a *Yes, I am.* pattern. The preview now rejects a bare contracted affirmative short answer before matching (`tools/short_answer_guard.ts`); the app still needs the same guard (backlog 9f). Teach the full short answer and keep a recognition item for it. Test the guard with `guard_reject` / `guard_pass` in the answer tests, separately from the matcher cases. A `{place}` slot checks sentence shape, not geography. Record such cases as limitations in the tests, not as success.
- **Answer tests** may also check which near miss fired: `"feedback": {"<near answer>": "<expected feedback>"}` in a test entry.
- **Facts, not pictures, carry meaning:** right and wrong names, roles and times are text (`facts`, `badge`, `cue`, `role`). A picture helps only when it makes a situation clear; no task may depend on one. `cue.image` is decoration beside a required text cue. Preview pictures come from `demo/assets/images/manifest.json` (temporary until final artwork); check fallbacks with `?images=off`.

## Getting it in

`node tools/import_lesson.mjs <file.json>`. It validates with the app's code first, writes nothing if there are errors, and writes only into this repo (the chapter folder and a backup), never into the app or a database. Then validate the chapter with the lesson's answer tests, rebuild the preview with `node demo/build_preview.mjs`, play the lesson (support text on and off, wrong answers, retries), run `tools/check_reference_lessons.sh`, and fill in the QA checklist. See [standards-v2/README.md](standards-v2/README.md) and [README.md](README.md).

**Note for B1-C04:** that chapter's files are generated by `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/source/author_c04_r4.py`. Rerunning that script overwrites imported changes, so tell Claude what was imported.
