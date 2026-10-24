# A2 C22 — Authoring Review v1

**Curriculum source:** approved English A2 v3 canonical proposal, Chapter 22 record.
**Source of schema patterns:** earlier English A2 Chapter 10 authoring package (lc-lesson/0.2 and lc-chapter/0.2).
**Status:** AUTHORING DRAFT; live LanguaCinema validator, matcher, importer, TTS and browser playthrough **not run here**.

## Files and counts

- Chapter title: Writing Clear Messages and Emails
- Six original lessons; screen counts: [13, 13, 13, 13, 9, 9].
- Total screens: 70; all IDs unique and sequential.
- Activity types: {'lesson_opening': 5, 'dialogue': 4, 'choice': 16, 'language_card': 8, 'comparison': 4, 'notice': 5, 'reorder': 6, 'pronunciation': 4, 'speaking': 5, 'text_input': 7, 'ai_setup': 2, 'ai_conversation': 2, 'checkpoint_intro': 1, 'situation': 1}.
- Core items by L1–L4: [6, 6, 6, 6].
- Practice/checkpoint first-model overlap: **0 identical strings**.
- Productive speaking/text input screens: 12; scripted learner turns: 8.

## Language staging

- L1: subject, reply, confirm, request, deadline, available.
- L2: reason, details, because, so, I cannot ... because ..., I can ... instead..
- L3: Could you ...?, I am writing about ..., Thanks for your help., Thanks for ..., I am sorry about ..., attachment.
- L4: The new time is ..., The new place is ..., Please confirm ..., I can make the new time., Sorry, I cannot ..., instead.
- L5: recycling only (0 new core items).
- L6: recycling only (0 new core items).

## Assessment

- Critical: A2-C22-L06-S03.
- Components: [('retrieval', 10), ('listening', 20), ('language_control', 20), ('can_do', 50)].
- Four scored standalone screens plus one scored Conversation Practice component = **five scored components**.
- Four required conversation turns; one critical screen; retry focus for critical and all required turns.
- Integrations have no new core language.
- No identical first-model answers between practice and transfer conversation.
- Fixed functional English is intentionally accepted in both.

## Important verification notes

- Engine component named `listening` is reused for the 20-point comprehension screen; this needs live verification if the critical stimulus is primarily reading.
- The integration and checkpoint use internal `ai_setup` / `ai_conversation` schema names but remain scripted, not live LLM.
- Cast/voice/image paths are reused by convention from earlier authoring packages; confirm actual registry and asset presence in the repository.
- Some meaningful answer paraphrases will require matcher testing beyond these local structure checks.
- Local JSON structure and simple feedback-model invariants passed, but this is **not** a live schema or play-through pass.
- **Binding writing limitation:** the 60–90-word email prompt is a non-scored `notice` directing independent composition in learners’ notes; the runtime cannot capture/grade a full authentic email with a writing rubric. The scored `text_input` items check short observable details and the scripted conversation supplies the 50-point Can-Do component. This is a functional compromise, not proof of graded writing mastery.
- C22 critical is a reading task despite the runtime scoring component name `listening`.
- C22 full email task uses `notice`, not a fake scored free-text input; build a proper non-scored writing capture if/when engine supports it.

## Output gates

1. Run live repo content validator (fix all errors).
2. Run matcher tests including near misses, longer sentences and common variants.
3. Verify audio rendering and context comprehension stimuli.
4. Dry-run import; inspect all scenario references and chapter characters.
5. Play entire chapter, including wrong answers, targeted retry and Can-Do mastery.

**Verdict:** Ready for **repository QA**, not yet certified for production import.
