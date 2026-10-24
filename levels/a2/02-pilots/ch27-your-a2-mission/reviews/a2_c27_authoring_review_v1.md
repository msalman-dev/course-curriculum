# English A2 Chapter 27 — Authoring Review (v1)

**Chapter:** A2-C27 · Your A2 Mission
**Locked Can-Do:** Complete a connected sequence of everyday tasks with past, present and future details and limited support.
**Canonical source:** `en_a2_proposed_curriculum_v3.json`, chapter number 27; chapter and seven approved lesson titles, order, Can-Do objectives and no-new-language constraints unchanged.
**Status:** **KEEP + IMPROVE (offline authoring draft)**. READY for repository QA, **NOT production-certified**.

## Locked curriculum alignment

| # | Approved lesson | Approved Can-Do | Screens | Authoring decision |
|---|---|---|---:|---|
| 1 | Getting Ready for the Trip | Explain plans, obligations and preferences | 12 | KEEP + IMPROVE: original, connected and functional |
| 2 | Finding Another Route | React to an unexpected journey disruption and relay the changed route/time | 12 | KEEP + IMPROVE: original, connected and functional |
| 3 | Checking the Booking | Solve one accommodation mismatch politely | 12 | KEEP + IMPROVE: original, connected and functional |
| 4 | Meeting New People | Sustain a friendly exchange and make a changed plan | 14 | KEEP + IMPROVE: original, connected and functional |
| 5 | Sorting Out a Problem | Explain one purchase or device issue and request help | 12 | KEEP + IMPROVE: original, connected and functional |
| 6 | Telling Someone How It Went | Give a connected account and send a clear message | 14 | KEEP + IMPROVE: original, connected and functional |
| 7 | Your A2 Final Challenge | Complete a new multistage A2 mission, including relaying information from a notice or message | 11 | KEEP + IMPROVE: original, connected and functional |

## Progression and integrated story

- **Lessons 1–2:** Friday/Saturday weekend-course arrangement and an unexpected railway disruption; learners must interpret the original plan and relay the true replacement **bus** details, not merely practise future forms.
- **Lesson 3:** a genuine accommodation mismatch—booked **twin for two nights** versus the initially offered **single**—with an evidence-based polite solution and confirmation.
- **Lesson 4:** after-course friendly exchange; a café closure moves the agreed group meeting from **17:00 at Square Café** to **18:30 outside the library**. Five learner turns in scripted practice prompt follow-up questions and confirmation.
- **Lesson 5:** a faulty **£14 charger** bought Saturday by card; the store agrees to an **exchange on Sunday at 12:30** after the 10:00–12:00 course. Learners describe the current problem, past purchase and feasible next action.
- **Lesson 6:** integrated voice account, follow-up conversation and **60–90-word written email** with a future plan. Both example emails pass local word-range checking.
- **Lesson 7:** Lakeford community event, which is **not a rerun of the Brookfield roleplay**. A new recorded bus cancellation and separate written organiser message alter travel and meeting details; two confirmed event tickets are wrongly shown as one at check-in. The learner relays fresh facts, negotiates a correction, confirms it and gives a short account plus a next plan.

## Communicative / CEFR audit

- **KEEP** seven syllabus-approved lessons only; no filler and no additional chapters.
- **KEEP** functional ordering: plan → disruption/relay → booking repair → social plan → service issue → integrated personal account → independent transfer.
- **KEEP** A2 communication: brief descriptions, time changes, past simple, going to, polite requests and short connected accounts. Existing familiar chunks are intentionally recycled; no new grammar rule or isolated vocabulary module.
- **KEEP + IMPROVE** cross-skill coverage: original reading documents (course page, hotel email, receipt, fresh organiser message), listening scripts, controlled choices/reordering, pronunciation of corrected information, guided-to-independent speaking, writing, scripted conversations and a transfer task.
- **KEEP** meaningful pronunciation: contrastive stress for corrected times and meeting points; polite intonation at service desk; pauses in narratives.
- **KEEP** scenario continuity and accurate times. Sunday charger exchange was moved to 12:30 so it does not conflict with Sunday 10:00–12:00 course.
- **KEEP** prerequisites as broad A2-C01–C26 and A1 foundations, **not new instructional targets**.

## Checkpoint evidence and fairness

- Five scored components: critical reading/listening update **20%**; confirmation mismatch **10%**; polite question **10%**; actionable message handoff **10%**; conversation-based Can-Do **50%**.
- Pass gate: **Can-Do rubric ≥2**, other scored items **≥70%** and **critical cross-modal item passed**.
- Learner completes six essential conversation moves (bus, organiser message, ticket error, card/email verification, corrected outcome, past/future reflection); scorer is meaning-based, not literal-script-only.
- Wrong amount, quantity, gate, time or meeting place gets one precise correction. The results block exposes micro-retry targets for each scored screen and part-retry targets for each missed conversation move.
- The checkpoint tests a new community-day situation, new figures, new transport type (bus changed to another bus) and an entry-ticket problem rather than repeating the hotel/train/charger scripts.

## Authoring risks / remaining work

1. **CRITICAL — Audio transcript hiding:** checkpoint lesson screen `A2-C27-L07-S02` includes the complete audio script in `lines`; player integration must withhold visible transcript until the critical combined listening+reading item `A2-C27-L07-S04` has been submitted. This cannot be guaranteed offline. If the current player always displays dialogue lines, a live-compatible hidden-transcript listening component or item adapter is required **without changing the locked curriculum**.
2. **LIVE engine compatibility unverified:** schema family and structural conventions match the Chapter 26 ZIP, but no installed production validator or play-through was available.
3. **ANSWER MATCHING:** test flexible currency/time expressions, natural paraphrases, partial responses, misheard locations, spelling, ASR transcripts and near misses without showing matcher examples in advance.
4. **SCORING / targeted retry:** execute Can-Do rubric ≥2, critical gating, weighted scoring and part retries inside the actual app.
5. **MEDIA:** voice scripts and artwork briefs only; synthesize/licence voice and create images, then confirm contrast and accessible text outside the images.
6. **CONTENT QA:** have a human editor assess difficulty, editorial authenticity and whether the final checkpoint is sufficiently independent for A2 certification.

## Local QA results

**{num_ok} / {len(checks)} assertions passed; {len(failed)} failed.** Screen total: **{sum(len(d['screens']) for d in lessons)}**. Scripted scenarios: **{sum(len(d['ai_scenarios']) for d in lessons)}**. This is offline validation only, not a live claim.
