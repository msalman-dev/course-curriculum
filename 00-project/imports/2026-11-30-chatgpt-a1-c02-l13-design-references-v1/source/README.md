# L13 — Visual inspiration handoff

The attached SVGs are **optional visual references**, not a pixel-perfect specification or binding UI contract. This instruction overrides any wording in the earlier experience-design file that requires matching a visual reference exactly. The lesson's educational objectives, authored content, writing-only task, hidden model, self-review and honest neutral feedback remain the controlling requirements. Claude has full freedom to choose layout, colors, spacing, icons, interaction presentation, components and responsive behavior appropriate to the current app. Inspect the existing design system and reuse its components. Do not paste SVGs into the runtime as the UI or treat them as final illustrations. They are static states; buttons are not interactive.

## Screen map

| File | Lesson position | Idea |
|---|---|---|
| 01-opening.svg | 1 | Compact introduction |
| 02-model-profile.svg | 2 | Read an uninterrupted paragraph |
| 03-writing-conventions.svg | 3 | Highlight letters and punctuation |
| 04-capital-letter.svg | 4 | Recognition with visible stimulus |
| 05-spaces-apostrophes.svg | 5 | Full and short forms |
| 06-sentence-boundary.svg | 6 | One-line unpunctuated stimulus; no layout clue |
| 07a-write-empty.svg | 7 | Empty writing area and optional keyword support |
| 07b-write-draft.svg | 7 | Filled example state; also illustrates editing |
| 07c-review-checklist.svg | 7 | Draft plus review checklist |
| 07d-compare-example.svg | 7 | Optional comparison state; return to checklist/edit |
| 08-recap.svg | 8 | Neutral completion |

All wireframes use a 390×844 reference canvas with illustrative English and selected Arabic support. The actual app must provide all authored Arabic support, preserve raw text and handle small screens, keyboard and scrolling. The examples are illustrative, including progress, button placement and sample learner draft. Never prefill the example draft for real learners. For the empty draft, the real action is disabled until valid non-whitespace text. Runtime may use a single scrollable review page rather than separate views. Confirm that writing-only mode, edit/review, and evidence retention work in the existing component; report gaps instead of inventing fields or claiming automatic assessment.

These are 11 SVGs for **8 lesson screens**, not 11 new screen IDs. No production JSON, engine changes or final acceptance in this package. The lesson design is still subject to owner approval. Do not change accepted lessons or start unrelated work.
