# A1-C03-L07 — Spelling Your Name
Experience design v1.2 · Chapter 3 position 6 · Design only

## Approved changes
Teach spelling, not name-field classification. Move first name / last name / full name / surname to L09 (see CURRICULUM_TRANSFER.md). Use Empower's sound-family approach, but make every 2–4-letter presentation a separate activity immediately followed by retrieval or use. Do not show two new-letter grids in a row. The small groups are means to spell and understand names; no IPA or grammar lesson. All 26 letter names are introduced and appear in sampled correct listening answers, not necessarily individually mastered. Names and letter sequences are original practice examples. Keep question teaching, dialogue, checking confused letters and independent spelling. Learners may choose fictional names. No fixed screen-count target; 27 forward activities, 29 SVG states, estimated 13–17 minutes (not measured).

## Sequence
| Position | ID | Activity | Candidate component |
|---:|---|---|---|
| 1 | S01 | Spelling Your Name | `lesson_opening` |
| 2 | S02 | At the class desk | `dialogue` |
| 3 | S03 | Ask for spelling | `language_card` |
| 4 | S09 | Ask your partner | `reorder` |
| 5 | S14 | Listen and repeat | `phrase_set` |
| 6 | S31 | Which letters do you hear? | `choice` |
| 7 | S27 | Listen and repeat | `phrase_set` |
| 8 | S15 | Choose the name you hear | `choice` |
| 9 | S16 | Listen and repeat | `phrase_set` |
| 10 | S32 | Write the name | `text_input` |
| 11 | S28 | Listen and repeat | `phrase_set` |
| 12 | S05 | Check the name card | `choice` |
| 13 | S25 | Listen to four letters | `choice` |
| 14 | S17 | Listen and repeat | `phrase_set` |
| 15 | S07 | M or N? | `choice` |
| 16 | S08 | Write the name | `text_input` |
| 17 | S29 | Listen and repeat | `phrase_set` |
| 18 | S26 | Check the letters | `choice` |
| 19 | S18 | Listen and repeat | `phrase_set` |
| 20 | S22 | Write the name | `text_input` |
| 21 | S30 | Listen and repeat | `phrase_set` |
| 22 | S19 | Check the spelling | `choice` |
| 23 | S20 | Check a letter | `dialogue` |
| 24 | S11 | Welcome a new visitor | `guided_exchange` |
| 25 | S21 | Record a new name | `text_input` |
| 26 | S12 | Spell a name of your choice | `open_response` |
| 27 | S23 | Make a name clear | `recap` |

## Detailed design notes (not runtime schema)

### 01 — S01: Spelling Your Name

Learn to ask for spelling, write names you hear and correct a letter.

Arabic: تعلّم تهجئة الأسماء وكتابتها عند سماعها وتصحيح الحروف.

content: ["Ask for spelling", "Listen and write names", "Check a letter"]


### 02 — S02: At the class desk

Listen to Mia and Leo.

Arabic: استمع إلى ميا وليو.

content: [["Leo", "What's your name?"], ["Mia", "I'm Mia."], ["Leo", "How do you spell your name?"], ["Mia", "M-I-A."], ["Leo", "Thank you."]]

audio_note: Separate actual letter-name audio for M-I-A; not pronunciation of Mia.


### 03 — S03: Ask for spelling

Listen and say the question.

Arabic: كيف تتهجّى اسمك؟

content: ["How do you spell your name?", "Example: L-E-O."]

required_meaning: كيف تتهجّى اسمك؟

audio: ["How do you spell your name?", "L, E, O"]


### 04 — S09: Ask your partner

Build the question.

Arabic: رتّب الكلمات لتسأل عن تهجئة الاسم.

content: ["your", "How", "spell", "name?", "do", "you"]

correct_order: ["How", "do", "you", "spell", "your", "name?"]

feedback: How do you spell your name?


### 05 — S14: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["A", "H", "J", "K"]

letters: ["A", "H", "J", "K"]

audio: ["A", "H", "J", "K"]

learner_note: Listen for the sound in A.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 06 — S31: Which letters do you hear?

Listen. Choose the two letters in order.

