# A1-C02 Batch A: owner review refinements

29 Nov 2026. Standalone preview only.

**Status:**
- The owner conditionally approved the three lessons and asked for focused refinements, which this report covers.
- **The revised lessons were then educationally approved and accepted (29 Nov 2026)**; see §10.

**What is in the repo:**
- **Script:** `author_c02_review.py`, which reads the backup taken before this round.
- **Records:**
  - `staging-review/CHANGES.json` (19 changes);
  - `staging-review/TEST_FIXTURE_CHANGES.json`;
  - before/after sheets in `before-after-review/`.
- **Backup:** `00-project/backups/2026-11-29-before-c02-batch-a-refinements/`.

**Not touched:**
- the frozen reference JSON;
- Chapter 1 content;
- later Chapter 2 lessons;
- the main app, its databases, import pipeline and worktrees;
- AI services.

## 1. Metadata

The legacy A1-C02-L04 position goes from 4 to 7, and L05 from 5 to 13. Nothing else changed in those files; the field-by-field comparison with the backup shows only `position`. The chapter now validates with **0 errors**.

## 2. Shared presentation (pattern_explorer, reused, no new screen type)

**`layout: "profile"`:**
- compact name selectors, then the selected person's facts;
- each fact (with its required Arabic meaning) is grouped with the authored lines that express it, through `lines[].fact`, and their audio.
- **L02-S12:** Maya / Leo → City "I'm from Cairo.", Country "I'm from Egypt.".
- **L03-S22:** Maya → Country, then "Are you from Brazil?" / "No, I'm not. I'm from Egypt."; Leo → Role.
- The generic ID-card picture is gone.

**`layout: "visitor_card"` (L03-S13):** one card with Name, Country and Role rows. Choosing a row reveals its own question and answer under it. The picture is gone.

**`layout: "perspective"` (L06-S21, L03-S28):**
- both `participants` with their fixed facts, the same for every model (L06: Maya Student, Alex Teacher; L03: Maya in Room B, and Alex);
- the selected speaker is marked "Speaking" and the other "Listening";
- the arrow points at the addressee and turns with the selection;
- screen readers hear "Maya speaks to Alex".
- Full and contracted forms sit with their own model:
  - L06: "I am a student." with Maya; "You are a student." and "You're Maya." with Alex;
  - L03: the two same-meaning rows with Alex.
- The L03-S28 host meaning is now لا، لستِ في الغرفة A. أنتِ في الغرفة B.

**Unchanged:** every view must be opened before Continue, nothing is scored, all text is authored, and audio stops on switching.

## 3. Lesson refinements

**L02:**
- **S24:** a `pairs` layout pairs each long name with its short form.
- **S39:**
  - goal "Meet a visitor." (my concise wording);
  - per-turn instructions "Give your city and ask back." / "Respond politely." (Arabic: اذكر مدينتك واسأل بالمثل. / ردّ بلطف.);
  - answers unchanged.
- **S40:** unchanged, personal and unscored. The authoring note says the `{place}` slot checks sentence shape only, and no learner text claims more.
- **Unchanged:** all country groups and recalls, the UK/US article practice, and S36–S38.

**L06:**
- **S02:** situation → dialogue. A situation requires the context line that repeated the title and the dialogue's facts. The picture, two lines and audio are kept, with an optional Arabic title اليوم الأول في الفصل.
- **S21:** perspective layout.
- **S25:** the options are Student / Teacher only.
- **S27:** the suggested dialogue:
  - Alex: "Hello. I'm Alex. I'm a teacher. And you?";
  - learner instruction "Give your name and role.": name Mia and role student, in either order;
  - Alex: "Nice to meet you, Mia.";
  - learner instruction "Say you are new here and respond politely.": *I'm new here* and *Nice to meet you, too* / *You too*, in either order.

  The goal is "Meet your teacher.", and the three functions stay separately required. Feedback names the missing part or the wrong fact.

**L03:**
- **S13:** visitor card. **S22:** profile. **S28:** perspective.
- **S14:** a `pairs` layout: "You're a student." → "Are you a student?" with *You're* / *Are you* marked, then the answer. The explanation and audio are unchanged.
- **S42:** the example that repeated the target was removed.
- **S17:** the prompt is "Say it in English."
- **S27:**
  - two labelled doors drawn as UI text (`notice.facts`, `fact_style: "door"`), with accessible names "Room A" / "Room B" and required meanings الغرفة A / الغرفة B;
  - the blank-door picture and the combined example are removed;
  - the three question/answer models and their audio are kept.
