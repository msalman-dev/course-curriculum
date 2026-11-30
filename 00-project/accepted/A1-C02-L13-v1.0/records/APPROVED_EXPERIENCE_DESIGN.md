# A1-C02-L13 — Writing Your Personal Profile

Experience design v1.0 — proposed for owner approval; not production JSON. Position 12, Chapter 2 (Getting to Know People). Design only. No changes to accepted lessons or engine.

> Visual reference policy: the accompanying SVGs are optional inspiration. Claude may adapt all presentation decisions to the existing app. Preserve educational objectives and interaction behavior; report unsupported requirements rather than inventing fields. This supersedes pixel-perfect visual wording below.

## Purpose and source alignment

Create a short introduction for the English class welcome board. Learner writes 3–5 original sentences about themselves (or a chosen fictional identity), including one fact about another person, then reviews and revises. No public posting, real account, personal data requirement or actual message delivery. This is a writing lesson, not a repetition of L12 comprehension or a grammar quiz. No new core vocabulary or grammar. Writing conventions are an explicit developmental goal.

Controlling curriculum: approved architecture v1.1 (LESSON_MAP, competency 16/17, skill S06/S07, assessment AS-011/012); Chapter 2 detailed design review L13; Stage 04B writing/literacy inventory WR-009/010 and LT-001–006, LT-009–011; LX design amendment and current lexical policy. The chapter map calls for 3–5 sentences, one other-person fact, a model, independent composition without the model visible, and self/human review. No copying from reference books. L12 accepted separately. Location-question relocation is unrelated and remains pending.

Recycled: I'm / I am; my name is; I'm from; student / teacher; my friend; is / he / she; too where useful; cities/countries/nationalities. Capital I, sentence starts, personal names, place names, nationality adjectives, full stops, spaces, apostrophes in contractions. The learner may write real or invented details and any familiar place/name, not only the chapter country bank. Use full forms if preferred. No required age, address, email, telephone, new job vocabulary or nationality. Model fictional names Farah and Hiba did not appear in the available chapter review archives searched; verify live L10/L11 and cast before authoring. Use narrator voice for a written model if audio is mandatory; no new speaking character or visual asset needed.

## Proposed sequence (8 screens, roughly 7–10 minutes)

Screen numbers below are design positions, not reserved screen IDs. Confirm whether any legacy L13 IDs exist before assigning production IDs. All activities unscored; no false mastery claim. English base instructions with concise optional Arabic support, except necessary cue meanings remain visible when support is off. Optional visual references accompany the handoff.

### 01 — Opening (`lesson_opening`)
Title: Writing Your Personal Profile
Subtitle: Write a short introduction about yourself and another person.
Arabic: اكتب تعريفًا قصيرًا بنفسك وبشخص آخر.
Features: Read an example · Write your profile · Check your writing.
Visual: title, subtitle, no oversized hero or decorative cards. Start. No more context cards.

### 02 — Read an example (`notice`, one written example)
Title: Read Farah's profile
Explanation: Farah writes about herself and her friend.
Arabic: تكتب فرح عن نفسها وصديقتها.
Model (one continuous paragraph, four sentences):
Hi, I'm Farah. I'm from Cairo, Egypt. I'm a student. My friend Hiba is a teacher.
Visual: one short paragraph, one optional audio control (if mandatory data requires audio, narrator reads the full text), no auto-play, no sentence-by-sentence bubbles. Label Example profile if useful, not a quiz. The profile is a model, not facts to memorize. Do not highlight grammatical labels or ask questions about Farah's identity. Continue.

