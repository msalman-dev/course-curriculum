# B1-C19 — full lesson content

Full authoring drafts; live validation pending.

## B1-C19-L01 — Finding the Details Someone Needs

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C19-L01",
  "chapter_id": "B1-C19",
  "position": 1,
  "kind": "lesson",
  "title": "Finding the Details Someone Needs",
  "learner_promise": "Select the required action, deadline and exception in a clear message",
  "micro_objective": "Select the required action, deadline and exception in a clear message",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "pass on / according to / key point / exception",
      "action, deadline and scoped exception"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Select the required action, deadline and exception in a clear message",
    "recap": [
      "pass on / according to / key point / exception",
      "action, deadline and scoped exception"
    ],
    "next_preview": "Next: Checking Before Passing It On",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Select What the Recipient Needs",
      "subtitle": "Keep the required action, deadline and exception together.",
      "id": "B1-C19-L01-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "What must a new volunteer do?",
      "options": [
        {
          "text": "Send an attendance reply by Thursday 16:00; only returning volunteers are exempt.",
          "correct": true,
          "feedback": "The exemption applies to returning volunteers, not new ones."
        },
        {
          "text": "Every volunteer can ignore the reply deadline.",
          "correct": false,
          "feedback": "Only one group is exempt."
        },
        {
          "text": "Send a payment by Friday 16:00.",
          "correct": false,
          "feedback": "The briefing requests a reply, not a payment, and names Thursday."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "This is a fictional community briefing. New volunteers must reply to Lina by Thursday at four to confirm attendance. Returning volunteers who confirmed last month do not need to reply again. The briefing is Friday at six in Room2. The kitchen entrance is closed, so use the main door. Please pass on the reply requirement to anyone who missed this message.",
          "speaker": "narrator"
        }
      },
      "id": "B1-C19-L01-S02",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "The written follow-up",
      "explanation": "Organiser Lina’s notice: New volunteers reply by Thursday 16:00. Exception: returning volunteers who confirmed last month do not reply again. Friday briefing18:00, Room2; use main door instead of kitchen entrance. These are invented event rules, not requirements of a real organisation.",
      "note": "",
      "id": "B1-C19-L01-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Select and attribute",
      "phrases": [
        {
          "text": "According to Lina’s notice, new volunteers must reply by Thursday at four.",
          "audio": {
            "text": "According to Lina’s notice, new volunteers must reply by Thursday at four.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The key point is the reply requirement.",
          "audio": {
            "text": "The key point is the reply requirement.",
            "speaker": "narrator"
          }
        },
        {
          "text": "There is an exception for returning volunteers who already confirmed.",
          "audio": {
            "text": "There is an exception for returning volunteers who already confirmed.",
            "speaker": "narrator"
          }
        },
        {
          "text": "I’ll pass on the update.",
          "audio": {
            "text": "I’ll pass on the update.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Pass on means relay information to another person. According to identifies a source. Key point means the most relevant information for this recipient. An exception limits a rule to a group or situation; keep who qualifies attached to the action.",
      "id": "B1-C19-L01-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Attribute the instruction",
      "prompt": "Complete: “According ___ Lina’s notice, new volunteers must reply.”",
      "accepted": [
        "to"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **to**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C19-L01-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A different recipient",
      "situation": "New fictional notice: first-time readers collect a badge before Tuesday 17:00. Returning readers with a current badge do not need another. Maya is attending for the first time.",
      "goal": "Pass on the action/deadline and explain the exception.",
      "turns": [
        {
          "speaker": "maya",
          "text": "Do I need to collect something?",
          "audio": {
            "text": "Do I need to collect something?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "give relevant action",
            "required": true,
            "accepted": [
              "Yes you need to collect a badge before Tuesday at five."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Yes, you need to collect a badge before Tuesday at five.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Does everyone need a new badge?",
          "audio": {
            "text": "Does everyone need a new badge?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "preserve exception",
            "required": true,
            "accepted": [
              "No returning readers with a current badge don’t need another."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, returning readers with a current badge don’t need another.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C19-L01-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a recipient-specific note",
      "prompt": "Write a short action note to a new volunteer from Lina’s briefing. Include the exception so it is not widened.",
      "stimulus": {
        "text": "Do not invent a fee or change the deadline."
      },
      "secondary_text": "Self/teacher review: source named; new-volunteer action/deadline accurate; exception scoped; meeting place/entrance useful. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "According to Lina’s notice, new volunteers must reply by Thursday 16:00. Returning volunteers who confirmed last month do not reply again. The briefing is Friday 18:00 in Room2; use the main door instead of the kitchen entrance.",
      "review_criteria": [
        "source named",
        "new-volunteer action/deadline accurate",
        "exception scoped",
        "meeting place/entrance useful"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L01-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C19-L02 — Checking Before Passing It On

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C19-L02",
  "chapter_id": "B1-C19",
  "position": 2,
  "kind": "lesson",
  "title": "Checking Before Passing It On",
  "learner_promise": "Ask for clarification of an ambiguous detail instead of inventing certainty",
  "micro_objective": "Ask for clarification of an ambiguous detail instead of inventing certainty",
  "estimated_minutes": 14,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Ask for clarification of an ambiguous detail instead of inventing certainty",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Making the Message Easier to Follow",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Resolve the Ambiguous Detail",
      "subtitle": "An incomplete message is a reason to check, not guess.",
      "id": "B1-C19-L02-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "An ambiguous update",
      "explanation": "Event organiser: “Move the session to Room4 and send it by noon.” The original thread contains both a room-request form and a participant list. The phrase it could refer to either. No other source resolves it.",
      "note": "",
      "id": "B1-C19-L02-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "dialogue",
      "title": "Ask about the referent",
      "instruction": "Retrieve C02 indirect question order.",
      "lines": [
        {
          "speaker": "alex",
          "text": "Could you tell me what you mean by it: the room-request form or the participant list?",
          "audio": {
            "text": "Could you tell me what you mean by it: the room-request form or the participant list?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "The participant list. The room-request form is already complete.",
          "audio": {
            "text": "The participant list. The room-request form is already complete.",
            "speaker": "maya"
          }
        },
        {
          "speaker": "alex",
          "text": "Let me check: I send the participant list by noon, and the session moves to Room4?",
          "audio": {
            "text": "Let me check: I send the participant list by noon, and the session moves to Room4?",
            "speaker": "alex"
          }
        },
        {
          "speaker": "maya",
          "text": "Yes. The form is complete, but sending the list is still your next action.",
          "audio": {
            "text": "Yes. The form is complete, but sending the list is still your next action.",
            "speaker": "maya"
          }
        }
      ],
      "id": "B1-C19-L02-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Before clarification, which conclusion is justified?",
      "options": [
        {
          "text": "The item to send is unclear and needs checking.",
          "correct": true,
          "feedback": "Two possible referents appear in the thread."
        },
        {
          "text": "It definitely means the form.",
          "correct": false,
          "feedback": "The source has not resolved the reference yet."
        },
        {
          "text": "Noon must mean midnight.",
          "correct": false,
          "feedback": "That changes the stated time without evidence."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C19-L02-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep statement order in the embedded question",
      "prompt": "Rewrite: “Could you tell me which list do you need?”",
      "accepted": [
        "Could you tell me which list you need?"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **Could you tell me which list you need?**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C19-L02-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "A new ambiguity",
      "situation": "New message: “Bring the copy on Friday.” Thread includes a receipt copy and an attendance-list copy. No referent or time is specified yet.",
      "goal": "Ask the relevant question, then verify the answer.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What do you need to check?",
          "audio": {
            "text": "What do you need to check?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "target missing reference",
            "required": true,
            "accepted": [
              "Do you mean the receipt copy or the attendance-list copy?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Do you mean the receipt copy or the attendance-list copy?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The attendance-list copy, before Friday at two.",
          "audio": {
            "text": "The attendance-list copy, before Friday at two.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "verify action and deadline",
            "required": true,
            "accepted": [
              "So I need to bring the attendance-list copy before Friday at two [is that right]?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **So I need to bring the attendance-list copy before Friday at two. Is that right?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C19-L02-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Relay only after checking",
      "prompt": "Write a follow-up after receiving the organiser’s clarification in the original dialogue.",
      "stimulus": {
        "text": "Keep completed form distinct from list still to send."
      },
      "secondary_text": "Self/teacher review: participant list identified; noon unchanged; Room4 preserved; form complete/list pending. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "The organiser clarified that it means the participant list. The room-request form is already complete. Please send the participant list by noon; the session is moving to Room4.",
      "review_criteria": [
        "participant list identified",
        "noon unchanged",
        "Room4 preserved",
        "form complete/list pending"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L02-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C19-L03 — Making the Message Easier to Follow

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C19-L03",
  "chapter_id": "B1-C19",
  "position": 3,
  "kind": "lesson",
  "title": "Making the Message Easier to Follow",
  "learner_promise": "Paraphrase instructions while preserving who must do what and when",
  "micro_objective": "Paraphrase instructions while preserving who must do what and when",
  "estimated_minutes": 17,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [
      "the message says / in other words",
      "make sure / instead of",
      "paraphrase without changing duties or identity"
    ],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Paraphrase instructions while preserving who must do what and when",
    "recap": [
      "the message says / in other words",
      "make sure / instead of",
      "paraphrase without changing duties or identity"
    ],
    "next_preview": "Next: Writing an Accurate Update",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Make the Steps Easier to Follow",
      "subtitle": "Simpler wording must preserve the same action and exception.",
      "id": "B1-C19-L03-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "An original instruction card",
      "explanation": "Fictional materials desk: First, check the blue box labelled A17 against its list. Next, write missing items on that list. Give the list, not the box, to Lina by15:00. You do not have to print a second list. Only the desk coordinator may change the A17 label. A different green box is labelled B17; do not mix their lists.",
      "note": "",
      "id": "B1-C19-L03-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "comparison",
      "title": "Condense accurately",
      "items": [
        {
          "label": "Source",
          "text": "Give the list, not the box, to Lina by15:00.",
          "audio": {
            "text": "Give the list, not the box, to Lina by15:00.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Paraphrase",
          "text": "In other words, Lina needs the A17 list by three; keep the box at the desk.",
          "audio": {
            "text": "In other words, Lina needs the A17 list by three; keep the box at the desk.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Optional",
          "text": "You don’t have to print a second list: printing is not necessary.",
          "audio": {
            "text": "You don’t have to print a second list: printing is not necessary.",
            "speaker": "narrator"
          }
        },
        {
          "label": "Restricted",
          "text": "Only the coordinator may change the label: other volunteers must not change it.",
          "audio": {
            "text": "Only the coordinator may change the label: other volunteers must not change it.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "The message says is a source frame, not a full reported-speech tense system. Preserve the item’s identity: a box introduces it; the box/it later must still refer to the same box. Optional does not mean forbidden. Instead of introduces a replacement: send the list instead of the box.",
      "id": "B1-C19-L03-S03",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "phrase_set",
      "title": "Keep the meaning and check the reference",
      "phrases": [
        {
          "text": "First check the blue A17 box. Then write missing items on its list.",
          "audio": {
            "text": "First check the blue A17 box. Then write missing items on its list.",
            "speaker": "narrator"
          }
        },
        {
          "text": "Make sure you use the A17 list, not B17.",
          "audio": {
            "text": "Make sure you use the A17 list, not B17.",
            "speaker": "narrator"
          }
        },
        {
          "text": "If a word is unclear, look it up and write it down with its context.",
          "audio": {
            "text": "If a word is unclear, look it up and write it down with its context.",
            "speaker": "narrator"
          }
        },
        {
          "text": "The message says only the coordinator may change the label.",
          "audio": {
            "text": "The message says only the coordinator may change the label.",
            "speaker": "narrator"
          }
        }
      ],
      "note": "Look it up/write it down retrieve the three bounded separable-verb examples from C11; do not infer a rule for all phrasal verbs. If a dictionary has several meanings, choose the one that fits this instruction.",
      "id": "B1-C19-L03-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which simplified note preserves the instruction?",
      "options": [
        {
          "text": "Check A17; list its missing items; give that list to Lina by15:00; only coordinator changes labels.",
          "correct": true,
          "feedback": "Steps, object identity, deadline and permission are preserved."
        },
        {
          "text": "Give the B17 box to anyone tomorrow.",
          "correct": false,
          "feedback": "That changes the object, recipient, action and time."
        },
        {
          "text": "No volunteer may print a second list.",
          "correct": false,
          "feedback": "Not necessary is not forbidden."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C19-L03-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep the same item",
      "prompt": "Complete: “Check a blue box labelled A17. Write missing items on ___ box’s list.”",
      "accepted": [
        "the"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **the**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "id": "B1-C19-L03-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Explain a new process and answer a question",
      "situation": "New card: check tray C8; note missing cards on C8 sheet; send sheet to Sam by16:00; printing optional; only coordinator relabels tray.",
      "goal": "Explain steps actively and preserve the exception.",
      "turns": [
        {
          "speaker": "maya",
          "text": "What do I do first and next?",
          "audio": {
            "text": "What do I do first and next?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "explain ordered steps",
            "required": true,
            "accepted": [
              "First check tray C8 then note missing cards on the C8 sheet."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **First check tray C8, then note missing cards on the C8 sheet.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Do I send the tray, and must I print the sheet?",
          "audio": {
            "text": "Do I send the tray, and must I print the sheet?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "clarify object and optional step",
            "required": true,
            "accepted": [
              "Send the sheet to Sam by four not the tray printing is optional.",
              "Send the C8 sheet to Sam by four you don’t have to print it."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Send the sheet to Sam by four, not the tray. Printing is optional.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "May anyone relabel the tray?",
          "audio": {
            "text": "May anyone relabel the tray?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "preserve permission scope",
            "required": true,
            "accepted": [
              "No only the coordinator may relabel the tray."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, only the coordinator may relabel the tray.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C19-L03-S07",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write an instruction-and-exception note",
      "prompt": "Paraphrase the first A17 card for a volunteer who missed it.",
      "stimulus": {
        "text": "Use active instructions; no productive passive is required before C20."
      },
      "secondary_text": "Self/teacher review: A17/B17 identity clear; ordered steps; Lina/list15:00 correct; printing optional not forbidden; coordinator-only permission. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "First check blue box A17 against its list. Write missing items on that list and give it to Lina by15:00 instead of moving the box. You do not need to print a second list. Only the coordinator may change the label.",
      "review_criteria": [
        "A17/B17 identity clear",
        "ordered steps",
        "Lina/list15:00 correct",
        "printing optional not forbidden",
        "coordinator-only permission"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L03-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C19-L04 — Writing an Accurate Update

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C19-L04",
  "chapter_id": "B1-C19",
  "position": 4,
  "kind": "lesson",
  "title": "Writing an Accurate Update",
  "learner_promise": "Relay a message with attribution and no added unsupported detail",
  "micro_objective": "Relay a message with attribution and no added unsupported detail",
  "estimated_minutes": 18,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Relay a message with attribution and no added unsupported detail",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Briefing Someone Who Missed the Message",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Write What Is Known and What Is Pending",
      "subtitle": "Pass on the update without widening the promise.",
      "id": "B1-C19-L04-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "Thread with an attached service card",
      "explanation": "Lina: We need to reschedule the workshop to Friday 18:00. Sam: The new room is booked, but I haven’t sent the invitations yet. Attached fictional service card: room fee £12; identification copy required before key collection; printing a paper invitation optional. No cancellation terms supplied. Noor, replying to Lina: I can fill in the form. Which identification copies are accepted? Lina: I’ll ask the desk; that is not confirmed. Everyone attending needs the update; no one should use the superseded Tuesday time.",
      "note": "",
      "id": "B1-C19-L04-S02",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue",
      "stimulus": {
        "table": {
          "caption": "Attached fictional service card",
          "headers": [
            "Condition",
            "Source detail"
          ],
          "rows": [
            [
              "Room fee",
              "£12"
            ],
            [
              "Before key collection",
              "Identification copy required; accepted types not confirmed"
            ],
            [
              "Paper invitation",
              "Optional"
            ]
          ]
        }
      }
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which status summary is accurate?",
      "options": [
        {
          "text": "Room booked; invitations not yet sent; acceptable ID copies still need checking.",
          "correct": true,
          "feedback": "It separates complete, pending and unknown."
        },
        {
          "text": "All invitations sent and all document types accepted.",
          "correct": false,
          "feedback": "Neither is established."
        },
        {
          "text": "Printing optional means paper invitations are prohibited.",
          "correct": false,
          "feedback": "That confuses optional with forbidden."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "id": "B1-C19-L04-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "notice",
      "title": "A useful update structure",
      "explanation": "Name the source and the changed time, distinguish completed actions from outstanding ones, preserve the document condition and ask the person responsible about missing details. Reply to the actual contributor rather than everyone with an unrelated answer.",
      "note": "",
      "id": "B1-C19-L04-S04",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Reply to Noor with an attributed update",
      "prompt": "Use the thread and attached card. Give a supported example of what is complete, what remains and what to check.",
      "stimulus": {
        "text": "Do not invent accepted documents or cancellation terms."
      },
      "secondary_text": "Self/teacher review: Noor addressed; Friday 18:00 replacesTuesday; room complete/invitations pending; £12/ID-copy condition preserved; Lina checking accepted copies. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "Noor, according to Lina’s update, the workshop is moving to Friday 18:00 instead of Tuesday. Sam has booked the room but hasn’t sent invitations yet. The card says the fee is £12 and an identification copy is required before key collection. Lina is checking which copies are accepted. Printing a paper invitation is optional.",
      "review_criteria": [
        "Noor addressed",
        "Friday 18:00 replacesTuesday",
        "room complete/invitations pending",
        "£12/ID-copy condition preserved",
        "Lina checking accepted copies"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L04-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Relay a different message",
      "prompt": "Write a short update from a fresh thread.",
      "stimulus": {
        "text": "Alex: Saturday 14:00 instead of Friday; deposit £15, not a monthly fee; receipt available; accepted address-document alternative unknown. Maya: room requested, not confirmed. You offer to ask which proof of address is accepted."
      },
      "secondary_text": "Self/teacher review: source/time accurate; deposit not recurring fee; room still pending; missing condition questioned. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "According to Alex, the meeting is now Saturday 14:00 instead of Friday. The card lists a £15 deposit, not a monthly fee, and a receipt is available. Maya has requested the room but it is not confirmed. I’ll ask which proof of address is accepted.",
      "review_criteria": [
        "source/time accurate",
        "deposit not recurring fee",
        "room still pending",
        "missing condition questioned"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L04-S06",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C19-L05 — Briefing Someone Who Missed the Message

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C19-L05",
  "chapter_id": "B1-C19",
  "position": 5,
  "kind": "lesson",
  "title": "Briefing Someone Who Missed the Message",
  "learner_promise": "Relay three important details and check recipient understanding",
  "micro_objective": "Relay three important details and check recipient understanding",
  "estimated_minutes": 17,
  "support_range": [
    "S0",
    "S3"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Relay three important details and check recipient understanding",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next: Passing On a New Set of Instructions",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "lesson_opening",
      "title": "Check What the Recipient Understood",
      "subtitle": "A successful relay includes a useful understanding check.",
      "id": "B1-C19-L05-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which detail is deliberately still unclear?",
      "options": [
        {
          "text": "Which list must be brought.",
          "correct": true,
          "feedback": "The caller asks you to check the unclear referent."
        },
        {
          "text": "The start time,17:30.",
          "correct": false,
          "feedback": "That time is explicit."
        },
        {
          "text": "The entrance, main door.",
          "correct": false,
          "feedback": "That is explicit."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "New fictional voice message: The session begins Tuesday at half past five in Room6. Use the main door. Bring the list—but I need to check whether the organiser means the equipment list or the attendance list. Please don’t guess that last detail.",
          "speaker": "narrator"
        }
      },
      "id": "B1-C19-L05-S02",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "guided_exchange",
      "activity_type": "AT-30",
      "title": "Brief someone and recover the unclear detail",
      "situation": "Use the new voice message. Maya supplies the organiser’s clarification after you ask.",
      "goal": "Pass on clear facts, clarify the list, then check understanding.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I missed the message. When and where is the session?",
          "audio": {
            "text": "I missed the message. When and where is the session?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "relay clear facts",
            "required": true,
            "accepted": [
              "Tuesday at half past five in Room six [use the main door]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Tuesday at half past five in Room six; use the main door.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Which list should I bring?",
          "audio": {
            "text": "Which list should I bring?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "ask for the missing detail",
            "required": true,
            "accepted": [
              "Could you check whether it means the equipment list or the attendance list?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could you check whether it means the equipment list or the attendance list?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "The organiser has confirmed the attendance list.",
          "audio": {
            "text": "The organiser has confirmed the attendance list.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "verify understood action",
            "required": true,
            "accepted": [
              "So bring the attendance list [not the equipment list] can you tell me which list you will bring?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **So bring the attendance list, not the equipment list. Can you tell me which list you will bring?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "phrase_bank": [],
      "text_fallback": true,
      "allow_retry": true,
      "feedback_success": "Scripted practice completed. Review the support used separately from independent performance.",
      "id": "B1-C19-L05-S03",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "pronunciation",
      "activity_type": "AT-26",
      "title": "Make changed details audible",
      "instruction": "Listen and say the line. Listen back to your recording or ask a partner about the focus below.",
      "model": {
        "text": "Tuesday at half past five, in Room six, through the main door.",
        "audio": {
          "text": "Tuesday at half past five, in Room six, through the main door.",
          "speaker": "narrator"
        }
      },
      "focus": {
        "kind": "intelligibility",
        "marked_text": "**TUESDAY** | at **HALF PAST FIVE** | in **ROOM SIX** | through the **MAIN DOOR**."
      },
      "tip": "Group the details and pause between them. A partner should be able to repeat them; text matching cannot judge clarity.",
      "record": true,
      "accepted": [
        "Tuesday at half past five, in Room six, through the main door."
      ],
      "near_misses": [],
      "feedback_clear": "Wording practised. Text matching cannot judge the sound; review it yourself or with a partner.",
      "feedback_no_match": "Practise the model, keeping the important information clear.",
      "id": "B1-C19-L05-S04",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Relay a fresh briefing without a script",
      "prompt": "Partner gives a short message with an action, deadline, exception and one unclear detail. Ask about the unclear detail, relay the resolved message and invite the recipient to state the action.",
      "stimulus": {
        "text": "Partner supplies new facts and withholds clarification until you ask."
      },
      "secondary_text": "Self/teacher review: essential details accurate; uncertainty admitted; relevant clarification; recipient understanding checked. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script. Record what the recipient understood, separately from hints used.",
      "review_criteria": [
        "essential details accurate",
        "uncertainty admitted",
        "relevant clarification",
        "recipient understanding checked"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L05-S05",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ]
}
```

## B1-C19-L06 — Passing On a New Set of Instructions

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "B1-C19-L06",
  "chapter_id": "B1-C19",
  "position": 6,
  "kind": "checkpoint",
  "title": "Passing On a New Set of Instructions",
  "learner_promise": "Relay an unseen instruction including its exception without changing meaning",
  "micro_objective": "Relay an unseen instruction including its exception without changing meaning",
  "estimated_minutes": 22,
  "support_range": [
    "S0",
    "S5"
  ],
  "target_language": {
    "core": [],
    "exposure": []
  },
  "recycled_language": [
    "Actual A2 prerequisites recorded in the chapter evidence map",
    "Earlier development language in this chapter"
  ],
  "completion": {
    "title": "Practice completed",
    "ability": "Relay an unseen instruction including its exception without changing meaning",
    "recap": [
      "Use the information accurately",
      "Explain your choice",
      "Respond to new information"
    ],
    "next_preview": "Next chapter: Suggesting Greener Everyday Choices",
    "cta": "Continue"
  },
  "screens": [
    {
      "type": "checkpoint_intro",
      "title": "Passing On a New Set of Instructions",
      "body": "Use a new set of facts. The listening, conversation and written transfer use different situations. Hints/models create supported practice, not independent mastery.",
      "id": "B1-C19-L06-S01",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "Which source phrase preserves attribution?",
      "options": [
        {
          "text": "According to Noor’s notice…",
          "correct": true,
          "feedback": "It names where the information comes from."
        },
        {
          "text": "I know this is true for every organisation…",
          "correct": false,
          "feedback": "That adds an unsupported universal claim."
        },
        {
          "text": "Ignore which message supplied the detail…",
          "correct": false,
          "feedback": "Attribution helps check accuracy."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C19-L06-S02",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-16",
      "prompt": "Which exception changes the action?",
      "options": [
        {
          "text": "Members who already collected a current blue card need no new one; everyone else collects by Monday 15:00.",
          "correct": true,
          "feedback": "It preserves the group and deadline."
        },
        {
          "text": "Everyone is exempt from collecting any card.",
          "correct": false,
          "feedback": "The exception is limited."
        },
        {
          "text": "Current-card holders must collect two more cards by Tuesday.",
          "correct": false,
          "feedback": "Neither action nor deadline matches."
        }
      ],
      "transcript_after": true,
      "max_replays": null,
      "stimulus": {
        "audio": {
          "text": "For this new fictional event, everyone must collect a blue card by Monday at three, except members who already collected a current blue card this month. Those members do not need another. The briefing itself is Wednesday at eleven. Collecting the card and attending the briefing are different actions.",
          "speaker": "narrator"
        }
      },
      "scored": true,
      "critical": true,
      "id": "B1-C19-L06-S03",
      "support_level": "S0",
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-07",
      "title": "Keep embedded question order",
      "prompt": "Complete: “Could you tell me which card I ___?”",
      "accepted": [
        "need"
      ],
      "near_misses": [],
      "feedback_success": "That wording fits this focused task.",
      "feedback_no_match": "One model: **need**. Other wording may be valid; compare meaning with the facts.",
      "allow_retry": true,
      "scored": true,
      "id": "B1-C19-L06-S04",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "choice",
      "activity_type": "AT-13",
      "prompt": "“Send it by four” could mean either of two lists. What should you do?",
      "options": [
        {
          "text": "Ask which list is meant before passing on a definite instruction.",
          "correct": true,
          "feedback": "It resolves the relevant ambiguity."
        },
        {
          "text": "Choose whichever list is shorter and call it confirmed.",
          "correct": false,
          "feedback": "That invents certainty."
        },
        {
          "text": "Change four to five so checking is unnecessary.",
          "correct": false,
          "feedback": "That changes the deadline."
        }
      ],
      "transcript_after": false,
      "max_replays": null,
      "scored": true,
      "id": "B1-C19-L06-S05",
      "support_level": "S0",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_setup",
      "title": "A new situation",
      "scenario_id": "B1-C19-SC-01",
      "body": "Scripted conversation practice. Review the fact card before starting. Independent speaking has its own task and review criteria.",
      "id": "B1-C19-L06-S06",
      "activity_type": null,
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "ai_conversation",
      "title": "A different organiser’s message",
      "scenario_id": "B1-C19-SC-01",
      "activity_type": "AT-31",
      "support_level": "S5",
      "scored": true,
      "id": "B1-C19-L06-S07",
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "text_input",
      "activity_type": "AT-33",
      "title": "Write a new instruction update",
      "prompt": "Relay action, deadline, exception and access with attribution.",
      "stimulus": {
        "text": "Fictional organiser Sam: new helpers send equipment list before Thursday 12:00; helpers who sent current list need not resend; Friday 17:00 Room8; use garden door while front door closed."
      },
      "secondary_text": "Self/teacher review: Sam named; action/deadline accurate; exception retained; meeting/access not confused. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "According to Sam, new helpers need to send the equipment list before Thursday noon. Helpers who already sent the current list do not need to resend it. The briefing is Friday 17:00 in Room8; use the garden door instead of the closed front door.",
      "review_criteria": [
        "Sam named",
        "action/deadline accurate",
        "exception retained",
        "meeting/access not confused"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L06-S08",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Continue"
    },
    {
      "type": "speaking",
      "activity_type": "AT-35",
      "title": "Relay unseen information",
      "prompt": "Partner supplies a fresh message and later clarification. Relay three essential details including an exception and ask the recipient to state the next action.",
      "stimulus": {
        "text": "Acknowledge unresolved information until clarification arrives."
      },
      "secondary_text": "Self/teacher review: accuracy; exception scope; source retained; understanding checked. No automatic analytic grade is available.",
      "accepted": [],
      "near_misses": [],
      "feedback_success": "Keep your work for review.",
      "feedback_no_match": "Compare your response with the criteria and possible response. A valid alternative need not match a fixed model.",
      "model_answer": "No fixed script; compare recipient’s action note with the original source.",
      "review_criteria": [
        "accuracy",
        "exception scope",
        "source retained",
        "understanding checked"
      ],
      "assessment_mode": "self_or_teacher_review_pending",
      "allow_retry": true,
      "text_fallback": true,
      "id": "B1-C19-L06-S09",
      "support_level": "S0",
      "scored": false,
      "critical": false,
      "cta": "Finish lesson"
    }
  ],
  "ai_scenarios": [
    {
      "id": "B1-C19-SC-01",
      "title": "A different organiser’s message",
      "situation": "Fictional notice from Noor: new members collect a green pass by Wednesday 16:00; returning members with a valid green pass need no new one. Saturday meeting10:00, Room3. Use side door, not closed main door.",
      "learner_role": "A member relaying Noor’s notice to Maya.",
      "goal": "Relay action/deadline, exception and venue; repair a mistaken inference and check understanding.",
      "turns": [
        {
          "speaker": "maya",
          "text": "I’m new. What must I do?",
          "audio": {
            "text": "I’m new. What must I do?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "relay relevant action",
            "required": true,
            "accepted": [
              "According to Noor you need to collect a green pass by Wednesday at four."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **According to Noor, you need to collect a green pass by Wednesday at four.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "So every returning member needs a new one too?",
          "audio": {
            "text": "So every returning member needs a new one too?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "preserve exception",
            "required": true,
            "accepted": [
              "No returning members with a valid green pass don’t need a new one."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **No, returning members with a valid green pass don’t need a new one.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "Where is the Saturday meeting?",
          "audio": {
            "text": "Where is the Saturday meeting?",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "relay venue and access",
            "required": true,
            "accepted": [
              "Saturday at ten in Room three [use the side door not the main door]."
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Saturday at ten in Room three; use the side door, not the main door.**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        },
        {
          "speaker": "maya",
          "text": "I think I have it.",
          "audio": {
            "text": "I think I have it.",
            "speaker": "maya"
          }
        },
        {
          "learner": {
            "move": "check understanding",
            "required": true,
            "accepted": [
              "Could you tell me what you need to collect and by when?",
              "Can you tell me which pass you will collect and by when?"
            ],
            "near_misses": [],
            "feedback_no_match": "One possible response: **Could you tell me what you need to collect and by when?**. Clear alternatives may also work; these patterns are limited.",
            "branches": []
          }
        }
      ],
      "mode": "checkpoint",
      "band": "B1-Early",
      "support_level": "S5",
      "characters": [
        {
          "id": "maya",
          "role": "A helpful interlocutor who asks relevant questions and supplies the authored complication."
        }
      ],
      "allowed_language": [
        "Chapter development language"
      ],
      "forbidden_topics": [],
      "success_criteria": [
        "relay relevant action",
        "preserve exception",
        "relay venue and access",
        "check understanding"
      ],
      "not_required": [
        "one exact model wording",
        "automatic proficiency certification"
      ],
      "can_do_rubric": {
        "3": "Essential facts/moves communicated without models; bounded scripted evidence only.",
        "2": "All essential moves communicated with keyword support at most.",
        "1": "Completed using frames/models or partner help.",
        "0": "An essential fact or decision remains unresolved."
      }
    }
  ],
  "scoring": {
    "components": [
      {
        "id": "retrieval",
        "screens": [
          "B1-C19-L06-S02"
        ],
        "weight": 10
      },
      {
        "id": "listening",
        "screens": [
          "B1-C19-L06-S03"
        ],
        "weight": 20
      },
      {
        "id": "language_in_use",
        "screens": [
          "B1-C19-L06-S04"
        ],
        "weight": 10
      },
      {
        "id": "context_response",
        "screens": [
          "B1-C19-L06-S05"
        ],
        "weight": 10
      },
      {
        "id": "can_do",
        "scenario_id": "B1-C19-SC-01",
        "weight": 50
      }
    ],
    "pass": {
      "can_do_min": 2,
      "other_items_min_percent": 70,
      "critical_screens": [
        "B1-C19-L06-S03"
      ]
    }
  },
  "results": {
    "passed": {
      "title": "Checkpoint practice completed",
      "body": "Review support used and independent work separately. Scripted matching alone does not certify the chapter outcome."
    },
    "not_yet": {
      "title": "Practise the missing skill",
      "retry_targets": [
        {
          "when": "critical comprehension wrong",
          "trigger": {
            "critical_screen": "B1-C19-L06-S03"
          },
          "focus_card": "Return to the evidence and identify the constraint or time relationship.",
          "retry": "micro",
          "cta": "Practise this skill"
        },
        {
          "when": "an essential conversation move is unresolved",
          "trigger": {
            "learner_move": "relay relevant action"
          },
          "focus_card": "Use the facts, respond to the new information, then confirm.",
          "retry": "part",
          "cta": "Practise this skill"
        }
      ]
    }
  }
}
```
