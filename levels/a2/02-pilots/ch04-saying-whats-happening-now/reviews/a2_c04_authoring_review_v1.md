# A2-C04 — Authoring and Structural Review v1

## Basis
Canonical source: English A2 curriculum v3, C04 (approved six-lesson outline). Format mirrored from the provided Chapter 3 authoring JSON and lc-chapter/0.2 / lc-lesson/0.2 shapes.

## Delivered
- Chapter JSON + six lesson JSON files.
- Lesson preview, this review.
- Original dialogues, image briefs, interactions, one scripted practice and one scripted checkpoint conversation.

## Counts
- Lesson screen counts: [13, 13, 13, 13, 9, 8] = **69 total**.
- Screen type distribution: {'ai_conversation': 2, 'ai_setup': 2, 'checkpoint_intro': 1, 'choice': 22, 'comparison': 4, 'dialogue': 5, 'language_card': 4, 'lesson_opening': 5, 'notice': 4, 'pronunciation': 4, 'reorder': 6, 'situation': 1, 'speaking': 4, 'text_input': 5}.
- Two scenarios: A2-C04-AI-01 practice, A2-C04-AI-02 checkpoint.
- Two voices/cast IDs: maya, alex; narrator for models. Ben, Nina and Zoe are mentioned but not cast speakers.
- Productive screens: 9 speaking/text_input, plus 8 learner conversation turns across two scenarios.

## Language introduction and recycling
- L01: **introduced** I'm working / waiting / studying, He's / She's ...-ing, right now, waiting for; **recycled** A1-C09: action verbs, A1-C13: home and places, C03: usually and often.
- L02: **introduced** What are you doing?, What is ... doing?, Are you ...-ing?, at the moment; **recycled** C04-L01: action in progress, A1-C13: places, A1-C25: messages.
- L03: **introduced** I usually ... but today I'm ..., He usually ... but now he's ...; **recycled** C03: usually/often, C04-L01: present continuous, C04-L02: action questions.
- L04: **introduced** I'm not ... at the moment, I'm busy ...-ing, I'm available now, because ...; **recycled** C04-L01–L03: now/usually and questions, A1-C25: messages, C03: reasons and routines.
- L05: **introduced** none; **recycled** C04-L01: current activities, C04-L02: current-action questions, C04-L03: usually versus now, C04-L04: unavailable because / change of plan.
- L06: **introduced** none; **recycled** C04-L01: current activities, C04-L02: where/what questions, C04-L03: usual versus today, C04-L04: busy/available and reasons.

## Assessment integrity
- Checkpoint components: retrieval 10 (two choice items); listening 20 (critical S03, fresh voice update); language control 20 (S05 reorder); Can-Do 50 (four required scored conversation moves).
- One critical listening item, `can_do_min: 2`, `other_items_min_percent: 70`.
- Targeted retry: critical audio plus one focus card for each of four required conversation moves. Focus-card language matches an accepted response.
- Integration L05 and checkpoint L06 have **no new core items**.
- Practice uses Maya at the community centre; checkpoint uses Alex at Riverside Library with a changed cast of people in the story and different questions.
- All four first accepted/model answers in checkpoint are distinct from practice model answers.
- Practice/checkpoint partner openers and closers are different; no identical lines.

## Automated static QA performed
- All JSON files load, screen IDs are unique/sequential, chapter/lesson ids consistent, one correct option per choice, reorder token multisets valid.
- Productive screens have ≥3 accepted answers and ≥2 near misses, and first bold feedback model is accepted.
- All image briefs end “No text in the image.”, no `recap` screen, no learner-facing slot token in prompt/title/meaning.
- No checkpoint scenario first accepted answer duplicates a practice first accepted answer.
- **Not run:** live LanguaCinema validator, matcher tests, TTS synthesis, speech recognition, importer or browser playthrough. These must be performed by Claude Code before import.

## Pedagogy and risks to verify in live app
- Validate matcher acceptance and near-miss precedence for every authored pattern.
- Verify that spoken listener questions and audio stimuli render correctly, and conversation turns can recover after support.
- Verify the critical listening item actually uses the new audio and its transcript is hidden until scoring.
- Ensure `results.not_yet.retry_targets` prose triggers map to the actual engine retry rules (present shape follows previous chapter).
- If any named non-cast figure receives a voiced line in future, add approved cast mapping first.
- This is an authoring draft rather than a live-playable certification.