### 03 — Capital letters and full stops (`notice`)
Title: Capital letters and full stops
Explanation: Use capital letters at the start of a sentence and for I, names, cities, countries and nationalities. End a statement with a full stop (.).
Arabic: استخدم الحروف الكبيرة في بداية الجملة ومع I وأسماء الأشخاص والمدن والبلدان والجنسيات. ضع نقطة في نهاية الجملة الخبرية.
Examples (three short rows, highlights selectively used):
- I'm Farah. [I, Farah, final period]
- I'm from Cairo, Egypt. [Cairo, Egypt]
- I'm Egyptian. [Egyptian]
Use a clear single highlight for final period, not a giant badge. Audio available where required, no forced listening. Model full stop explicitly. No expanded lesson on every punctuation mark. Continue.

### 04 — Check a capital letter (`choice`)
Prompt: Which word needs a capital letter?
Arabic: أي كلمة تحتاج إلى حرف كبير في بدايتها؟
Stimulus: I'm from egypt.
Options (runtime shuffles):
- from — wrong: The word from is correct here. Use a capital letter for the country name.
- egypt — correct: Yes. Write **Egypt** with a capital E: I'm from Egypt.
- I'm — wrong: I already has a capital letter. Check the country name.
Visual: sentence stimulus stays visible; one short instruction, three compact options. This tests recognition only, not spelling production. Avoid options differing solely by case/punctuation (normalizer risk).

