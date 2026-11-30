# Owner acceptance: A1-C02 Batch B v1.1, L08 character fix, Batch C authorisation (30 Nov 2026)

Received from the owner in the session on 30 Nov 2026 (pasted text, recorded verbatim below).

---

The four Batch B review packs have been independently reviewed.

Batch B v1.1 is educationally accepted, with one focused character-consistency correction to L08 before freezing its final snapshot.

L07 has now received its complete independent review and is approved. Do not redesign it.

## 1. Accepted content

- A1-C02-L08 — Talking About Us.
- A1-C02-L07 — Talking About Nationalities.
- A1-C02-L04 — Talking About Another Person.
- A1-C02-L09 — Introducing a Group.

All previously requested corrections are accepted.

Preserve the 93 screens and their stable IDs.

## 2. Character consistency

Mia being from Italy and being Egyptian are not inherently contradictory. Country of origin and nationality are separate facts.

However, the recurring-character encounter in L08-S02 presents Maya and Mia as both being from Egypt, conflicting with Mia's previously established origin.

Make the following focused correction:

- L08-S02: remove the shared-country fact and the line "We're from Egypt."
- L08-S08: remove the participants' unnecessary country facts and the corresponding "We're from Egypt." / "You're from Egypt." models.
- Preserve the student-role models, full and contracted forms, group membership and room context.
- Preserve the independent group-origin practice elsewhere in L08.
- Make independent fictional practice roles clearly identifiable as such.

Do not modify the frozen L01 reference or Mia's stated nationality in L07.

Do not undertake a general character-data rewrite.

## 3. Chapter completion checklist

Approve the revised chapter metadata.

Use the following completion objectives:

- Say where you're from and give your city, country and role.
- Ask, confirm and correct personal information.
- Talk about yourself and your group.
- Ask about and state someone's nationality.
- Talk about another person.
- Introduce people and describe their shared information.
- Ask about individuals and groups and check their details.
- Understand short spoken and written introductions.
- Write and review a short personal profile.

These are intended chapter outcomes, not automatic claims of mastery.

The legacy checkpoint will be redesigned separately in Batch D.

## 4. Testing policy

The new TESTING_POLICY.md, impact map, parallel runner, version reporting, flaky-test reporting and delta review-pack workflow are approved.

Use the appropriate targeted verification for the focused L08 correction.

Do not repeat the entire browser suite solely because of the minor content changes.

Preserve the existing full regression evidence and record the new checks against the final content version.

Create the accepted Batch B snapshot after the focused correction passes.

## 5. Topics

The documented Personalised Vocabulary Explorer requirements are accepted.

No Topics implementation is authorised at this stage.

## 6. Proceed to Batch C

The Information Board extension is approved for implementation in the standalone preview.

You are authorised to implement:

- A1-C02-L10 — Asking About Another Person, position 9, 23 screens.
- A1-C02-L11 — Asking About a Group, position 10, 20 screens.

Use the existing LanguaCinema-A1-C02-Stage-07B4-2-Batch-C-Design-v1.zip package and its implementation instructions.

Implement the supplied educational designs, content, answers, feedback and authored dialogue.

Follow COMPONENT_CONTRACTS.json for the Information Board.

Keep hidden facts hidden until the relevant authored reply. Wrong answers must not reveal facts. Assisted reveals and skipped responses must not count as successful learner answers.

Reuse the existing matcher, per-turn instructions, role cards, perspective layouts and preview-side short-answer guard.

Apply the newly approved testing policy: quick checks during implementation, targeted component and lesson checks, and appropriate regression on the final candidate. Broaden the regression scope if the shared-player changes warrant it.

Return two full review packs for the new lessons, a small delta pack for the L08 correction, the implementation report and validation evidence.

Do not author Batch D yet.

No AI services, production integration, database changes, final artwork or modifications to previously accepted content outside the explicitly authorised correction.