Arabic: استمع واختر الحرفين بالترتيب.

content: ["H – J", "A – J", "H – K"]

audio: H, J

correct: H – J

feedback: {"H – J": "Yes. H, J.", "A – J": "Listen to the first letter: H, not A.", "H – K": "The second letter is J, not K."}

note: First short practice before I/Y. Both letters individually spoken. Hidden transcript until response.


### 07 — S27: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["I", "Y"]

letters: ["I", "Y"]

audio: ["I", "Y"]

learner_note: I and Y sound similar.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 08 — S15: Choose the name you hear

Listen. Choose the name.

Arabic: استمع إلى الحروف واختر الاسم.

content: ["Kay", "Jay", "Kai"]

audio: K, A, Y

correct: Kay

feedback: {"Kay": "K-A-Y. Kay.", "Jay": "Listen to the first letter: K, not J.", "Kai": "The last letter is Y, not I."}


### 09 — S16: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["B", "C", "D", "E"]

letters: ["B", "C", "D", "E"]

audio: ["B", "C", "D", "E"]

learner_note: Listen for the sound in E.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 10 — S32: Write the name

Listen to the letters. Type the name using English letters.

Arabic: استمع إلى الحروف واكتب الاسم بالحروف الإنجليزية.

content: ["Name: _____"]

audio: C, A, D, E

accepted: ["Cade"]

near_misses: {"Kade": "The first letter is C, not K.", "Cate": "Listen again. The third letter is D.", "Cad": "Listen for E at the end."}

feedback: C-A-D-E. Cade.

note: Fresh fictional name; all four letters have been explicitly taught. Case-insensitive exact spelling, no extra name vocabulary. The T in the near-miss is a learner error, not a required prerequisite; feedback can simply say "The third letter is D." No spoken scoring.


### 11 — S28: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["G", "P", "T", "V"]

letters: ["G", "P", "T", "V"]

audio: ["G", "P", "T", "V"]

learner_note: Listen for the different first sounds.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 12 — S05: Check the name card

Listen to the spelling. Which card is correct?

Arabic: استمع إلى التهجئة واختر البطاقة الصحيحة.

content: ["Gabe", "Jabe", "Gade"]

audio: G, A, B, E

correct: Gabe

feedback: {"Gabe": "G-A-B-E. Gabe.", "Jabe": "The first letter is G, not J.", "Gade": "The third letter is B, not D."}


### 13 — S25: Listen to four letters

Which letters do you hear, in order?

Arabic: استمع. ما الحروف التي تسمعها بالترتيب؟

content: ["B – P – V – T", "P – B – V – T", "B – P – T – V"]

audio: B, P, V, T

correct: B – P – V – T

feedback: {"B – P – V – T": "Yes. B, P, V, T.", "P – B – V – T": "Listen to the first two letters again.", "B – P – T – V": "Listen to the last two letters again."}

note: Short listening discrimination, not a spelling of a word. Pause clearly between letters; replay allowed. Do not show transcript or translation before the response. Use choice rather than unsupported pre-answer reorder audio.


### 14 — S17: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["F", "L", "M", "N"]

letters: ["F", "L", "M", "N"]

audio: ["F", "L", "M", "N"]

learner_note: Listen especially to M and N.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 15 — S07: M or N?

Listen. Which letter?

Arabic: أي حرف تسمع؟

content: ["N", "M", "L"]

audio: M

correct: M

feedback: {"N": "Listen for the final m sound, not n.", "M": "Yes. M.", "L": "Listen again. The letter is M."}


### 16 — S08: Write the name

Listen to the letters. Type the name.

Arabic: استمع إلى الحروف واكتب الاسم.

content: ["Name: _____"]

audio: N, E, L, L

accepted: ["Nell"]

near_misses: {"Mell": "The first letter is N, not M.", "Nill": "The second letter is E, not I.", "Nel": "There are two Ls."}

feedback: N-E-L-L. Nell.

note: Case-insensitive entry is acceptable for this listening task; do not score capitalization or require double L as a spoken chunk.


### 17 — S29: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["S", "X", "Z"]

letters: ["S", "X", "Z"]

audio: ["S", "X", "Z"]

