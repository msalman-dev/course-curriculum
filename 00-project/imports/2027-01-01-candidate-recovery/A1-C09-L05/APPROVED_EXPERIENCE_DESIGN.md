# Talking About the Languages You Speak — review v2

Status: proposed, not approved. The following source design is retained, with the grammar review amendment below taking priority.

## v2 amendment
S11: Use Do you ...? to ask a yes or no question. Do you speak English? Yes, I do. / No, I don't. Use What languages ...? to find out which languages someone speaks. What languages do you speak? I speak Arabic and English. Remember: use do with you when asking questions with speak. Recycle present simple I/you; defer systematic does. Placement after C09 Asking About Someone’s Day is provisional. No production ID assigned. S21 remains a scripted guided exchange; S22 is open response, not scored. The prior v2 chat feedback examples and content remain illustrative.

## Source design (v1 handoff)
 full 23-screen review design (not final JSON)

**Talking About the Languages You Speak — Experience Design v1**. Original deferral: Architecture v1.1 migration of old C02 live/speak/ordinary-verb questions to Chapter 9 follow-on. Two pending candidate lessons: Talking About Where You Live and Talking About the Languages You Speak. The original C02-L02 “Your City and Language” and L03 “Getting to Know Someone Better” taught I live in/I speak and Where do you live?/What language do you speak?; original C02 checkpoint included them. Redesigned C02 intentionally restricts `be`; don't silently drop these A1 competencies or insert them into its checkpoint. C09 proposed placement after L02, thematic fit with daily routines to be reviewed, no assigned final lesson ID or final chapter revision. Also update prerequisite/recycling plans for C13/C16/C18/C26 when placement is approved; C04 repair “Can you speak more slowly, please?”, C16 study English, C18 can speak English are related but not substitute for language exchange. Residence separate pending candidate (not authored).

Design already shown to user, general positive reaction, grammar prerequisite question still open. Goal: find a shared language at language exchange, say/ask what you speak, answer yes/no, say limited ability. A1 prerequisites I/you, and, nationality, lexical present simple, do/don't; not third-person `does` as required production. Core draft nine lexical targets: speak, language(s), English, Arabic, Italian, Japanese, Chinese, Portuguese, a little. French/German/Spanish etc optional personalisation, not mandatory. No rigid country→language mapping. Duration estimated 12–18 minutes, 23 screens, unscored. Fictional scenario identities provisional: Hana (Arabic and a little English), Luca (Italian and English), Yuki (Japanese, Chinese, a little English), Rui (Portuguese and English, no Japanese), Sam (Arabic/Italian, no Japanese), Niko (Japanese/Portuguese, also English revealed when asked). Check these names against full cast (Sam may already exist in separate immersive stories; don't assume fresh), allocate actual speaker IDs only after placement. No permanent assets required, initials optional. No app changes.

### Screen-by-screen draft: preserve content unless owner approves changes

Design numbers 01–23 are provisional sequence numbers, not registered production IDs. The original previous standalone HTML prototype includes navigation, Arabic toggle, browser speech synthesis, typed simulated practice, examples hidden until requested, no microphone or real app matcher, no persistence/grade. The original preview files were generated in an earlier environment and aren't present in this handoff's mounted files. The content below reconstructs the script from the conversation; use the original ZIP if the owner has it for exact prototype. This is not a production schema.

