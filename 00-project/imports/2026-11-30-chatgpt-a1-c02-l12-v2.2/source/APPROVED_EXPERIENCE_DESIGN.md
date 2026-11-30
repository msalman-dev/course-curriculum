# A1-C02-L12 — Understanding People's Introductions
Experience design v2.2 • A1-C02 • position 11 • design for owner review, not runtime JSON

## Outcome and boundaries
Understand a short conversation and written messages about two people, then report individual and shared personal facts. Apply familiar language; no new core words or grammar. Main situation: two people meet on the first day at a language centre, then exchange short messages. One fresh introduction checks transfer. No rooms, visitor-card task, nationality trick, new engine component, AI service or final artwork. All practice unscored. Suggested duration 8–11 minutes, not measured. L11 prerequisite. No changes to other lessons.

## Facts and voices
Clara: teacher, from Rome, Italy. Marco: student, from Milan, Italy. Alex: friend receiving the learner's report, no new biography. Dalia: independent new fictional practice person, teacher from Egypt. These are replacement fictional identities in this draft; don't reuse earlier L12 facts. Rome and Milan are supplied proper-name recognition labels, not lexical targets; no inference of nationality or geography required. Two distinct voices for Clara and Marco. Neither is in the available chapter cast: Claude will add two chapter cast entries at import and explicitly set Clara’s female voice and Marco’s male voice, reusing suitable existing voices without changing displayed identity. Dalia uses a suitable female voice or narrator if supported; verify mapping and pronunciation at import. Names Clara, Marco and Dalia were checked against locally available Chapter 2 review/design archives and the old kit (no matches outside L12); Claude must confirm against current L10/L11 and live cast before import. No final asset dependency.

## Proposed sequence (12 activities)
IDs below are proposed: preserve opening S01 and recap S16; allocate S17–S26 for redesigned activities; do not delete or reuse old S02–S15. Preserve v1 as an archive, and defer actual retirement/migration until location ownership is resolved and the live repo checked. All Sxx prefixes are A1-C02-L12-. One screen per activity except grouped questions and the turns within guided exchange.

| Order | ID | Screen type / behavior | Purpose |
|---:|---|---|---|
| 1 | S01 | lesson_opening | orient |
| 2 | S17 | choice, shared listening group Q1 | broad context |
| 3 | S18 | choice, same group Q2 | shared country |
| 4 | S19 | choice, same group Q3 | individual role |
| 5 | S20 | dialogue, delayed transcript | listen and read |
| 6 | S21 | notice | notice too in a meaningful response |
| 7 | S22 | choice with reading stimulus | discover additional city information |
| 8 | S23 | matching | consolidate two city associations after reading |
| 9 | S24 | guided_exchange | supported fact reporting |
| 10 | S25 | open_response, manual preview acceptance required | short connected report, self-check |
| 11 | S26 | choice, simple listening | independent transfer |
| 12 | S16 | recap | neutral summary |

### 1. Opening
Title: Understanding people's introductions
Learner promise: Listen to people, read about them and tell a friend about them.
AR: استمع إلى الأشخاص، واقرأ عنهم، وأخبر صديقًا عنهم.
No visible facts, flags or role illustrations before listening. Optional artwork only if it adds context, not required.

### 2–4. Shared listening
Title: Listen to the conversation. (استمع إلى المحادثة.)
One coherent source, seven turns, played in order in two voices, normal/slow and replay per implemented group behavior.

Clara: Hi, I'm Clara.
Marco: Hello, I'm Marco. Nice to meet you.
Clara: Nice to meet you, too. Where are you from?
Marco: I'm from Italy.
Clara: I'm from Italy, too! Are you a student here?
Marco: Yes, I am. And you? Are you a student?
Clara: No, I'm a teacher.

Q1: What are they doing? (ماذا يفعلان؟)
- Saying goodbye. — Listen again. How do they start?
- Saying hello. — Correct. They're meeting for the first time.
Evidence is a modest broad-context recognition check, not a rich inference.

Q2: Where are they from? (من أي بلد هما؟)
- Italy — Correct. They're both from Italy.
- Japan — Listen again for the country they both say.
- Egypt — Listen again for the country they both say.

Q3: Is Marco a student or a teacher? (هل ماركو طالب أم معلم؟)
- A teacher — Listen to Marco's answer about himself.
- A student — Correct. Marco is a student.

