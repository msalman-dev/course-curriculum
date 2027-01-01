# A1-C03-L12 — Numbers in Everyday Life

Proposed experience design v1.0. Design only, not importable JSON. Proposed position 4, immediately after L11 (renamed Numbers up to 100). Confirm L12 is unused in the live repository. No existing lesson file is changed by this package.

## Objective

Use numbers already learned to make simple everyday decisions, ask for or confirm information and communicate it to another person. Three connected encounters: getting the right bus, checking the cost of a bag for class, and finding the classroom. The learner helps Leo by reporting the details at the end. The events, prices and numbers are fictional; no real booking, purchase or message is sent. The learner is not required to speak: every productive task permits typing.

Prerequisites: C01 greetings and polite expressions, C02 be questions and short answers, C03 L02/L08/L11 numbers 0–100. No new number words, no general grammar progression, no isolated spelling or number-card drills. New short functional chunks are explicitly modelled before use. Price/transport/classroom language is limited supported pre-exposure, not independent thematic mastery. Retain its later formal ownership. Required glosses must not disappear when Arabic support is off; optional translations of directions are separate. Use existing component affordances and text facts, not a large persistent dashboard or decorative art required for solving an exercise.

## Eleven activities

Screen numbers are proposed new IDs S01–S11, subject to Claude verifying live ID availability. All practice unscored/noncritical. Correct closed responses can earn practice feedback but no mastery claim. Every spoken line has individual audio with equivalent text. Existing cast Maya, Leo, Alex and Mia; narrator for public announcements. Maya and Leo are companions; Alex participates as the shop assistant in this fictional practice scene only (check continuity; use a compatible speaker if necessary). No new permanent character biography.

### S01 — Numbers in Everyday Life | lesson_opening
Promise: Use numbers to find the right bus, check a price and find your class.
Arabic: استخدم الأعداد لتعرف الحافلة الصحيحة، وتتأكد من السعر، وتصل إلى قاعة الدرس.
Three features: Find the right bus · Check a price · Find your class. Compact illustration of journey, optional. No learning test here.

### S02 — At the bus stop | scene_sequence (one scene)
Required meaning: bus = حافلة (scene label Bus, required Arabic cue حافلة). Optional instruction: Listen and read. / استمع واقرأ.
Visual: bus sign 32, as text outside artwork. Model:
Maya: Is this bus number thirty-two?
Leo: Yes, it is.
Maya: Thanks!
Highlight the question chunk and answer. Provide its meaning through available required cue/notice label; optional Arabic guidance: هل هذه الحافلة رقم ٣٢؟ نعم. شكرًا. Model uses different number from the task. If a required phrase gloss cannot fit the existing scene contract, use the existing notice conversation presentation with Arabic example labels; do not add an engine field.

### S03 — Is it your bus? | choice (listening)
Context: Your bus: 46 (visible text throughout). Arabic guidance: الحافلة التي تحتاج إليها رقم ٤٦. استمع. هل هذه هي حافلتك؟
Prompt: Listen. Is this your bus?
Audio (narrator): This is bus sixty-four.
Options:
- Yes. — incorrect: You need bus 46. The number you heard was 64.
- No. — correct: Right. This is bus 64, not 46. Wait for your bus.
Use audio only, no transcript/answer before responding; the fixed context may show 46 but never 64. Show transcript after answer as supported. Explain that learner avoids wrong bus, not merely chooses a numeral. The later screen is a different action, asking to confirm the right bus.

### S04 — Check before you get on | reply_choice
Context: Your bus: 46. Leo is next to the next bus. Ask Leo to check the number.
Arabic: حافلتك رقم ٤٦. اسأل ليو للتأكد من الرقم.
Leo: Hi!
Prompt: What do you ask?
- Is this bus number forty-six? — correct. Leo: Yes, it is. Feedback: You checked the correct bus before getting on.
- Is this bus number sixty-four? — incorrect. Leo: No, it isn't. Feedback: Your bus is 46, not 64.
- What's your name? — incorrect. Feedback: You know Leo's name. Ask about the bus number.
Wrong reply optional where contract permits; do not imply any physical travel was simulated dynamically. Choice options shuffle. This is supported question selection, not independent speaking.

### S05 — In a shop | scene_sequence (one scene)
Required support: bag = حقيبة; pounds = جنيهات إسترلينية; £ is the currency symbol for pounds. Teach with a bag icon or optional illustration, and text label. No need for a lexical recall screen. Required cue can hold Arabic glosses together; retain English label/meaning pairs in documented presentation. Optional instruction: Listen to Maya and Alex. / استمع إلى مايا وأليكس.
Model: Maya points to a bag with no price displayed.
Maya: How much is it?
Alex: It's twenty-four pounds.
Maya: Thanks!
Meaning of the question: كم سعرها؟ Teach as a fixed useful expression; no question formation rule, no systematic money vocabulary, no payment interaction. £24 is model only; later prices differ. Keep model compact and accessible without art.

### S06 — Can you buy it? | choice (listening)
Context_lines: Your money: £30 (always visible). You are looking at a bag.
Prompt: Listen. Can you buy the bag with £30?
Arabic: معك ٣٠ جنيهًا إسترلينيًا. استمع. هل تكفي لشراء الحقيبة؟
Audio (alex): It's forty-two pounds.
Options:
- Yes. — incorrect: The bag costs £42. You have £30.
- No. — correct: Right. £42 is more than £30. Look at another bag.
This is a simple practical decision, not a maths exercise: no sums or change calculations. Explain the budget visually with £30; teach the phrase 'Can you buy it?' through Arabic guidance and context, not as a productive target. Do not display 42 before answering; if accessibility fallback reveals the audio text, mark as assisted. The next bag has a different price.

