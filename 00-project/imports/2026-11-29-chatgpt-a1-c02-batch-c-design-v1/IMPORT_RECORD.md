# Import record: A1-C02 Batch C design v1.0 (ChatGPT, 29 Nov 2026)

`source/` is ChatGPT's package as received from `~/Downloads/LanguaCinema-A1-C02-Stage-07B4-2-Batch-C-Design-v1` (SHA-256 sums verified on arrival). It designs A1-C02-L10 "Asking About Another Person" (position 9, 23 screens) and A1-C02-L11 "Asking About a Group" (position 10, 20 screens), with no new core words.

**Status: GATED, not implemented.** The package and ChatGPT's prompt both say not to start until:
1. the owner accepts the Batch B review fixes and reviews L07 (`imports/2026-11-29-owner-review-c02-refactor-and-batch-b-v11/`);
2. the owner approves the proposed **Information Board** extension to `guided_exchange` (`source/COMPONENT_CONTRACTS.json`), used by L10-S08, L10-S21, L11-S17 and L11-S18 (read-only multi-card).

**Checked on arrival (reading only):**
- no L10/L11 draft exists in the chapter's data or archive, so there's nothing to migrate;
- none of the 8 optional topic words is in the design;
- the practice people are fictional (Visitor A–C, Hana, Sara, Lina, Ben, Rana, Noor, Hadi, Rima, Yusuf, Sami, Omar), and Alex and Maya are hosts only;
- the preview short-answer guard (`tools/short_answer_guard.ts`) already covers bare "Yes, he's / she's / they're" with curly apostrophes and punctuation. Screen and turn integration cases are still to be added.

`DESIGN_DEMO.html` was not opened or run.