- **S36 and S37:** per-turn instructions:
  - S36: Confirm your name. / Correct your country. / Ask if Alex is a teacher. / Respond politely.
  - S37: Say no. / Say yes. / Say goodbye.

  Optional Arabic for each. Turns and answers unchanged.
- **Structure:** still 33 screens, with no break screens. The natural section boundaries stay after S21 (confirmation) and S44 (correction), as the report noted.

## 4. Per-turn instructions (new capability, approved)

- **Field:** a learner turn's `instruction`, with optional `localizations.ar.instruction`, in guided exchanges and scenario turns.
- **Display:** shown in the "Your turn" box for the current turn only.
- **Not a hint:** no hint or model is revealed, it isn't counted as support, and `move` stays internal.
- **Checker:** rejects an instruction that contains an accepted answer, and strips the field for the app's validator.
- **Role facts** remain visible independently.

## 5. Short-answer guard

**`tools/short_answer_guard.ts`** runs before the matcher (in the preview's typed and spoken answers and in scripted conversations).
- **Rejected:** a bare contracted affirmative short answer:
  - "Yes, I'm." / "Yes, you're.";
  - also when a sentence follows ("Yes, I'm. And you?");
  - straight or curly apostrophes, with or without the comma.
- **Feedback:** "In a short answer, use the full form: Yes, I am." (or "Yes, you are.").
- **Valid:** "Yes, I am.", "Yes, you are.", "No, I'm not.", "Yes, I'm a student.", "Yes, I'm Mia.". Full sentences with contractions are never touched.

**Tests:**
- **App matcher:** its tests stay as they were, including the limitation cases where the app accepts "Yes, I'm." (`TEST_LIMITATIONS.json`).
- **Preview guard:** separate `guard_reject` / `guard_pass` tests, 18 cases.

**Speech:** the guard sees only the transcript. A recogniser that writes "I'm" for a spoken "I am" would be rejected, and the reverse can't be detected.

**The app:** its matcher is unchanged; the production guard is backlog item 9f.

## 6. Test fixtures changed (recorded)

- **L06-S27:** `#1/#3/#5` were replaced by `#1/#3` for the revised turns. They cover either order, a wrong name, a wrong role, each missing part, incomplete "new / here", and exact feedback.
- **Guard cases** added to L03-S21, S44#1, S37#3 and S36#1.

**Result:** app-matcher cases **421/421** (L06-S27 fixtures replaced) and preview guard cases **18/18**.

## 7. Remaining limitations

- **`{place}` slot (L02-S40)** accepts any word (sentence shape only); a place-selection experience is a future enhancement.
- **Short-answer guard:** preview-only until the app adopts it.
- **Not tested:** recordings, speech recognition, a real screen reader, devices, learners.
- **Pictures:** the remaining ones are temporary.

## 8. Validation (final build, 29 Nov 2026)

Details: `validation-2026-11-29-review/VALIDATION.md`.

| Check | Result |
|---|---|
| App validator, A1-C02 | **0 errors** |
| App-matcher answer cases | **421/421** |
| Preview guard cases | **18/18** |
| `c02_checks.mjs` | **440/440** |
| `lesson_checks.mjs` (3 lessons) | **32/32** |
| Chapter 1 regression | 454/454 answer cases · 231/231 LX · 49/49 lesson · 34/34 checkpoint checks |
| Reference lessons | Unchanged; checks pass |

## 9. Review packs

`review-packs/A1-C02-L02.zip`, `A1-C02-L06.zip`, `A1-C02-L03.zip`. Each has this report, `CHANGES.json`, `TEST_FIXTURE_CHANGES.json`, the validation folder and its before/after sheets (16 in all).

## 10. Acceptance (owner, 29 Nov 2026)

**Accepted:**
- the revised L02, L06 and L03;
- the profile, visitor-card, perspective and pairs presentations;
- per-turn instructions and the preview-side short-answer guard, with their documented limitations.

**Metadata only:** the legacy L04/L05 position corrections are approved, but their content isn't.

**Snapshot:** `00-project/accepted/A1-C02-batch-a-v1.0/` has the three lessons, their answer cases (366 matcher + 18 guard), the chapter test file and manifest at acceptance, the preview contracts, these records, the validation and the known limitations, all with fingerprints. Check it with `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-batch-a-v1.0`.

**No further redesign pass.**