| Screen | Type in design | Content / intent |
|---|---|---|
| 01 | opening | Talking About the Languages You Speak. Find a language you can use with someone new. Say which languages you speak, ask about languages, have a short conversation. |
| 02 | dialogue | At a language exchange, Hana and Luca. Full dialogue below. |
| 03 | language card | speak = يتحدث / يتكلم; I speak Arabic. |
| 04 | language card | language = لغة; What languages do you speak? (singular card with plural in context; explain only as needed). |
| 05 | language card | English = الإنجليزية; Do you speak English? |
| 06 | language card | Arabic = العربية; I speak Arabic. |
| 07 | language card | Italian = الإيطالية; I speak Italian and English. |
| 08 | language card | a little = قليلًا; I speak a little English. |
| 09 | matching | English↔الإنجليزية; Italian↔الإيطالية; Arabic↔العربية. |
| 10 | notice | Your nationality or your language? I'm Italian / I speak Italian; I'm Egyptian / I speak Arabic. Nationality doesn't tell you which languages someone speaks. |
| 11 | notice | Two ways to ask: Do you speak English? Yes, I do. What languages do you speak? I speak Arabic and English. |
| 12 | dialogue | Yuki and Rui. Full dialogue below. |
| 13 | language card | Japanese = اليابانية; Do you speak Japanese? |
| 14 | language card | Portuguese = البرتغالية; I speak Portuguese and English. |
| 15 | language card | Chinese = الصينية; I speak Japanese and Chinese. |
| 16 | matching | Japanese↔اليابانية; Portuguese↔البرتغالية; Chinese↔الصينية. |
| 17 | notice | Say no: Do you speak Japanese? No, I don't. I don't speak Japanese. |
| 18 | reorder | Ask which languages someone speaks. Tiles speak? / languages / you / What / do; correct What languages do you speak? |
| 19 | choice, listening | Listen. Choose the two languages. Fresh Sam clip and three options below. |
| 20 | choice | A little or not at all? Practice fact Your English: a little. Do you speak English? Options below. |
| 21 | guided exchange | Find a shared language with Niko. Four learner turns, fixed fact card, no live AI. See script. |
| 22 | open response | Your languages. Say or write one or two sentences about languages you speak; real or imaginary details. No grade; hidden model and self-check. |
| 23 | recap | I speak Arabic. I speak a little English. Do you speak English? — Yes, I do. No, I don't. What languages do you speak? |

### S02 dialogue: At a language exchange

| Speaker | English | Arabic support draft |
|---|---|---|
| Hana | Hi, I'm Hana. | مرحبًا، أنا هانا. |
| Luca | Hi, I'm Luca. Do you speak English? | مرحبًا، أنا لوكا. هل تتحدثين الإنجليزية؟ |
| Hana | Yes, I do. I speak Arabic and a little English. | نعم. أتحدث العربية وقليلًا من الإنجليزية. |
| Hana | What languages do you speak? | ما اللغات التي تتحدثها؟ |
| Luca | I speak Italian and English. | أتحدث الإيطالية والإنجليزية. |

This context precedes the first six cards. Check burden: unfamiliar speaker/context labels should be supported; assess if six consecutive cards need grouping or recall, without forcing a fixed template. S10 explanation “Use I'm for nationality and I speak for a language” applies to this contrast, not all uses of I'm. Examples Arabic: أنا إيطالي / أتحدث الإيطالية / أنا مصري / أتحدث العربية. S11 contrasts yes/no question about one named language and open question asking which languages, not a full grammar lecture. S17 negative explanation: use don't speak for language not spoken. Prior chapter grammar review must determine whether these explanations suffice. No hidden “does” target in this draft.

### S12 dialogue: Yuki and Rui

| Speaker | English | Arabic support draft |
|---|---|---|
| Yuki | Do you speak Japanese? | هل تتحدث اليابانية؟ |
| Rui | No, I don't. I speak Portuguese and English. | لا. أتحدث البرتغالية والإنجليزية. |
| Yuki | I speak Japanese and Chinese. I speak a little English, too. | أتحدث اليابانية والصينية. وأتحدث قليلًا من الإنجليزية أيضًا. |

S18 repair feedback: Start with What languages, then do you speak? S19 audio hidden: “Hi, I'm Sam. I speak Arabic and Italian. I don't speak Japanese.” Options Arabic and Japanese (wrong: listen last sentence, no Japanese), Arabic and Italian (correct), Italian and Japanese (wrong: no Japanese). S20 options No, I don't (wrong, some English), Yes, I am (wrong, answer Do you with I do), Yes, I do. I speak a little English (correct). These are authored choices, not matcher tests. For new production review, balance option placement, verify language recall beyond matching if core vocabulary requires productive ownership; don't mark as mastery based on these alone.