### 05 — Spaces and apostrophes (`notice`)
Title: I am or I'm
Explanation: Leave a space between words. Use an apostrophe (') in the short form I'm.
Arabic: اترك مسافة بين الكلمات. استخدم الفاصلة العليا (') في الصيغة المختصرة I'm.
Examples: I am a student. / I'm a student. Highlight I am and I'm as units; mark the apostrophe if possible without compromising readability. Both are correct. Optional audio, no forced playback. Keep examples as two compact rows; no Pattern Explorer. Continue.

### 06 — Separate sentences (`choice`)
Prompt: Where does the first sentence end?
Arabic: أين تنتهي الجملة الأولى؟
Stimulus: I'm Egyptian I'm a student.
Options (runtime shuffles):
- After Egyptian. — correct: Right. Write two sentences: **I'm Egyptian. I'm a student.**
- After student. — wrong: That's the end of the second sentence. The first ends after Egyptian.
- After a. — wrong: Keep a student together. The first sentence ends after Egyptian.
Visual: stimulus visible, no audio, no hints that reveal punctuation before response. This measures recognition of the boundary, not productive punctuation.

### 07 — Write your profile (`open_response`, writing only)
Title: Write your profile
Situation: Introduce yourself to your English class. You can use real or imaginary details.
Arabic: عرّف بنفسك لزملائك في صف اللغة الإنجليزية. يمكنك استخدام معلومات حقيقية أو خيالية.
Prompt: Write 3–5 short sentences. Write about yourself and one other person.
Arabic: اكتب من 3 إلى 5 جمل قصيرة عن نفسك وعن شخص آخر.
Keyword support (not sentence frames): Name / City or country / Student or teacher (or another familiar fact) / Friend or another person: one fact.
Arabic meanings: الاسم / المدينة أو البلد / طالب أو معلم (أو معلومة أخرى تعرف كيف تقولها) / صديق أو شخص آخر: معلومة واحدة.
Use keywords, not a generated profile, not a required form, not an exact answer. Allow any meaningful familiar fact if learner is not a student or teacher. No requirement to disclose real identity. `allow_speech: false`, `watch_for: []`, omit look_for; no matcher or automatic grammar score. Model hidden until requested after first draft. Model: reuse the Farah profile from screen 02 (earlier teaching model, not a live answer). Model audio optional per actual contract; use narrator if required. Do not play it automatically. Use `checklist` (max five), with simple learner-facing phrasing:
1. I wrote my name and where I'm from.
2. I wrote another fact about myself and one fact about another person.
3. I used capital letters for I, names, places and nationalities (if used).
4. I used full stops and spaces between words.
5. I used an apostrophe in short forms, if I used them.
Arabic support for all five: كتبت اسمي ومن أين أنا. / كتبت معلومة أخرى عن نفسي ومعلومة عن شخص آخر. / استخدمت الحروف الكبيرة مع I والأسماء والأماكن والجنسيات (إن استخدمتها). / استخدمت النقاط والمسافات بين الكلمات. / استخدمت الفاصلة العليا في الصيغ المختصرة إن كتبتها.
Neutral feedback_done: Read your profile. Use the checklist and edit your writing if you need to.
Arabic: اقرأ تعريفك بنفسك. استخدم القائمة وعدّل كتابتك عند الحاجة.
Interaction: learner types their own text, submits draft using existing open_response, can compare with example and check own work, then edit and finish. No mandatory checked boxes as a correctness gate; no claim of mastery. Verify actual raw text retention, edit behaviour, and first/revised draft persistence. If the preview does not retain both versions, report as unmet evidence requirement rather than inventing fields, grading or claiming verified capture. Do not create a new component without explicit approval. Existing S25 speaking/self-review validation supports only part of this writing workflow; writing-only and revision still require verification. Review via raw text/self-review, with separate task completion vs conventions. Not a real post to classmates.

Visual reference: a single title, a one-line instruction, a compact keyword line/block, large editable multiline area (at least 5 visible lines at normal mobile size where keyboard is closed), one primary draft action, no mic, no large scenario container, no sample visible during initial writing. After submit, keep draft accessible and editable; checklist and optional example below it. Do not replace the draft with example or bury it under cards. Natural scroll; keyboard must not obscure focused textarea or action. Arabic text RTL, keywords and necessary task remain clear even if optional Arabic support is off. Never add inert buttons or fake automatic correction.

### 08 — Recap (`recap`)
Title: Your profile
Items: Write a short introduction. / Use capital letters and full stops. / Read and check your writing.
Arabic: كتابة تعريف قصير بنفسك. / استخدام الحروف الكبيرة والنقاط. / قراءة كتابتك ومراجعتها.
Completion neutral: You've practised writing and checking a short profile. Finish lesson. No score or claim of correctness.

## Visual implementation acceptance

Use approved mobile-first standards, not a new screen type. Screenshot S02, S03, S07 initial/draft/review/edit at 320 and 390 px, Arabic support on/off. Check keyboard open, long names and multiline drafts; no horizontal scroll, no overlapping fixed footer, preserve text on compare/review, no repeated labels. Reading/writing screens prioritize text; no unnecessary flags, character artwork, audio lessons or role-play. No shared audio needed. Preserve authored educational content and interaction behavior. Adapt visuals to the app; report genuine contract limitations before changing the contract. No final artwork required.

## Evidence and QA

- Content: 3–5 sentences, name, origin, another self fact, one other-person fact; full or contracted forms both valid, real/imaginary facts. More or fewer sentences may still be useful practice; do not falsely certify task completion. Open writing is learner review, not scored. No answer matcher tests for open response; controlled choices have explicit correct/distractor feedback.
- Conventions: recognition of capital and sentence boundary; actual use of capitals, spaces, full stops and apostrophes reviewed by learner or human from original text. No case-insensitive matcher masquerading as spelling assessment.
- Runtime test cases: empty/whitespace draft (no false completion), normal draft, typo/case/punctuation error remains visible, long multiline draft, real vs fictional facts, example hidden before draft, example reveal preserves draft, edit preserves punctuation/line breaks, checklist on/off, finish neutral, first and revised draft evidence/persistence. Test typing only; no speech toggle. No need for long regression until chapter acceptance per policy.
- Contract: available 19-file authoring kit includes `notice`, `choice`, `open_response`, `recap`; last L12 review confirmed open_response runtime for typing and simulated speech, but not writing-only/revision history. Latest post-L12 kit not yet supplied. Design is not a claim of actual preview compatibility. No production JSON or new fields in this package. Verify live IDs and names before authoring.
- Pending unrelated work: L03/L08 location questions, L10/L11 acceptance, L05 checkpoint, full chapter regression. Do not start these until authorized. 
