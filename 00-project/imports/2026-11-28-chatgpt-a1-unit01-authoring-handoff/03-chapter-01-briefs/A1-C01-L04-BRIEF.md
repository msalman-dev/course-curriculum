# A1-C01-L04 — Checkpoint: Meeting Someone New
**Stage 7B.3 · authoring brief v1.0 · draft for owner approval**
Position 7 of 7 | checkpoint | architecture v1.1 | estimated 15–20 min (not measured)

## Identity and scope
**Can do:** Demonstrate name exchange, social responses, introductions, repair and closure.
Chapter checkpoint: sample the approved communicative outcomes with no new language. Keep existing scoring components as a proposed contract, subject to preview verification. Prefer one scored scenario (the documented baseline supports one scenario per component), with two short encounter phases inside it, instead of assuming multiple-scenario aggregation works. No new group feature in checkpoint. Keep a single scored first attempt for scored items; separate practice/remediation afterward.
**Exit task:** Assess greeting/name exchange, acknowledgement, wellbeing reciprocity, introduction, mistaken-name repair and closure; separate recall, listening, control, reading and writing evidence. Chapter pass cannot hide missing required moves.
**Prerequisites:** A1-C01-L07
**Competencies:** LC-A1-U01-COMP-01, LC-A1-U01-COMP-02, LC-A1-U01-COMP-03, LC-A1-U01-COMP-04, LC-A1-U01-COMP-13, LC-A1-U01-COMP-14, LC-A1-U01-COMP-15, LC-A1-U01-COMP-17, LC-A1-U01-COMP-18, LC-A1-U01-COMP-19, LC-A1-U01-COMP-20
**Approved architecture contract:** Two compact missions: greeting/name/wellbeing/closure; introduction/name repair. Sample fresh reading and listening separately; no unverified writing score.
**Recycling:** All C01 teaching lessons.

## Language ownership
| Target | Treatment | Teaching owner | Evidence | Later reuse |
|---|---|---|---|---|
| All L01–L07 core, including supported accepted alternatives | recycled only | all prior owners | sample recall, listening, construction, interaction | C02 and beyond |
| Reading and written conventions | recycled | L01/L06/L07 | separate evidence; recognition ≠ strict written accuracy | C02-L13 |
| Speaking vs typed | evidence boundary | all prior owners | log modality; no acoustic score | deferred app gate |

### Source-derived record links (from approved architecture; not a new source extraction)
No new standalone core lexical records.

## Ordered activity plan
| Position | Screen ID | Type | Design, evidence and support |
|---:|---|---|---|
| 1 | `A1-C01-L04-S01` | `checkpoint_intro` | Explain goal and scored-first-attempt policy in plain language. Optional Arabic instructions; no model answers. |
| 2 | `A1-C01-L04-S02` | `speaking` | Recall name question from required Arabic meaning cue (ما اسمك؟), with no English model. Change old choice to speech-first recall; scored single attempt only if preview supports this. |
| 3 | `A1-C01-L04-S03` | `speaking` | Recall See you later from required Arabic cue أراك لاحقًا, no visible English options. Change old choice to recall. Accept exact phrase; Goodbye is a natural closing but not this lexical cue. |
| 4 | `A1-C01-L04-S04` | `choice` | Audio Mia: Hello. My name is Mia. Ask which name. Options Mia / Maya / Leo; transcript hidden until answer; critical listening item retained. |
| 5 | `A1-C01-L04-S08` | `choice` | New audio Leo: I’m fine, thanks. And you? Choose appropriate reply I’m good, thanks. vs What’s your name? vs I’m Leo. No model before answer; second listening item. |
| 6 | `A1-C01-L04-S05` | `reorder` | Construct This / is / my / friend / Alex from a supplied introduction cue (friend Alex), no whole sentence model. |
| 7 | `A1-C01-L04-S09` | `choice` | Orthography recognition: I'm Alex. vs i'm Alex. vs Im Alex. Single correct option; no strict production score. |
| 8 | `A1-C01-L04-S10` | `choice` | Fresh written stimulus: Hello. I'm Maya. This is my friend, Leo. Prompt: Friend's name? (bounded instruction practised L07). Options Leo / Mia / Alex. Record reading separately; not assigned to listening score. |
| 9 | `A1-C01-L04-S06` | `ai_setup` | Scenario A1-C01-AI-02. Meet Leo and then introduce your companion Mia to Alex. Assigned name Maya. Role facts (Name Maya; Friend Mia) must be accessible throughout, not a complete answer. Verify support with actual scenario renderer; block if facts disappear. |
| 10 | `A1-C01-L04-S07` | `ai_conversation` | One scenario, two phases: Leo: Hello. L1 greet and ask name → Leo: I'm Leo. What's your name? L2 give Maya → Leo: Nice to meet you. L3 reciprocate → Leo: How are you? L4 reply and ask back → Leo: I'm fine, thanks. L5 close → Leo: Bye. Scene transition to Alex via tested supported presentation; Alex: Hi, Leo. L6 correct name Maya, not Leo → Alex: I'm sorry. L7 accept apology → Alex: Who is this? (bounded recognition taught L03) → L8 introduce friend Mia → Mia: Nice to meet you. Alex: Nice to meet you, too. Required moves all matched; no unverified branches. If one scenario cannot express transitions/role facts reliably, use two short missions in preview ONLY after aggregation and support rules are tested. See checkpoint policy below. |
| 11 | `A1-C01-L04-S11` | `text_input` | Separate controlled writing with required prompt facts Name: Alex. Wrong name: Leo. Write a correction. Self-check capitals/apostrophe/full stop; ordinary matcher evaluates construction only. Unscored, no strict writing claim; put after scored items if exposure could cue them. Do not add unsupported role property to text_input. |

