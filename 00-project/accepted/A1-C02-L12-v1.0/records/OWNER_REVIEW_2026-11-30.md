# Owner review of L12 v2.2 (30 Nov 2026)

Pasted in the session, recorded verbatim. Decisions taken in the session: **S23 removed** (recommended: same/different are not taught words; S22 already tests the reading); **notice layout "conversation" and guided_exchange "compact" approved** as new optional values. The S24 profile cards use the existing read-only Information Board.

---

We reviewed the implemented L12 and identified three screens that require improvement.

The visual designs approved during the experience design phase must be treated as implementation references, not merely conceptual illustrations.

## S21 — Notice: "I'm from Italy, too."

KEEP + IMPROVE.

- Present the first two examples as a compact conversation between Marco and Clara.
- Use small avatars, speaker names and dialogue bubbles.
- Preserve individual audio controls.
- Highlight "too" in the response.
- Present a short meaning explanation after the conversation.
- Visually separate the supporting student examples.
- Avoid displaying all four sentences as one undifferentiated list.

## S23 — Match people and cities

REPLACE.

The current exercise unnecessarily tests recall of fictional character details rather than English comprehension.

Keep the original reading messages visible and ask a meaningful comprehension question about the relationship between the two people and their cities.

Proposed question: "What do we know about them?"

Options:
- They're from different cities.
- They're from the same city.

Correct answer: They're from different cities.

Verify that "same" and "different" are appropriate for the approved vocabulary scope. If not, report this before changing the content.

Also inspect S22 to prevent duplication. If this replacement adds no educational value beyond S22, recommend removing S23 instead.

Do not introduce a new screen type for this activity.

## S24 — Tell Alex about them

KEEP + IMPROVE.

- Present Clara and Marco in two compact profile cards.
- Display their names, roles, cities and country.
- Keep their information visible throughout the guided exchange.
- Remove redundant Practice Card, Your Details, Your Goal, Your Turn and Answer Alex labels where they add no information.
- Make Alex's question and the speaking interaction the primary content.
- Keep the microphone and Type Instead easily accessible.

## Implementation requirements

Follow the attached visual references.

Preserve audio, Arabic support, accessibility, accepted answers and essential interaction behavior.

Inspect existing component capabilities first. If a presentation change requires a new contract field, propose the smallest necessary change before implementing it.

Do not globally alter unrelated screens or remove essential instructions from other scenarios.

Return actual screenshots of the three revised activities at 320px and 390px for visual approval.

Use targeted validation and testing.

Do not modify other accepted lessons, author L13, or integrate changes into the main app.