learner_note: Z is zed in British English; zee in American English.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view. Use British zed in main audio; optionally model American zee in the same teaching activity using supported audio.

audio_variant: {"Z": ["zed", "zee"]}


### 18 — S26: Check the letters

Which letters do you hear, in order?

Arabic: استمع واختر الحروف بالترتيب الذي تسمعه.

content: ["F – S – X – Z", "S – F – X – Z", "F – S – Z – X"]

audio: F, S, X, Z

correct: F – S – X – Z

feedback: {"F – S – X – Z": "Yes. F, S, X, Z.", "S – F – X – Z": "Check the first two letters.", "F – S – Z – X": "Check the last two letters."}

note: Use British zed in the main recording; US zee is valid in the teaching view. Replay allowed. Hide transcript until answered.


### 19 — S18: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["Q", "U", "W"]

letters: ["Q", "U", "W"]

audio: ["Q", "U", "W"]

learner_note: Listen for the sound of U at the end.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 20 — S22: Write the name

Listen to the letters. Type the name.

Arabic: استمع إلى الحروف واكتب الاسم.

content: ["Name: _____"]

audio: Q, U, I, N, N

accepted: ["Quinn"]

near_misses: {"Quin": "Listen for N twice.", "Qinn": "The second letter is U."}

feedback: Q-U-I-N-N. Quinn.

note: Fresh fictional name, not previously displayed. Keep audio transcript and model hidden until answer. Case-insensitive exact spelling; no field-classification requirement.


### 21 — S30: Listen and repeat

Listen to each letter. Say it aloud or practise quietly.

Arabic: استمع إلى اسم كل حرف وتدرّب على نطقه.

content: ["O", "R"]

letters: ["O", "R"]

audio: ["O", "R"]

learner_note: Two different sounds. Listen and repeat.

note: One independent presentation activity. Individual letter-name audio, not phonics. Use compact existing phrase_set; grid optional. Do not score visiting. Continue goes directly to practice, not another new-letter view.


### 22 — S19: Check the spelling

Listen to the whole name. Which spelling is correct?

Arabic: استمع إلى تهجئة الاسم كاملًا واختر الكتابة الصحيحة.

content: ["Wren", "Ren", "Wrin"]

audio: W, R, E, N

correct: Wren

feedback: {"Wren": "Yes. W-R-E-N. Wren.", "Ren": "Listen to the first letter. W comes before R.", "Wrin": "Listen to the third letter. E, not I."}

note: Full four-letter spelling recording. All letters are now taught. Do not present correct spelling as a separate cue before answering. Options are visible; transcript stays hidden until response.


### 23 — S20: Check a letter

Mia checks the sample name Nell with Leo. Listen.

Arabic: تحقّق من الحرف وصحّح الخطأ.

content: [["Leo", "M or N?"], ["Mia", "N, not M."], ["Leo", "N. Thank you."]]

required_meanings: {"M or N?": "M أم N؟", "N, not M.": "N وليس M."}

note: A sample name, Nell, is being checked; neither character is claiming it as their own name. The sample card is visible in teaching only. If dialogue cannot show required phrase meanings, use a compact phrase_set with required meanings and the same fictional name cue.


### 24 — S11: Welcome a new visitor

Ask the visitor to spell their name. Then spell your practice name and correct a letter.

Arabic: اطلب من الزائر تهجئة اسمه، ثم تهجَّ اسمك التدريبي وصحّح الحرف.

content: ["Your practice name: Nola", "Visitor: Hi!", "Learner: ask for spelling", "Visitor: N-E-I-L. My name is Neil. How do you spell your name?", "Learner: spell Nola", "Visitor: M or N?", "Learner: correct the first letter", "Visitor: N. Thank you."]

note: New visitor name and accessible label remain unknown until reply. Obtaining spelling is the result of asking; never grade copying a visible name. Use one compact pinned role fact for Nola, not an information board. Independent fresh dictation S21 follows. Neutral ending if skipped.

