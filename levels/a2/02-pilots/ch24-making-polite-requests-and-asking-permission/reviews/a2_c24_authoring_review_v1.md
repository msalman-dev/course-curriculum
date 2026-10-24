# A2 Chapter 24 — Authoring Review v1

**Syllabus source:** English A2 canonical v3 treated as locked, specifically A2-C24 and its five lesson outlines.
**Engine reference:** Previous Chapter 23 and Chapter 22 authoring drafts, `lc-chapter/0.2` and `lc-lesson/0.2`.
**Status:** AUTHORING DRAFT. 530 offline structural assertions passed, 0 failed. No live product validation.

## Syllabus fidelity and scope decisions

- **KEEP:** Exact approved chapter number, title, Can-Do statement and five lesson titles/objectives/order. No change to Chapters 1–23 or 25–27.
- **KEEP:** Language sequence: small favours with `Can/Could you ...?` → `borrow/lend` and object pronouns → requesting permission with `Can/Could I ...?`, `Is it OK if ...?`, receptive `May I ...?` → refusals and alternatives → transfer.
- **KEEP:** A1-C04, A1-C18, A2-C19 hard prerequisite references. A2-C23 is recycled for courteous reactions and alternatives.
- **KEEP:** Original scenario brief expanded narrowly: Alex prepares a group project; Mia is a peer, Leo is community-centre staff. The difference between peer requests and asking a staff member is deliberate.
- **KEEP:** Lessons 4 and 5 contain **no new core language**; they practise combinations of earlier language. Incidental setting vocabulary is supported by context.
- **KEEP:** Pronunciation foregrounds natural request stress, non-demanding intonation, and clear nouns/actions, not phonetic testing.
- **KEEP:** Checkpoint transfers to a community art afternoon with a peer marker refusal and a staff permission condition. It does not repeat the group-project dialogue or the practice conversation.

## Deliverables and skills

- One chapter JSON; **5 complete lesson JSON files**; 57 screens distributed [13, 13, 13, 9, 9].
- Three original input dialogues, four reading/notice activities, three pronunciation activities, four guided speaking screens and five short-text writing screens.
- Controlled practice includes fourteen choice screens and five word-reorder tasks. Wrong options and near misses provide action-specific feedback.
- Two original Scripted Conversation Practice scenarios, one integration and one checkpoint, each with four required learner moves, acceptable variants and focused repairs.
- Learner-facing prompts never expose the matcher internals; accepted examples and near-miss definitions are authoring metadata only, not a tested runtime semantic matcher.

## Checkpoint evidence design

**Transfer setting:** neighbourhood art afternoon, unfamiliar to the integrated group-project conversation. Ask Maya for a marker; Maya declines because she needs it and offers a different colour. Ask staff Leo for a display stand, respect the hallway restriction, and return it before five.

**Critical item:** A2-C24-L05-S03, a listening selection that tests **both** the allowed area (art corner) and the reason for refusal (keep the hallway clear). Credit requires the entire combined meaning, not just recognising one word.

**Five scored components and weights:** listening comprehension 20%, peer request 10%, permission word order 10%, action from written notice 10%, **conversation Can-Do evidence 50%**. These are four individually scored screens plus one scored conversation component.

**Gate:** Can-Do conversation ≥ 2, other four components ≥ 70%, and the one critical listening item correct. Missing content triggers a per-screen or per-conversation-move retry, rather than restarting the full chapter.

**Natural variations:** Writing and speaking tasks list multiple variants including `Could you lend me ...?`, `Could I borrow ...?`, `Can I ...?` and `Is it OK if ...?`, as appropriate. Unlisted meaning-equivalent language must be tested in the live matching engine; exact matches alone are not proof of valid acceptance.

## Editorial review labels

- **KEEP:** CEFR A2 realism, short turns, high-frequency phrases, contextual borrow/lend distinction, staff politeness, clear permission conditions.
- **KEEP + IMPROVE before release:** Audio-only critical item **must hide text** until response; the `situation.lines[].text` authoring representation can be shown by some renderers and would otherwise invalidate listening evidence.
- **KEEP + IMPROVE before release:** Test a flexible matcher on variants, with attention to who lends/borrows and avoiding granting permissions that were refused.
- **KEEP + IMPROVE before release:** Verify teacher/reception staff voices and existing character assets; image descriptions are placeholders for commissioned visuals, not actual generated media files.
- **MOVE / SPLIT / ADD / REMOVE:** None. Such changes would alter the locked syllabus without a genuine gap.

## Local checks and release blockers

- **530 assertions passed / 0 failed**. Checked exact chapter/lesson identities, `lc-*` field presence, screen shapes against the previous package, activity targets, audio-text consistency, authored feedback, role and turn continuity, scoring links and weights, critical references, prerequisites, transfer difference and retry coverage.
- **No live LanguaCinema repository validator, JSON importer, audio synthesis, speech recognition, TTS playback, visual asset resolver, scoring runtime, answer matcher or browser playthrough was executed.** Schema-field alignment with prior drafts is not a certification of the actual repository contract.
- Audio-script text is present in JSON for production and editorial use. Gate the checkpoint script before the listening answer, not simply through the choice screen's `transcript_after` setting.
- The four text-input/speaking sample expressions are **not** a complete natural-language validator. Manually test contractions, synonyms, small errors, forbidden alternatives, correct object direction, and register before release.
- Score gate and retry routing are specifications; confirm actual runtime behavior including critical failure despite high total score, conversation 0–1 despite a strong discrete score, and successful targeted retry unlocking the chapter.

**Verdict:** **KEEP + IMPROVE — Ready for repository QA as a Chapter 24 authoring draft, not production-certified.**
