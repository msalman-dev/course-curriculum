# A1 C02–C04 review and B1 C02 full authoring — 25 October 2026

## Delivered

- First detailed editorial pass through all 17 existing A1 C02–C04 lesson files. Clear defects corrected; wider cumulative/learner/live review remains open.
- C02: clarified reciprocal-question and third-person-reference prompts. Five distinct outcomes still justify five lessons.
- C03: added a 12-screen **Making a Name Clear** lesson (stable new ID A1-C03-L07). It teaches the spelling request, alphabet reference, M/N and E/I contrasts, short-name recognition, written reconstruction, pronunciation, correction and personal-name transfer. The alphabet is an on-demand reference; the learner need not memorise all 26 at once. Own-name sound/spelling is self/partner reviewed.
- Reordered C03 to numbers → age → spelling → phone → email → integration → checkpoint. Number practice no longer depends on the later age-question grammar. The chapter has seven lessons because of its learning needs, not a quota. Retained all existing IDs; see a1_c03_id_and_order_map.json for positions/filenames.
- C03 checkpoint now displays a fixed invented Adam profile and bounds the relevant answers to it. Previously an arbitrary submitted phone number was followed by a fixed “wrong” number, which could be identical to the learner’s answer. Added unscored fresh N-I-A recognition, retained legacy scoring weights. Accepted the natural email question without requiring the extra word address.
- C04: restored normal readable text in the fast-speech situation; word spacing cannot simulate rate. New checkpoint word initial replaces the already rehearsed surname definition. The task assesses requesting meaning, not knowing initial beforehand. Removed punctuation-only near-miss treatment of Sorry and unsupported pronunciation-success claims in revised items. Six distinct repair lessons retained.
- Reconciled the A1 C02–C04 import mirrors with reviewed active files. The old C03 mirror contained five lessons and omitted the active numbers lesson. It now contains all seven, preserving existing mirror file-to-ID identities. Chapter.lessons and position determine order; a filename is not a sequence guarantee.
- Added **all five B1 C02 full lesson drafts: 54 screens**, with original dialogues, listening scripts, choices, word ordering, bounded responses, feedback, pronunciation, specific-question practice, simpler explanations, integration, writing and speaking transfer, scripted conversation, and fresh checkpoint.
- Authored fresh critical and conversation retry variants in a separate supplement. These are concrete new inputs/keys, not a claim of implemented routing.
- Applied narrow B1 C01 OR-05/OR-06 fixes: critical comprehension no longer depends on pre-C04 perfect/yet wording; conversation is honestly labelled scripted practice.
- Rebuilt the standalone demo from active content: **126 chapters, 745 lesson entries, 309 full lesson drafts, 436 outlines, 2,933 screens**. B1 now has 12 full lessons across C01/C02; 144 B1 entries remain outlines. A1 has 148 full lessons; A2 has 149. B2/C1 still have no full lessons.

## Why B1 C02 has five lessons

Diagnosis, specific-question form, simpler explanation/correction, integrated repair/relay and independent transfer are separate demands. The first three introduce core language; the last two recycle it. Subject/object questions receive a bounded contrast rather than being mixed into a long embedded clause. No present-perfect, productive tag question, conditional or later narrative system is required to pass. Later retrieval at B1 C08/C12/C19 remains an authoring obligation.

## Evidence and checks

`local_validation_v1.json` records the exact local checks: all staged JSON parses; 41 revised/new choices have one key and feedback; 12 reordered-token tasks have matching token multisets; four changed/new checkpoints have valid scoring references and weights totalling 100; old weights are unchanged. All 176 A1 manifest file hashes verify; C02–C04 mirrors equal the reviewed active models. All new B1 prerequisite IDs and teaching-map screen references resolve. C03 lesson IDs and positions match its seven-entry sequence. The B1 checkpoint’s full listening message/date is absent from earlier development lessons.

44 new B1 practice patterns compiled in the **demo helper**. Six targeted wording probes passed, including correct/incorrect embedded order, letter-by-letter spelling versus a whole name, and the bounded phone correction. These are not production matcher results.

Four new B1 input strings of at least 12 words were checked for exact matches against the available Busuu card catalog: none found. Original scenarios and text were authored for these lessons. Full Busuu lesson bodies remain unavailable; standard teaching phrases are not an originality guarantee.

Browser verification of this new snapshot was **not performed**: the browser blocked opening the local file under its URL policy. No bypass was attempted. Prior demo UI evidence applies only to its earlier snapshot. Current HTML/script syntax, embedded input hashes and data consistency were checked locally.

## Remaining gates and next work

This is a substantive authored/reviewed batch, not completion of A1–C1. Full English review and the remaining 436 outline-only lessons are unfinished. A1 C05/C07/C08 are next for detailed review; preserve and check earlier C06/C09/C16/C25 revisions and their delayed evidence. B1 C03 is the next full-content chapter, then C04–C06. B2 and C1 full production follows B1; German continues after English. C2 and images stay deferred.

New spelling/number workload, natural answer variants, auditory letter contrasts and checkpoint behaviour need learner/media review. The actual application repository/schema is still absent; import order, answer matching, support, hidden transcripts, scoring and retry delivery remain unverified. Course recordings/artwork have not been produced. Browser speech is only optional demo playback. Authentic writing and independent spoken transfer retain their tasks, criteria and possible responses, with human or valid analytic evaluation pending.

The local demo shows a reference to the learner’s earlier place/phone/etc. instead of exposing unresolved internal placeholder syntax; it does not claim dynamic production slot resolution. Authored open tasks now expose a possible response through Show a model, without pretending an empty/catch-all matcher grades their quality.

The first C03 pass addresses number ordering and the missing spelling outcome. Its full canonical first/last-name vocabulary, complete form-field writing, repeated versus fresh digit inputs, and exact short-answer conventions still need a second cumulative alignment pass; this batch does not certify all of them.

Actual A2 target-language fields were checked: C13-L03 supplies confirmation/Do you mean…?, C21-L04 supplies failed-attempt/next-step reporting, and C22-L04 supplies changed-arrangement relay. New C02 recycled-language labels were corrected accordingly; embedded order is taught here, not inferred from a prerequisite title.
