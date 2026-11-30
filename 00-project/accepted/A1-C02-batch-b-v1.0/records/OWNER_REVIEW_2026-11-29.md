# Owner review: A1-C02 topic refactor and Batch B v1.1 (29 Nov 2026)

Received from the owner in the session on 29 Nov 2026 (pasted text, recorded verbatim below). It approves the vocabulary-scope policy, the revised L02/L03 and Batch B v1.1 with focused corrections. The implementation of this pass is in `IMPLEMENTATION_REPORT.md`.

---

The Topic Refactor and Batch B v1.1 have been educationally reviewed.

The new vocabulary-scope policy is approved. The revised 26-core / 8-optional allocation is accepted.

Do not perform another general redesign pass.

## 1. Deferred Topics requirements

Confirm that the existing deferred Topics backlog explicitly includes the Personalised Vocabulary Explorer:

- Browse and search topic vocabulary.
- Select individual words or related word groups.
- Save selected vocabulary to a personal collection.
- Practise only selected vocabulary through flashcards, recall, matching, listening and compatible games.
- Track optional vocabulary progress separately from course progress.

This is documentation only. Do not implement the feature now.

## 2. Accept revised Batch A

Approve the current revised versions of A1-C02-L02 and A1-C02-L03.

Preserve the original accepted snapshot and create an appropriately versioned accepted snapshot for the revised content.

L06 remains unchanged.

## 3. Focused Batch B corrections

### L08

- S05: replace the misleading Arabic plural label شخصان with wording that means two or more people. Prefer the corresponding student/teacher meanings.
- S12: change the English explanation to: "Use you to ask the group. Use we to answer for the group. Use the full form in a positive short answer."
- S14: make the learner's membership in the group explicit in English. Use "You are both students. Alex asks: Are you students?" Preserve the short-answer contrast and existing answer objective.
- Preserve the remaining activities and stable screen IDs.

### Shared perspective capability

Approve the multi-participant perspective extension and practice-card contracts.

Use الحديث عن as the Arabic label for About.

Record compact perspective layouts and clearer multi-person fact cards as future UX refinements. Do not undertake a broad renderer redesign now.

### L04

Approve the revised educational content without additional nationality teaching.

Preserve its 15-screen structure.

Record clearer multi-person fact-card presentation as a reusable improvement for the upcoming information-gap lessons.

### L09

Approve the new lesson focus and 18-screen structure.

Make two focused transfer-practice improvements:

- S31: use a fresh fictional mixed-role pair, such as Visitor A (Student) and Visitor B (Teacher), both in Room A. Require "They're in Room A." or its full form. Update near misses, feedback and tests consistently.
- S27: change the practice facts to Teachers and Room B. Require the corresponding joined sentence with and, including natural full and contracted variants. Do not repeat the exact S26 model as the required practice response.

Preserve all other learning objectives and activity IDs.

## 4. Character consistency

Document the distinction between recurring characters, fictional practice characters and learner-assigned roles.

Recurring character facts should remain consistent within the established narrative. Independent fictional practice cards may vary, but avoid confusing identity changes across adjacent activities.

Do not rewrite all existing character data in this pass.

## 5. Chapter metadata

Update Chapter 2's outdated description, goal and completion text.

Title: Getting to Know People.

Can-do: Exchange basic personal information, introduce people, and ask about and check facts about individuals and groups.

Learner goal: Talk about yourself and other people, ask questions, and correct simple misunderstandings.

Completion: You've practised exchanging personal information and talking about individuals and groups.

Remove obsolete claims about residence and spoken languages. Preserve the approved 13 lesson IDs and positions.

## 6. Verification

Run the relevant validator, matcher, preview and regression tests. Record all modified test fixtures.

Return the affected review packs and the L07 review pack, which was missing from the attachments provided to ChatGPT.

Keep L07 unchanged until its independent review.

No later lesson authoring, AI services, main-app integration, database changes or final artwork.
