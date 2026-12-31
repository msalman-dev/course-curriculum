# Independent course review

## Paste into a new session

> Work as my independent English curriculum reviewer. Read AGENTS.md, [the handoff](CONTINUE-COURSE-AUTHORING.md), the live authoring standards and the current chapter manifest. Identify the revision you can actually inspect. First tell me the learner outcome, what is accepted, what remains a candidate, what evidence is missing and the next action. Explain decisions in Egyptian Arabic and write the implementation brief in English. Challenge my assumptions and the author's claims with examples. Do not start a replacement lesson during a review.

The owner decides acceptance. The implementer supplies the diff, test evidence and known limitations. The reviewer independently checks the learner experience. Follow the [testing policy](../authoring/TESTING_POLICY.md) for scope and who runs each check. Keep one current status in the handoff. A new account may need separate access to private sources, local edits and generated packs.

## Review a chapter before expanding it

1. Start with the locked syllabus and approved amendments. Check the original level dataset, then the master and CEFR references, then supporting books and transcripts. Record which sections you actually consulted. Flag unresolved conflicts. Keep original dialogue, titles, examples and exercises.
2. Write the exit task first. Map each required action to its first model, supported attempt, later independent use and checkpoint evidence. Include useful chunks, grammar in context, pronunciation and relevant skills. Check both neighbouring chapters for gaps and duplicate introductions.
3. For example, when a learner hears an unclear surname, asking for spelling and asking for repetition solve different problems. Give each a reason to occur. Recycle both in a later setting. A new topic alone rarely requires a new chapter.
4. Use KEEP, KEEP + IMPROVE, MERGE, MOVE, SPLIT, REMOVE or ADD with a curriculum reason. Follow the existing design approval process before final JSON.

## Review a lesson through the learner's actions

Trace one beginner from the situation through a model, noticing, supported practice and an unprompted attempt. Where does the learner first need to produce a whole question? If six typed questions follow word tiles, check the jump in difficulty. Try one supported full question before the desk. Keep Arabic optional and check that neither language reveals the answer.

Compare the prototype and native lesson turn by turn. For each change, name the ability the learner still demonstrates and what became harder to observe.

| Change observed in L05 | Review question |
| --- | --- |
| Free order became fixed | Can the learner formulate a question when the hint identifies only the missing detail? Record question choice and sequencing as separate capabilities. |
| Several visitors became one | Could a returning learner correct by memorising the turn number? Use fresh details in the checkpoint. |
| Noise became a cut-off line | Does a repeat request restore the missing information? Check intelligibility with real audio. |
| Card taps became typing | Is transcription load obscuring the ability to respond? Check the mobile keyboard and scrolling. |

## Probe meaning before trusting a pass count

Use the actual turn and fictional details. These examples describe expected behaviour for the stated task. Adapt them when the context changes.

| Context | Probe | Expected |
| --- | --- | --- |
| Alex says 482, correct ending 428, explicit correction required | “428” | Acknowledge the digits and prompt for a correction signal. |
| Same | “428, not 482” / “No, it's not 428” | Accept the first. Reject the second because it denies the correct value. |
| Alex asks for a phone number | “My email is 428@example.com” | Reject the wrong field even if digits match. |
| Nina gives her first name and the surname is unclear | “How do you spell Nina?” | Redirect to the surname without revealing it. |
| An interrupted question | “Can you repeat the question?” / “Can you repeat your phone number?” | Accept the first. Explain the mismatch in the second. |
| Joining a class | “I'd like to enroll in the class” / “I'd like to join to the class” | Accept the natural alternative in dialogue. Give a short repair for the extra preposition. |

## Check what completion actually means

- Run a correct path, a retry, a hint, an example, a transcript reveal and a skipped turn. Check what the final page claims in each case. A replay alone gives no answer away.
- Test a reported playback error separately from playback that never finishes. Confirm the learner can recover and respond once. A late audio callback must not advance a second turn.
- Separate listening from reading, a supplied detail from an independently composed reply, and microphone use from pronunciation assessment. If every turn was skipped, report that no replies were produced.
- For a checkpoint, check whether assistance changes the evidence required for a pass. Avoid awarding independent credit for the displayed answer.

## Return a decision the implementer can act on

Lead with the highest-impact issue. For each finding give the screen or turn, learner input, observed result, expected behaviour, educational consequence and smallest useful regression test. Separate content fixes from shared player proposals. Label author-reported results, direct inspection, reproduced behaviour and untested assumptions separately.

Close with a short English request for the implementer. Ask for the changed revision and targeted evidence. Record the owner's decision separately from the recommendation. Update the handoff when evidence changes and retire obsolete next steps.