## Answer-test seeds (expand at implementation)
These are semantic expectations, not executed matcher results. Author full accepted and near-miss patterns with feedback for every response item. For each choice verify exactly one correct option and explain each distractor.
| Screen/turn | Response | Expected | Reason / corrective intent |
|---|---|---|---|
| S02 | What is your name? | accepted | full form |
| S02 | Your name? | near miss | full target question required in this recall task |
| S03 | See you later. | accepted | specific cued recall |
| S03 | Bye. | near miss | correct social function but not this cue |
| S07 L1 | Hello. What's your name? | accepted | greeting + ask |
| S07 L2 | My name's Maya. | accepted | assigned identity |
| S07 L2 | I am Mia. | near miss | wrong identity |
| S07 L3 | You too. | accepted | reciprocity |
| S07 L4 | I'm OK. And you? | accepted | both moves |
| S07 L4 | I'm fine. | near miss | ask back missing |
| S07 L5 | Goodbye. | accepted | close |
| S07 L6 | My name is Maya, not Leo. | accepted | correct direction |
| S07 L7 | That's OK. | accepted | accept apology |
| S07 introduce | This is my friend Mia. | accepted | assigned friend |
| S07 introduce | This is my friend Leo. | near miss | wrong friend |
| S07 any required | skip | not completed | never score as matched |

## Migration, workload and limitations
- Retain all 7 baseline IDs and scenario ID; S02 and S03 change from choice to speaking deliberately, not compatible prior evidence. New S08–S11. Suggested array order S01–S05, S08, S09, S10, S06, S07, S11. Avoid exposing answers for future scored items; S10 uses different facts. For scored speech-first and multi-phase scenario runtime, run acceptance tests before finalising; if unavailable, retain separate recall practice and report assessment blocked rather than label multiple choice recall. Do not turn this into unsupported schema.
- Check cross-lesson required-cue provenance for ما اسمك؟ (L02) and أراك لاحقًا (L07). If the checker only knows current-lesson teaching, extend its authoring-time prerequisite resolution or mark the check unresolved; do not re-teach or reveal answers inside the scored checkpoint. Verify unscored writing after conversation is actually reachable.

Required meanings, options, role facts and cues visible with support off. Use localizations.ar only for documented optional guidance fields. English answer patterns and audio unchanged. Any Arabic option/cue must be grounded in earlier required teaching, with exact string checks as necessary.
Existing Maya/Leo/Alex/Mia and narrator voices only (Nora in L06 is a mentioned name, not a speaking cast member). Audio reads exact authored text; check TTS later. Images decorative unless paired with sufficient explicit text; original briefs only; no artwork generated.
Design brief only. No lesson JSON generated, no runtime validation executed. Verify documented preview schema, app base validator compatibility, regression tests and rendered support-off, retry and completion states during authoring.

