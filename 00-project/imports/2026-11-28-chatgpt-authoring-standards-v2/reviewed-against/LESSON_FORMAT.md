# Lesson and chapter format

The shape of a LanguaCinema lesson file, for anyone (or any AI) writing one. The app's own validator is the final check (`tools/validate_with_app.ts`). Every screen type and its fields are in [SCREEN_TYPES.md](SCREEN_TYPES.md). A complete real lesson to copy from: `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/data/b1_ch4_lesson_01.json`.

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
| `recycled_language` | What the lesson reuses, with the lesson id it came from. |
| `completion.recap` | 1–5 lines. |
| `screens` | Ids `<lesson id>-S01`, `-S02`, …; a screen added later is `-S07A`. |

Checkpoint lessons also have:

- `ai_scenarios`: scripted conversations with `id` (`B1-C04-AI-01`), `mode` (`checkpoint`), `band`, `title`, `situation`, `learner_role`, `goal`, `characters`, `support_level`, `allowed_language`, `forbidden_topics`, `turns`, `off_script`, `success_criteria`, `can_do_rubric` (0–3) and `feedback_examples`.
- `scoring`: components with weights adding up to 100. The usual split is retrieval 10, listening 20, language control 20 and a can-do conversation 50. Also a `pass` rule: `can_do_min`, `other_items_min_percent` and `critical_screens`.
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

These are not a template, but a lesson should:

- **Story:** have a short scene from the chapter's story that the learner cares about.
- **Teaching:** teach useful language in context, with one short explanation, examples and audio, *before* asking for it.
- **Practice:** vary the practice and make it mostly conversational. Feedback on every wrong option says why and shows the fix, and "wrong" options must really be wrong.
- **Personal use:** let the learner use the language about themselves, ungraded (`open_response`).
- **Retrieval:** bring back earlier language in new situations.
- **Assessment:** keep explicit tests for checkpoint lessons only.

Also:

- **Learner text:** never show system or reviewer words to learners ("pattern", "demo", "graded", "self/teacher review"). Never claim to grade pronunciation or free writing.
- **Originality:** don't copy from Busuu, Duolingo or any other course; write original stories and text.
- **Answer checking:** every answer screen has `near_misses` (at least one), and any bold model answer in feedback must itself be accepted. The matcher doesn't expand I've, haven't, hasn't or didn't, so list both forms: `(I've|I have)`.
- **Arabic: required or optional?** Anything needed to answer (word meanings, recall cues, Arabic options) is required content in the base fields. Only optional help goes in `localizations.ar.<field>`, which the learner can switch off. Never join English and Arabic with " · " (see SCREEN_TYPES.md).
- **Target language:** `target_language.core` is what the learner must produce; `supporting` (proposed) lists alternatives the lesson presents explicitly for recognition (e.g. *My name is …* next to *I'm …*); `exposure` is language only heard in passing.
- **Role-plays:** give the learner's assigned facts in a `role` card (`Country: Japan`), never the sentence to say.
- **Recall:** a short prompt ("Say it in English.") plus a `cue`. No "you can type instead" hint; the screen already offers typing.
- **Fewer page turns, same practice:** show 2–4 related new words together with a `set` group, and keep each recall screen separate (a `sequence` group can frame them). `matching` is recognition: add it, don't replace recall with it.

## Getting it in

`node tools/import_lesson.mjs <file.json>`. It validates with the app first and writes nothing if there are errors. Then rebuild the preview with `node demo/build_preview.mjs` and play the lesson. See [README.md](README.md).

**Note for B1-C04:** that chapter's files are generated by `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/source/author_c04_r4.py`. Rerunning that script overwrites imported changes, so tell Claude what was imported.