### S07 — Ask about the other bag | guided_exchange
Situation: Another bag has no price label. You have £30. Ask Alex the price, then thank him.
Arabic: حقيبة أخرى بلا بطاقة سعر. معك ٣٠ جنيهًا. اسأل أليكس عن السعر ثم اشكره.
Goal: Find out the price. No prefilled answer. Optional phrase support on request only: How much is it?
Turns:
1. Alex: Hello!
2. Learner: Ask the price. Accept How much is it? / How much is this bag? / How much?; full form How much is that? also natural if pointing. Do not accept an age or name question. Near miss 'How many?' → Use How much for a price. Exact patterns pending authoring and actual matcher tests.
3. Alex: It's twenty-eight pounds.
4. Learner: Thank Alex. Accept Thanks. / Thank you. / Thanks a lot. (natural alternative, not required).
5. Alex: You're welcome. (recognition only, optional Arabic gloss if needed.)
Neutral ending: You've practised asking a price. Never claim a completed purchase, or that a skipped learner turn succeeded. Keep relevant situation visible if needed; compact only when it does not hide instructions. Typing alternative required. S06 is comprehension, S07 is productive question use.

### S08 — Find the class | scene_sequence (one scene)
Required cue: room = غرفة / قاعة. Model room sign 45 (real text).
Mia: Which room?
Leo: Room forty-five.
Mia: Thanks.
Teach the question and short answer in context. Meaning: أي قاعة؟ Use required gloss through documented cue or Arabic example labels. No teaching directions, addresses, prepositions or building vocabulary. Model room 45 is not the room in the task.

### S09 — Read the class message | choice (reading)
Stimulus: Mia: Hi! Room fifty-eight. See you!
Prompt: Which room do you need?
Arabic: اقرأ الرسالة. إلى أي قاعة تحتاج أن تذهب؟
Options: Room 85 (wrong: That's eighty-five, not fifty-eight.); Room 58 (correct: Right. Your class is in Room 58.); Room 18 (wrong: Eighteen is 18. Read fifty-eight again.).
Keep message visible. Actual task is finding correct destination from a written message. Three compact labelled doors are optional visual inspiration; existing text choices are sufficient. No image dependence. See you is previously taught or recognition only; no new assessment of farewell.

### S10 — Tell Leo the details | open_response
Situation / visible fact sheet: Bus: 46\nBag: £28\nRoom: 58.
Prompt: Leo needs the details. Say the three numbers in English, or type the English words in a short message.
Arabic: يحتاج ليو إلى هذه المعلومات. انطق الأعداد الثلاثة بالإنجليزية، أو اكتبها بالحروف الإنجليزية في رسالة قصيرة.
Support: keywords (Bus / Bag / Room), optional frame on request only if existing support permits. The facts are always visible, not hidden in optional help. No model until requested. The fact sheet is an authored summary of the successful practice route, not a dynamic report or stored learner answer. Never assert the learner bought a bag or completed an actual journey.
Model: Bus forty-six. The bag is twenty-eight pounds. Room fifty-eight.
Accept any meaningful phrasing in self-review; e.g. Bus number forty-six. Twenty-eight pounds for the bag. Room fifty-eight. allow_speech true, typing always available, watch_for [], no look_for, no matcher. Checklist (English / Arabic):
- I gave the bus number. / ذكرت رقم الحافلة.
- I gave the price of the bag. / ذكرت سعر الحقيبة.
- I gave the room number. / ذكرت رقم القاعة.
- If I typed, I used English number words. / إذا كتبت إجابتي، استخدمت كلمات الأعداد الإنجليزية.
For spoken answers the last check is conditional (if I typed); do not evaluate ASR numbers or pronunciation. After submission compare with optional model and edit as existing component supports. Feedback: Read or listen to the example. Check your three details. / اقرأ المثال أو استمع إليه، وتأكد من المعلومات الثلاث.

### S11 — Everyday numbers | recap
You've practised checking a bus number, asking a price and finding a classroom.
Items: Check a bus number. / Ask about a price. / Find the right room.
Arabic guidance where supported. Next: Talking About Your Age. No score or claim of mastery.

## Boundaries and QA
- No new number lexemes; 32,46,64,24,30,42,28,45,58,85,18 are meaningful instances of already taught productive number system. No fresh number list. Some teen/tens and reversed digits recycled naturally; not a phonetics drill.
- Context language: bus, bag, pound/£, room; provide required meanings before use. Functional preview chunks: Is this bus number …? / How much is it? / Which room? Teach each explicitly. Formal transport in C15, shopping/price in C19 (also café/transport earlier), room/place language in later contexts; no extra shopping or transport checkpoint target. C03-L01 retains age, C03-L10 address, C03-L03 phone and L04 email. Numbers in Everyday Life is an application bridge; new language should not be mandatory in the chapter registration checkpoint without explicit change.
- If optional Arabic support is off, actual context and required glossary content still remain. Verify S02/S05/S08 support placement in current renderer. Optional Arabic directions never leak the heard number. No choice feedback reveals answer before submission. S03 and S06 independent audio clips, no shared recording needed. No new component or field. Verify reply_choice and guided_exchange live behavior.
- Mobile 320 and 390 px: compact model, no repetitive panels, no oversized art, no number facts hidden by sticky header, all controls and typing accessible. Final summary must remain visible. Test images off, Arabic on/off, wrong options/retries, hidden transcripts, natural price-question alternatives, skipped turn neutral feedback, open response ungraded and model hidden; real audio and real devices still require later validation.
- SVGs optional inspiration, not pixel-perfect and not production UI. The illustration is decorative; essential values are real text. No existing lesson content or main app changed. Do not author production JSON until owner and technical review approve.