### S21 guided exchange: find a shared language

Practice facts: Arabic — yes; English — a little; Japanese — no. Card shows facts not sentence. Partner Niko, facts discovered through conversation. Current four-turn draft:

1. Niko: “Hi! What languages do you speak?” Learner: “I speak Arabic and a little English.” Accept examples: reverse order; two sentences “I speak Arabic. I speak a little English”; repeat I speak with and. Near misses “I speak Arabic” → add a little English; “I speak Arabic and English” → say how much English (a little); “I am Arabic” → use I speak for languages. Prompt Say both languages. Use a little for English.
2. Niko: “Do you speak Japanese?” Learner “No, I don't.” or “No, I do not.” Near misses “No, I am not” → use do, not am; “Yes, I do” → card Japanese no. Prompt give short negative answer.
3. Niko: “OK!” Learner asks “What languages do you speak?” (What language do you speak? accepted as natural alternative). Near misses “What languages you speak” → add do; “Do you speak English” → this turn asks which languages not just English. Prompt explicitly asks about Niko's languages.
4. Niko: “I speak Japanese and Portuguese.” Learner “Do you speak English?” Near misses “Are you speak English” → use do; “You speak English” → start Do you. Niko closes “Yes, I do. Let's speak English!” (review naturalness and whether list in turn 3 should signal non-exhaustiveness to make follow-up plausible; owner has not requested change yet).

The conversation is a supported scripted task, not spontaneous AI or fully independent speech. The prototype uses text for speaking. Exact accepted/near-miss patterns and all feedback must be built for actual app contract later; these are example inputs. Ensure any end message remains truthful after skip, and role facts don't contain literal model answer. A single guided exchange requires supported per-turn instructions if current schema allows; otherwise map to documented fields, don't invent. Review appropriate natural alternatives instead of needlessly rejecting meaningful answers. Arabic localisations: turn1 اذكر اللغتين وقل إنك تتحدث الإنجليزية قليلًا; turn2 أجب بالنفي بإجابة قصيرة; turn3 اسأل نيكو عن اللغات التي يتحدثها; turn4 اسأل نيكو إن كان يتحدث الإنجليزية.

### S22 open response

“Say or write one or two sentences about the languages you speak. You can use real or imaginary details.” Keywords Language(s), I speak…, a little (if useful). Self-review: I said which language or languages I speak; I used I speak or I don't speak; if I used a little, I put it before the language. Arabic: ذكرت اللغة أو اللغات التي أتحدثها؛ استخدمت I speak أو I don’t speak؛ إذا استخدمت a little وضعتها قبل اسم اللغة. Hidden example “I speak Arabic and a little English.” Ungraded neutral feedback. Map to open_response, speech permitted, no false grade or save. S23 review only (completion recap max 5). In original review prototype optional per-line Arabic dialogue translations were shown; documented dialogue may not have per-line translation field, so use supported labels/localised instruction/appropriate type, don't invent schema. Required word meanings always available. Local prototype checks were 23 screens, all nine targets occurred in earlier dialogue, choice keys unique, reorder tokens match, Node syntax passed after fixes; no browser, production schema, audio or matcher run. This handoff has not re-executed that prototype.

**Next after grammar audit:** decide exact placement and whether any targeted bridge is needed; ask owner only for genuine unresolved design decision; produce updated preview/spec if needed; final explicit approval before production JSON, confirm IDs/cast/prerequisites and scope. User wants multiple careful content reviews before delivering JSON. Prepare QA/answer tests, SVG references, original asset/audio list, integration instructions. Then one lesson at a time; suggested subsequent candidate residence or continue Chapter 2 checkpoint/Chapter 3 depending owner's priority. No commitment to author many at once.

