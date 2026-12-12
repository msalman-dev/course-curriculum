# L09 — final educational review, 12 December 2026

**Status: KEEP + IMPROVE — native review candidate v1.1.1; awaiting owner manual playthrough/acceptance.** No new lesson design, no new screen IDs, no runtime changes, no merge/deployment. Reviewed the actual native lesson at cd5cb4b9136d2e58782ec771ee75e434ce994715, FormCompletionView, TeachingPlus, localization, form matcher and answer fixtures. The owner's approved 17-screen v1.1 sequence remains intact.

## Benchmark and decisions
Cambridge Empower Second Edition A1 Workbook, Unit 2C, printed p. 13 (Skills for Writing): extracting details from a personal profile into a form, alphabet/spelling practice, then completing a form. Printed p. 12 practises personal-information questions and question intonation. Our original lesson focuses on the written form and transcription; questions belong in the following registration lesson when useful. No copied examples. The benchmark's nationality and office details are not additional compulsory fields here. Its free personal form is adapted into a fictional reference-card task for privacy and objective validation.

- S01–02 KEEP: situate the contact sheet before language teaching; first/last labels are context before explicit instruction.
- S03–07 KEEP + IMPROVE: one target audio per card, visually marked name parts, surname recognition only, immediate retrieval. Restore S07's optional Arabic capitalization note from the approved v1.1 design. English note and required Arabic meaning unchanged.
- S08–11 KEEP: compose full name, transfer name parts in different order, identify empty field and correct swapped values. S10 is intentionally a very easy form-literacy bridge, not independent comprehension evidence.
- S12–15 KEEP: two audio fields at a time, written answers hidden before playback, exact information recording, assisted completion distinguishable, aggregated contact sheet. S14 provides possible street spellings without revealing which is heard. Review preserves actual entered variants.
- S16–17 KEEP: final six-field fictional form; collapsible reference remains available. This measures label comprehension and accurate transfer, not recall from memory or independent spoken registration. Cultural naming note retained. No grade.
- All 17 activities, 10 audio scripts, 17 field answer definitions, answer fixtures, IDs, correct answers, and chapter position remain unchanged. There is one content-only addition: S07 localizations.ar.note. No new engine capability.

## Verified CI baseline
Run https://github.com/msalman-dev/course-curriculum/actions/runs/47816919833 at cd5cb4b9136d2e58782ec771ee75e434ce994715: completed success; L09 0 errors/0 warnings; C03 0 errors/17 warnings; 392 app matcher cases and 154 form field cases clean; preview built successfully. Snapshot report-only failures for C02 batches A v1.0/v1.1 and B v1.0 remain separate pending issues; no changes to them. Artifact preview ID 16059430173. Deploy skipped because this is a PR. This evidence predates the one optional Arabic localization addition; the new commit must receive its own quick CI result before acceptance. No local automated browser suite run (owner's policy for content-only changes).

## Owner playthrough before accepting
1. S03/S05/S07: one audio button each, name highlights clear, surname written only; S07 Arabic note follows support toggle. Required meanings remain.
2. S08–11: enter wrong/then correct names; correct fields remain locked; empty form cannot be submitted.
3. S12–14: no answers before audio; normal/slow audio intelligible, especially letters and digits; allow retry; help is explicit and ungraded; leading zero and email punctuation preserved.
4. S15: six recorded fields appear from the earlier screens, assisted values labelled. S16: sticky collapsible reference stays available at 320/390 px, no answer obscured by footer/keyboard; no requirement to provide real data.
5. S17: recap, completion and next lesson navigation. Confirm Arabic support on/off, no horizontal overflow, and keyboard on actual phone. Actual browser/voice/screen-reader behavior is not verified by source inspection or CI build.

The next lesson remains L05 (position 11) after owner review of L09. Do not mark L09 accepted or create a frozen snapshot before the owner confirms their manual playthrough. Chapter regression at chapter acceptance.
