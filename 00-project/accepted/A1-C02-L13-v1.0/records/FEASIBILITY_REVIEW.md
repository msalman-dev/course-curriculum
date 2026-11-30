# L13 "Writing Your Personal Profile": feasibility review (Claude, 30 Nov 2026)

Review of `source/L13_EXPERIENCE_DESIGN.md` v1.0 and the 11 visual references against the preview's actual code. No JSON was written and nothing was implemented.

## Verdict

All eight screens can be built with existing screen types: `lesson_opening`, `notice`, `choice`, `open_response` and `recap`. No new screen type is needed.

The writing screen (`open_response`) already gives:
- writing only, no microphone (`allow_speech: false`);
- a multiline box, with the action disabled until there is text;
- the learner's own text shown after submitting, with its line breaks kept;
- "Edit my answer", which puts the text back for revision;
- the example hidden until "Compare with an example", and hiding it again;
- a checklist that doesn't block Continue;
- a neutral note ("Saved · not graded") and the authored `feedback_done`.

There are **three genuine gaps** and three small presentation tweaks.

## Genuine gaps (need a decision)

1. **First and revised draft are not kept.**
   - Only the latest submitted text exists, in memory. A resubmission replaces the first draft, and nothing is saved anywhere.
   - The preview's answer record also logs `true` ("first try correct") on the first submit, which is misleading for ungraded writing (learners don't see it).
   - **Smallest fix:** the preview keeps both drafts in the screen's own record and logs "submitted" instead of "correct". No lesson field is needed. Real storage of the text is app work (backlog).
2. **No Arabic support for the checklist and the closing text.** `checklist` items and `feedback_done` are not localizable today: only `prompt` and `situation` are on this screen. The design asks for Arabic for all five checklist items and the closing text. Options:
   - (a) **approve `localizations.ar.checklist`** (an array of the same length) and `localizations.ar.feedback_done`: a small contract addition;
   - (b) keep the checklist and closing text in English only.
3. **The mobile keyboard can't be fully verified here.** The writing box is in the page flow and the Continue bar is sticky. I can check a keyboard-sized viewport (the box and its action stay visible above the bar) in the preview, but not real phones.

## Presentation tweaks (no contract change)

- **Writing box:** 5 visible lines instead of 4.
- **Keyword support** (`support.kind: "keywords"`): shown as compact chips, one per line of the support text, as in the reference. Arabic meanings can sit beside each keyword in the base text, since they are required content.
- **Submit label:** "Review my writing" instead of "Done" when `allow_speech` is false. B1-C04's open_response screens use speaking too, so they keep "Done".

## Screen notes

- **S02 (notice):** one example holding the whole paragraph, with an "Example profile" tag (`label`) and narrator audio, which the contract requires. No autoplay.
- **S03 (notice):** the reference's two parts ("Capital letters", "Full stop") map onto example `label` tags. Punctuation-only highlights (the full stop) are already drawn in a tinted box.
- **S05 (notice):** "Full form" / "Short form" are example labels. Highlight "I am" / "I'm" as units; skip a separate apostrophe mark, because overlapping marks aren't reliable.
- **S04 and S06 (choice):** fine as designed; the stimulus text stays visible.
- **S07:** the model reuses Farah's profile, with narrator audio, which `open_response.model` requires. `watch_for: []`; omit `look_for`.
- **S08 (recap):** recap items have no Arabic field (as in every lesson so far). The lesson's completion text is neutral.
- **Ids and names:** no earlier L13 file or archived L13 ids exist, so S01–S08 are free. "Farah" and "Hiba" appear nowhere in Chapters 1–2.
- **Content check:** S04's lowercase option "egypt" is intended. It doesn't trip the validator's "differs only in case" rule.

## Visual references

They are clear and useful as hierarchy and state guides:
- 07a: empty;
- 07b: draft;
- 07c: review with checklist;
- 07d: compare.

The app's own components cover every state; none of the SVGs need embedding. The workflow is recorded in AGENTS.md and in the ChatGPT kit's `PROMPT.md`.