moves: [{"intent": "ask for spelling", "examples": ["How do you spell your name?", "Can you spell your name, please?", "Could you spell your name, please?"], "near_miss": "How you spell your name? → Add do after How."}, {"intent": "spell assigned name", "examples": ["N O L A", "N-O-L-A"], "near_miss": "M O L A → First letter N.", "note": "Do not accept the unseparated name Nola as evidence of spelling. If ASR/normalization cannot distinguish, use ungraded self-review fallback."}, {"intent": "correct the initial letter", "examples": ["N.", "N, not M.", "No, N, not M.", "It's N.", "It is N."], "near_miss": "M → Look at your practice name. Start with N."}]

fallback: If spoken letter names are collapsed by ASR or the matcher, do not accept a complete name as proof of spelling. Keep the spelling request in a guided exchange, and use the visible Nola cue for an ungraded self-review rehearsal of spelling and the correction; S12 supplies independent spelling. Keep S21 separate for listening-to-writing. No hidden character lines or new capability requested.

role_concept: {"title": "Your practice name", "facts": [{"label": "Name", "value": "Nola"}]}


### 25 — S21: Record a new name

Listen to the letters. Type the name.

Arabic: استمع إلى الحروف واكتب الاسم.

content: ["Name: _____"]

audio: R, O, W, A, N

accepted: ["Rowan"]

near_misses: {"Rown": "Listen for A before N.", "Rohan": "The third letter is W."}

feedback: R-O-W-A-N. Rowan.

note: Fresh fictional name, not previously displayed. Keep audio transcript and model hidden until answer. Case-insensitive exact spelling; no field-classification requirement.


### 26 — S12: Spell a name of your choice

Say a real or invented name, then say its letters. Or type the letters with spaces.

Arabic: تهجَّ اسمًا حقيقيًا أو خياليًا. يمكنك الكتابة بدلًا من التحدث.

content: ["Your name or an invented name", "Example hidden until requested"]

model: My name is Max. M-A-X.

checklist: ["I gave a name.", "I said or wrote each letter in order.", "I checked the spelling."]

checklist_ar: ["ذكرت اسمًا.", "نطقت أو كتبت كل حرف بالترتيب.", "راجعت التهجئة."]

note: No matcher; compare with the example and your chosen written name. Do not claim sound or spelling grade. The learner is not required to provide personal information.


### 27 — S23: Make a name clear

You practised asking for spelling and checking names.

Arabic: تدرّبت على السؤال عن التهجئة وذكر الحروف والتحقق منها.

content: ["How do you spell your name?", "Say the letters in order.", "Check a letter: M or N?"]

## Technical notes
- Use existing phrase_set (1–8 phrases supported) for each small group of 2–4 letters. The grid is only a visual proposal; a compact row layout is acceptable. Individual letter-name recordings are essential; no new field or type. Keep all eight activities distinct, so a practice item intervenes. Optional Z variant can be shown using existing audio/notice support if feasible. Do not score listening visits. The opening dialogue exposes a few letters before explicit teaching, but makes no closed test of them.
- Existing choice and text_input support listening stimuli. Reorder is for the question only; the kit documents reorder audio after solving. No new listening reorder. Check that TTS speaks each letter separately, including repeated L/N and Z as zed. Audio-only listening stimuli must not expose the transcript before response. For text entry accept exact name spelling irrespective of case; do not accept incorrect letter order. Actual matcher and normal/slow audio need verification. No incorrect name taught as a lexical item; distractors are possible spellings, not word definitions.
- S11 asks an unknown visitor for spelling, then practises spelling Nola and correcting an initial letter. Use compact pinned known-name cue; no information-board dependency. Preserve speaker reveal and neutral skip wording. Character text is visible after the question; do not grade transcription of that revealed text. S21 is a separate fresh listening-to-writing task after S11. S22 has moved earlier to immediately practise Q/U. S12 ungraded independent speaking/typing with a hidden model. If spoken letter-name transcripts are normalized to whole words, use the specified ungraded fallback; do not claim speech assessment.
- No main-app integration, new engine type, accepted lesson edits or production JSON. Live IDs, audio, 320/390 layout, hidden answers, skip behavior, RTL and accessibility need Claude's feasibility review. SVGs are static optional inspiration; use existing app design system and tokens.
