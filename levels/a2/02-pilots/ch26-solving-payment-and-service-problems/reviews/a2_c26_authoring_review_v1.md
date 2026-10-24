# A2 Chapter 26 — Authoring Review v1

**Label:** KEEP + IMPROVE (offline authoring draft; live release checks pending).  
**Canonical reference:** Locked A2 v3, A2-C26.  
**Chapter goal:** Explain a payment or service mistake, give the relevant details, and ask for a fair solution politely.  
**Scope:** Exactly six approved lessons, with titles and order unchanged. Prior chapters not modified.

## Curriculum fit

| Lesson | Decision | Reason |
|---|---|---|
| 1. Checking What I Paid | KEEP | Payment method and price-reading come before explaining an error; ATM/account receptive only. |
| 2. Explaining the Mistake | KEEP | Uses a coherent notebook double-charge account record for past explanation. |
| 3. Requesting a Fair Solution | KEEP | Moves from identifying the error to a proportionate, polite refund request. |
| 4. Confirming the Next Step | KEEP | Reads a service reply and confirms amount, method, time and next action. |
| 5. Talking to Customer Service | KEEP | New café overcharge, with one genuine receipt / no-receipt alternate branch; no new grammar. |
| 6. Sorting Out a Payment | KEEP | Independent locker-rental transfer with unfamiliar $6.50 receipt and $9.50 card-account notice. |

## A2 sequencing and limits

- **Communicative outcome:** Explain a mistake, identify payment details, ask politely for an accurate correction, confirm a next step.
- **Language introduced:** *How much?*, past simple *paid / bought*, receptive *was charged*, *Could you check?*, *I'd like a refund*, *need to / have to*, chunk *When will ...?*. No unnecessary finance jargon.
- **Recycling:** A1 shopping/problems; A2 returns, clear emails and polite requests. No chapter-level scope change.
- **Lexical status:** ATM and account are basic recognition/choice language. No account security, card-chargeback or banking procedure vocabulary.
- **Pronunciation:** distinguish twelve fifty from fifty, stress ONCE/TWICE, calm interrogative stress, precise dollar amounts.
- **Skills:** Original readable notices and receipts, original listening text with audio scripts, speaking, mini-writing, structured conversations.
- **Originality:** All learner-visible dialogues, notices, receipts, exercises, prompts and scenarios newly authored; syllabus used only for goals and language boundaries.

## Checkpoint, gates and fairness

- Unseen sports-centre receipt: one locker, total $6.50 paid **CARD**. Account/ATM notice: $9.50 card charge. Error is extra **$3.00**.
- **Critical reading item:** identifies CARD and $9.50 incorrectly charged, rather than confusing the receipt with the account record.
- **Five scored components:** critical reading 20%, amount difference 10%, polite verification reorder 10%, short written request 10%, scripted Conversation Practice Can-Do 50%.
- Pass constraints: Can-Do >=2/3, >=70% non-conversation items, plus correct critical item. Runtime interpretation is not verified.
- **Conversation evidence:** explain receipt/account difference, clarify one rental by card, ask one verification question, request the extra $3, confirm refund timing and next step.
- **Targeted retry:** four micro items and five turn-specific part retries. Near-miss corrections accept naturally equivalent English, contractions and spoken amounts. Never expose matcher slots to learners.
- **No replay:** Practice is a café sandwich $7.20/$9.20 ($2 difference), while transfer is sports centre locker $6.50/$9.50 ($3 difference), distinct actors and setting.

## Engineering/release risks (KEEP + IMPROVE)

1. **Engine registry:** These authoring JSON files follow the structural patterns of supplied Chapter 25 and declare `lc-chapter/0.2` / `lc-lesson/0.2`; they have **not** passed the live LanguaCinema runtime parser or registry.
2. **Semantic checking:** Example accepted answers and near misses are authoring hints, not proof of the deployed speech/text matcher. Test alternative currencies-in-words, natural amounts, and no-receipt branch.
3. **Audio and media:** Text/audio scripts and image briefs are included; no generated media or actual recording is bundled. Test dialogue playback, voices, artwork and accessibility.
4. **Critical item visibility:** New reading document is shown for comprehension; do not expose the correct flags, writer samples, checkpoint rubrics or feedback before an answer. Test the UI.
5. **Scoring/retry:** Verify pass gates, critical failure behavior, 'not yet' retry targets, Can-Do evidence and safe retries in a live browser.
6. **Consistency check:** Instructional card $12.50 charged twice for a single purchase => extra $12.50; café advertised $7.20 and charged $9.20 => extra $2; sports centre $6.50 vs $9.50 => extra $3.

## Local validation

**335 assertions; 335 pass; 0 fail.**  
**69 screens**, exactly six lesson JSON files; two scripted conversations (practice + checkpoint).  
This is an **authoring draft**, not a production-certified release.