Do not reveal transcript, future answers or role/country labels across linked questions, including support and accessibility text. Preserve independent first-attempt records, not mastery. If audio missing, the transcript fallback is assisted practice, not independent listening evidence. Claude reports that the current contract accepts this seven-line dialogue and three linked questions with the transcript immediately following. The uploaded local kit is still the earlier archive; obtain the updated kit before JSON authoring. Do not invent fields.

### 5. Review the conversation
Title: Listen and read. (استمع واقرأ.)
Display exactly the seven lines above in the same order, with consistent speakers and playable audio. No extra question, no score. This is the opportunity to make sense of what the learner heard. No added lengthy explanation or repeated cards.

### 6. Notice a useful expression
Title: I'm from Italy, too.
Explanation: Use too when something is also true for you.
AR: استخدم too عندما تنطبق المعلومة عليك أيضًا.
Examples (with audio, highlight too only):
- I'm from Italy.
- I'm from Italy, too!
- I'm a student.
- I'm a student, too.
This is a short post-listening observation about a familiar expression in a new use; 'too' in reciprocal greetings is established, broader use here is supported, not a new compulsory production target. No quiz on the explanation.

### 7. Read their messages
Title: Read their messages. (اقرأ رسائلهما.)
Use one compact documented text stimulus, with names and line breaks, no mandatory chat-bubble renderer.

Clara: I'm from Rome. Are you from Rome, too?
Marco: No, I'm from Milan.

Question: Which city is Clara from? (من أي مدينة تنحدر كلارا؟)
- Milan — Read Clara's first sentence again.
- Rome — Correct. Clara is from Rome.
This asks about information not present in the audio. No second person's city in the feedback.

### 8. Match each person to their city
Title: Match the people and cities. (طابِق الأشخاص بالمدن.)
Left: Clara / Marco. Right: Milan / Rome. One-to-one pairs: Clara–Rome, Marco–Milan. Use the existing tap-to-pair interaction (not dropdowns), shuffled columns, check then retry wrong pairs. Success: Clara is from Rome. Marco is from Milan. Retry: Try the remaining pairs.
The older contract does not support a reading stimulus in matching. This is a follow-up recognition/memory activity after the reading, not a second independent reading item. Only two pairs because the story contains two people; don't add a third person for difficulty. If the existing preview cannot let the learner review the preceding reading, keep retry feedback and don't claim independent recall.

### 9. Tell Alex
Title: Tell Alex about them. (أخبر أليكس عنهما.)
Alex wants to know about the people the learner met. Two compact fact rows (existing supported role/read-only board if suitable): Clara — Teacher, Rome, Italy; Marco — Student, Milan, Italy. No complete answer sentences. Keep labels/meaning visible with support off. No new board layout or field.
Turn 1: Alex: Is Clara a student?
Learner task: Answer Alex. (أجب أليكس.)
Accept natural answers: No. / No, she isn't. / No, she's not. / No, she's a teacher. / No, Clara is a teacher. / She's a teacher. / No, she isn't. She's a teacher.
Accept a correct bare “No.” without a special success message or follow-up branch. Advance to the next authored turn; longer answers are welcome but not required.
Near miss: Yes, she is. → Clara is a teacher, not a student. Say: No, she isn't.
Near miss: No, he isn't. → You're talking about Clara. Say: No, she isn't.
Turn 2: Alex: Which city is Marco from?
Accept: Milan. / He's from Milan. / He is from Milan. / Marco's from Milan. / Marco is from Milan.
On a correct answer, advance to the next authored turn. No per-turn success-message field.
Near miss: He's from Italy. / Italy. → Italy is his country. Give his city: Milan.
Near miss: She's from Milan. → You're talking about Marco. Say: He's from Milan.
Other incorrect response: Check the facts. Give Marco's city. Note: the complete location label “Milan, Italy” is not an accepted matcher alternative because it is already displayed in the board. Do not penalize the learner for a correct fact in editorial evaluation; this is an existing checker restriction.
Alex: Thanks. Use a neutral ending even after assisted or skipped turns.
These are illustrative answer requirements, not finalized matcher patterns/tests. No false success after skip. Type fallback must not claim oral proficiency.