## Checkpoint policy
```json
{
  "status": "candidate, preview behavior verification required; no claim of release readiness",
  "scoring_components": [
    {
      "id": "retrieval",
      "weight": 10,
      "screens": [
        "A1-C01-L04-S02",
        "A1-C01-L04-S03"
      ]
    },
    {
      "id": "listening",
      "weight": 20,
      "screens": [
        "A1-C01-L04-S04",
        "A1-C01-L04-S08"
      ]
    },
    {
      "id": "language_control",
      "weight": 20,
      "screens": [
        "A1-C01-L04-S05",
        "A1-C01-L04-S09"
      ]
    },
    {
      "id": "can_do",
      "weight": 50,
      "scenario_id": "A1-C01-AI-02"
    }
  ],
  "unscored_evidence": [
    "A1-C01-L04-S10 reading recognition",
    "A1-C01-L04-S11 controlled writing and manual/self-check; no automatic orthography assessment"
  ],
  "pass_baseline": {
    "can_do_min": 2,
    "other_items_min_percent": 70,
    "critical_screens": [
      "A1-C01-L04-S04"
    ]
  },
  "rubric": "3 = all required matched with replay only; 2 = all matched with support up to keyword per existing rubric; 1 = all matched after frame/model; 0 = any required unmatched/skipped. Verify actual preview behavior; do not infer from score alone.",
  "critical_moves": [
    "greet and ask name",
    "give assigned name",
    "reciprocate introduction",
    "reply and ask back",
    "close",
    "correct mistaken name",
    "accept apology",
    "introduce friend"
  ],
  "remediation": {
    "greet and ask name": "L02",
    "give assigned name": "L01/L02",
    "reciprocate introduction": "L02",
    "reply and ask back": "L05",
    "close": "L07",
    "correct mistaken name": "L06",
    "accept apology": "L06",
    "introduce friend": "L03",
    "critical listening": "L01/L07"
  },
  "acceptance_tests": [
    "One scored attempt per item; first wrong remains wrong on replay.",
    "All required conversation moves must match; skipped move cannot count toward passing.",
    "Actual support used and modality must be recorded or reported unavailable.",
    "No answer-revealing phrase bank before independent attempt.",
    "Role facts available at all turns; no dynamic slot assumptions.",
    "No multiple-mission scoring unless aggregation verified.",
    "Check 70% threshold with actual point calculation; do not change weights without approval.",
    "No scored listening credit when text was visible.",
    "No strict orthography claim.",
    "No learner mastery claim from typed-only completion."
  ],
  "fallback": "If scoring, scenario transitions, role persistence or scored speaking are unsupported, keep checkpoint as specification; test affected components separately and flag checkpoint as incomplete. Do not weaken requirement, invent a field or modify main app."
}
```

## Authoring and acceptance rules (apply to every lesson)
- Use the frozen reference packs and the latest `SCREEN_TYPES.md` / `LESSON_FORMAT.md`; the plan is a brief, not runtime fields. Create full JSON and individual screen-specific feedback only in the later authoring batch. No undocumented fields. Retain `lc-lesson/0.2` and preview-only extensions as documented. Use stable IDs, array order, and logged revisions. Do not modify frozen L01 or C02-L01.
- Teach required meanings before tests; keep essential cues, choices and roles visible with Support Off. Optional Arabic guidance belongs in `localizations.ar`. Required Arabic text uses base fields with a separate stimulus or cue, never a glued bilingual string. If a required cue has not appeared exactly in required teaching, resolve in the preview authoring ledger before test.
- Original dialogue/model strings in this brief are examples to author, not publisher text. Keep explicit assigned facts; avoid dynamic names in fixed reply audio; no new canonical biography. Use fixed literal answer variants for fixed identities. Natural alternatives may be accepted if they meet the same goal. `I'm` / `I am` and `My name is` / `My name's` must be tested explicitly. Do not use punctuation-only optional tokens, broad slots for assigned facts, or rely on undocumented contraction normalization. Reject missing required moves without rejecting a valid but non-target response as universally bad English.
- Record speech or typed fallback distinctly; word matching does not establish pronunciation. Actual support, first-attempt evidence, retries and skips must be tested. Practice can retry; scored checkpoint feedback must not invite a retry within the scored attempt. Do not claim strict spelling or writing assessment with the normal matcher.
- Audio-first questions hide transcript until answer; inspect actual before-answer state. All scripts in the brief are original; verify voices, pace, word stress and exact audio before audio-quality sign-off. Missing artwork is deferred; don't use an unavailable image as the only cue.
- Verify baseline content validator, preview contract checker, existing 84 frozen-reference regression cases, new positive/negative cases, and browser behavior (including wrong answers, RTL, support off, roles, groups, recap, finish). Preserve frozen reference hashes. No main-app changes, import, worktrees or database work. Keep deferred engineering issues in backlog.