### 10. Your short report
Title: Tell Alex about Clara and Marco. (أخبر أليكس عن كلارا وماركو.)
Prompt: Say two or three sentences. Where are they from? Is Clara a student? Is Marco a student?
AR: قل جملتين أو ثلاثًا. من أي بلد هما؟ هل كلارا طالبة؟ هل ماركو طالب؟
Use existing open_response with keyword support (no new fact-card field): Clara — teacher; Marco — student; Both — Italy. AR guidance may clarify task; all facts remain visible in base support/required content. If support is hidden, confirm the learner can still see/review facts. Do not expose full model until requested.
Model: They're from Italy. Clara is a teacher. Marco is a student.
Self-review criteria (not graded): country, Clara’s role, Marco’s role. These are reviewer criteria or plain-text learner guidance if supported; do not require a new checklist UI or invent a field.
Neutral completion: Read or listen to your example and check your answer. (راجع إجابتك باستخدام المثال.)
Speech and typing allowed if supported. No exact-match demand, AI feedback, score or pronunciation claim. Claude reports that open_response works, hides the example until requested, allows speech and ends neutrally. It lacks automated coverage. Manually play S25 with support on/off, speaking or typing as available, and inspect the hidden model and completion; do not claim automated assessment. If a defect is found, report it for a focused decision rather than silently changing the approved design. No new implementation request.

### 11. Fresh simple listening
Title/prompt: Listen to Dalia. Is Dalia a student or a teacher? (استمع إلى داليا. هل داليا طالبة أم معلمة؟)
Audio only: Hello! I'm Dalia. I'm from Egypt. I'm a teacher.
Options:
- A student — Listen again. What does Dalia say about her role?
- A teacher — Correct. Dalia is a teacher.
Transcript after answer, per existing choice behavior. No role picture. This is fresh individual comprehension evidence, not a repeat of Clara/Marco facts, and only a small sample. No group mode. Practice, not a checkpoint.

### 12. Recap
You've practised understanding introductions.
Listening to a conversation; reading short messages; talking about other people. No mastery claim.

## Curriculum boundary — owner decision still required
Recommendation: MOVE, not REMOVE. Preserve SP-026–028 and the distinction between current location and origin. L03 is the natural owner for singular Where am I? / Where are you?; L08 is the natural owner for group Where are we? and plural Where are you? (recognition-level scope). Verify the exact objectives and latest accepted lesson content with Claude before specifying any replacement screen. Propose the smallest possible recognition activity or revision to an existing activity, with stable IDs and a new accepted snapshot only after owner approval. Do not add a room-based scenario to L12. Do not treat the relocation as complete or silently retire the old coverage. If owner rejects relocation, revisit a short bridge explicitly rather than automatically removing the objective. Nationality remains taught in L07; L12 does not claim fresh nationality evidence. No changes to other lessons authorized by this draft.

## Design QA and handoff boundary
1. Coherence: two people throughout; fresh transfer has a clear purpose. Notice is connected to both the audio and the reading. No mandatory room or card scenario.
2. Content: countries/roles explicitly stated; cities given in reading; no nationality inferred. Proper names supplied, not tested for spelling. Avoid forcing three-choice distractors if two are pedagogically sufficient.
3. Evidence: gist/detail distinct; item feedback doesn't reveal later audio answers. Matching follows reading, not independent reading. Guided exchange and open report use visible cues, with self-review not automated mastery. Independent fresh audio separate. No answer model upfront.
4. Technical: old kit documents choice, dialogue, notice, matching, guided_exchange and open_response; listening group reported compatible by Claude, but exact new contract not received. New character speaker ids require live verification. Open_response is reported working but requires manual acceptance. No unsupported runtime fields are authored.
5. Rendered acceptance (not yet performed): verify 320/390px, support on/off, compact player and role facts, matching labels, no unnecessary image blocks, transcript timing and audio cleanup, open response model hidden and neutral completion. Confirm audio intelligibility, voice identity and all tests before acceptance.

Source basis: original L12 brief and JSON v1, LX reset standards and proposal, 30 Nov authoring kit (02:55 archive, pre-listening-group), L03(2) and L08 delta packs, owner feedback and Claude's later implementation report. This document incorporates Claude’s content and matcher corrections without changing the approved learning journey. The location relocation recommendation awaits owner approval. No final JSON, repository changes or engine test claims. Need the actual updated authoring kit to author production JSON; review location and cast decisions before import.
